"""Persistent storage and meal-planning logic for NextPlate."""
from __future__ import annotations

import copy
from collections.abc import Callable
from datetime import date, timedelta
from typing import Any

from homeassistant.core import HomeAssistant
from homeassistant.helpers.storage import Store

from .const import (
    SLOT_DINNER,
    SLOT_LUNCH,
    STASH_LIMIT,
    STASH_STORAGE_KEY,
    STASH_VERSION,
    STORAGE_KEY,
    STORAGE_VERSION,
    VALID_SLOTS,
    normalize_slot,
)


class NextPlateStore:
    """Manage meal plan data in Home Assistant storage."""

    def __init__(self, hass: HomeAssistant) -> None:
        """Initialize the store."""
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY
        )
        self._stash_store: Store[dict[str, Any]] = Store(
            hass, STASH_VERSION, STASH_STORAGE_KEY
        )
        self._data: dict[str, dict[str, str]] = {}
        self._stash: list[str] = []
        self._listeners: list[Callable[[], None]] = []

    async def async_load(self) -> None:
        """Load data from storage."""
        stored = await self._store.async_load()
        if isinstance(stored, dict) and isinstance(stored.get("meals"), dict):
            self._data = stored["meals"]
        else:
            self._data = {}
        if self._migrate_legacy_keys():
            await self.async_save()

        stash_stored = await self._stash_store.async_load()
        if isinstance(stash_stored, dict) and isinstance(stash_stored.get("stash"), list):
            self._stash = self._clean_stash(stash_stored["stash"])

    @staticmethod
    def _clean_stash(stash: list[Any]) -> list[str]:
        """Trim, de-duplicate (case-insensitive) and cap the meal stash."""
        seen: set[str] = set()
        cleaned: list[str] = []
        for item in stash:
            if not isinstance(item, str):
                continue
            value = item.strip()
            key = value.lower()
            if not value or key in seen:
                continue
            seen.add(key)
            cleaned.append(value)
        return cleaned[:STASH_LIMIT]

    def get_stash(self) -> list[str]:
        """Return a copy of the meal stash (most recently used first)."""
        return list(self._stash)

    async def async_set_stash(self, stash: list[str]) -> None:
        """Replace the meal stash and persist it."""
        self._stash = self._clean_stash(list(stash))
        await self._stash_store.async_save({"stash": self._stash})

    # Slot keys stored by versions <= 0.1.1 -> canonical keys.
    _LEGACY_KEY_MAP = {
        "mittag": SLOT_LUNCH,
        "abend": SLOT_DINNER,
        "mittag_persons": f"{SLOT_LUNCH}_persons",
        "abend_persons": f"{SLOT_DINNER}_persons",
        "mittag_extra": f"{SLOT_LUNCH}_extra",
        "abend_extra": f"{SLOT_DINNER}_extra",
    }

    def _migrate_legacy_keys(self) -> bool:
        """Rewrite legacy German slot keys to the canonical English ones."""
        migrated = False
        for day_data in self._data.values():
            if not isinstance(day_data, dict):
                continue
            for legacy_key, key in self._LEGACY_KEY_MAP.items():
                if legacy_key in day_data:
                    day_data.setdefault(key, day_data.pop(legacy_key))
                    migrated = True
        return migrated

    async def async_save(self) -> None:
        """Persist data to storage and notify listeners."""
        await self._store.async_save({"meals": self._data})
        for listener in list(self._listeners):
            listener()

    def add_listener(self, callback: Callable[[], None]) -> Callable[[], None]:
        """Register a callback for data changes."""
        self._listeners.append(callback)

        def _remove() -> None:
            if callback in self._listeners:
                self._listeners.remove(callback)

        return _remove

    def get_all_meals(self) -> dict[str, dict[str, str]]:
        """Return a copy of all stored meals."""
        self._migrate_legacy_keys()
        return {d: dict(slots) for d, slots in self._data.items()}

    def get_day(self, day: date) -> dict[str, str]:
        """Return meals for a specific date."""
        self._migrate_legacy_keys()
        return dict(self._data.get(day.isoformat(), {}))

    def _mirror_dinner_to_next_lunch(self, day_key: str) -> None:
        """Mirror a dinner's persons/extras onto its carried-over lunch.

        Only applies while the next day's lunch still equals the dinner meal
        (i.e. it is the carried copy); a manually edited lunch is left alone.
        """
        day_data = self._data.get(day_key, {})
        meal = day_data.get(SLOT_DINNER)
        if not meal:
            return
        next_key = (date.fromisoformat(day_key) + timedelta(days=1)).isoformat()
        next_data = self._data.get(next_key)
        if not next_data or next_data.get(SLOT_LUNCH) != meal:
            return
        persons = day_data.get(f"{SLOT_DINNER}_persons")
        if persons:
            next_data[f"{SLOT_LUNCH}_persons"] = list(persons)
        else:
            next_data.pop(f"{SLOT_LUNCH}_persons", None)
        extras = day_data.get(f"{SLOT_DINNER}_extra")
        if extras:
            next_data[f"{SLOT_LUNCH}_extra"] = copy.deepcopy(extras)
        else:
            next_data.pop(f"{SLOT_LUNCH}_extra", None)

    def set_slot_persons(self, day_key: str, slot: str, persons: list[str]) -> None:
        """Set or clear the person assignment of a slot (no persistence)."""
        slot = normalize_slot(slot)
        day_data = self._data.setdefault(day_key, {})
        key = f"{slot}_persons"
        cleaned = [p for p in persons if p]
        if cleaned:
            day_data[key] = cleaned
        else:
            day_data.pop(key, None)
        if slot == SLOT_DINNER:
            self._mirror_dinner_to_next_lunch(day_key)

    def set_slot_extras(self, day_key: str, slot: str, extras: list[Any]) -> None:
        """Set or clear the extra meals of a slot (no persistence)."""
        slot = normalize_slot(slot)
        day_data = self._data.setdefault(day_key, {})
        key = f"{slot}_extra"
        cleaned = [
            {
                "meal": item["meal"].strip(),
                "persons": [p for p in item.get("persons", []) if p],
            }
            for item in extras
            if isinstance(item, dict) and str(item.get("meal", "")).strip()
        ]
        if cleaned:
            day_data[key] = cleaned
        else:
            day_data.pop(key, None)
        if slot == SLOT_DINNER:
            self._mirror_dinner_to_next_lunch(day_key)

    def get_slot_ingredients(self, day_key: str, slot: str) -> list[str]:
        """Return the list of ingredient strings for a given day and slot."""
        slot = normalize_slot(slot)
        day_data = self._data.get(day_key, {})
        return list(day_data.get(f"{slot}_ingredients", []))

    def set_slot_ingredients(self, day_key: str, slot: str, ingredients: list[str]) -> None:
        """Set the list of ingredient strings for a given day and slot."""
        slot = normalize_slot(slot)
        day_data = self._data.setdefault(day_key, {})
        # case-insensitive deduplication (Salat / salat → gleiche Zutat)
        seen: set[str] = set()
        cleaned: list[str] = []
        for i in ingredients:
            s = i.strip()
            if not s:
                continue
            key = s.lower()
            if key in seen:
                continue
            seen.add(key)
            cleaned.append(s)
        if cleaned:
            day_data[f"{slot}_ingredients"] = cleaned
        else:
            day_data.pop(f"{slot}_ingredients", None)

    async def async_set_meal(
        self,
        day: date,
        slot: str,
        meal: str,
        carry_over: bool = True,
    ) -> None:
        """Set or clear a meal for a given day and slot.

        When slot is 'dinner' and carry_over is True, the next day's 'lunch'
        is automatically updated to the same meal, including its person
        assignment and extra meals (1:1 copy).
        """
        slot = normalize_slot(slot)
        if slot not in VALID_SLOTS:
            raise ValueError(f"Invalid slot: {slot}")

        day_key = day.isoformat()
        cleaned = meal.strip()

        if not cleaned:
            await self.async_delete_meal(day, slot, carry_over=carry_over)
            return

        self._data.setdefault(day_key, {})[slot] = cleaned

        if slot == SLOT_DINNER and carry_over:
            next_day_key = (day + timedelta(days=1)).isoformat()
            self._data.setdefault(next_day_key, {})[SLOT_LUNCH] = cleaned
            self._mirror_dinner_to_next_lunch(day_key)

        await self.async_save()

    async def async_delete_meal(
        self,
        day: date,
        slot: str,
        carry_over: bool = False,
    ) -> None:
        """Delete a meal for a given day and slot."""
        slot = normalize_slot(slot)
        if slot not in VALID_SLOTS:
            raise ValueError(f"Invalid slot: {slot}")

        day_key = day.isoformat()
        day_meals = self._data.get(day_key)
        if not day_meals or slot not in day_meals:
            return

        old_meal = day_meals.pop(slot)
        old_persons = day_meals.pop(f"{slot}_persons", [])
        old_extras = day_meals.pop(f"{slot}_extra", [])
        old_ingredients = day_meals.pop(f"{slot}_ingredients", [])
        if not day_meals:
            self._data.pop(day_key, None)

        if slot == SLOT_DINNER and carry_over:
            next_day_key = (day + timedelta(days=1)).isoformat()
            next_meals = self._data.get(next_day_key)
            if (
                next_meals
                and next_meals.get(SLOT_LUNCH) == old_meal
                and next_meals.get(f"{SLOT_LUNCH}_persons", []) == old_persons
                and next_meals.get(f"{SLOT_LUNCH}_extra", []) == old_extras
                and next_meals.get(f"{SLOT_LUNCH}_ingredients", []) == old_ingredients
            ):
                next_meals.pop(SLOT_LUNCH, None)
                next_meals.pop(f"{SLOT_LUNCH}_persons", None)
                next_meals.pop(f"{SLOT_LUNCH}_extra", None)
                next_meals.pop(f"{SLOT_LUNCH}_ingredients", None)
                if not next_meals:
                    self._data.pop(next_day_key, None)

        await self.async_save()
