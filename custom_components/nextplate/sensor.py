"""Sensor platform for NextPlate."""
from __future__ import annotations

from datetime import date, datetime, time, timedelta
from typing import Any

from homeassistant.components.sensor import SensorEntity
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.device_registry import DeviceInfo
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.helpers.event import async_track_point_in_time
from homeassistant.util import dt as dt_util

from .const import (
    DINNER_START,
    DOMAIN,
    LUNCH_START,
    SLOT_DINNER,
    SLOT_LUNCH,
)
from .store import NextPlateStore

# How many days ahead the "next meal" lookup may search.
LOOKAHEAD_DAYS = 14

_SLOT_START = {SLOT_LUNCH: LUNCH_START, SLOT_DINNER: DINNER_START}


def person_name(hass: HomeAssistant | None, person_id: str) -> str:
    """Return the friendly name of a person entity, falling back to its id."""
    if hass is not None:
        state = hass.states.get(person_id)
        if state is not None:
            return state.attributes.get("friendly_name", person_id)
    return person_id.replace("person.", "").replace("_", " ")


def slot_payload(store: NextPlateStore, hass: HomeAssistant | None, day: date) -> dict[str, Any]:
    """Return the planned meals of one day, keyed by slot."""
    data = store.get_day(day)
    payload: dict[str, Any] = {}
    for slot in (SLOT_LUNCH, SLOT_DINNER):
        meal = (data.get(slot) or "").strip()
        if not meal:
            continue
        person_ids = list(data.get(f"{slot}_persons") or [])
        extras = []
        for extra in data.get(f"{slot}_extra") or []:
            extra_meal = (extra.get("meal") or "").strip()
            if not extra_meal:
                continue
            extra_ids = list(extra.get("persons") or [])
            extras.append(
                {
                    "meal": extra_meal,
                    "persons": [person_name(hass, pid) for pid in extra_ids],
                    "person_ids": extra_ids,
                }
            )
        payload[slot] = {
            "meal": meal,
            "persons": [person_name(hass, pid) for pid in person_ids],
            "person_ids": person_ids,
            "extras": extras,
        }
    return payload


def next_meal(
    store: NextPlateStore,
    hass: HomeAssistant | None,
    now: datetime,
) -> dict[str, Any] | None:
    """Return the next planned meal (lunch before dinner) at or after `now`."""
    first_day = now.date()
    for offset in range(LOOKAHEAD_DAYS):
        day = first_day + timedelta(days=offset)
        payload = slot_payload(store, hass, day)
        for slot in (SLOT_LUNCH, SLOT_DINNER):
            entry = payload.get(slot)
            if not entry:
                continue
            start_hm = _SLOT_START[slot]
            start = datetime.combine(day, time(*start_hm), tzinfo=now.tzinfo)
            if start < now:
                continue
            return {
                "date": day.isoformat(),
                "slot": slot,
                "meal": entry["meal"],
                "persons": entry["persons"],
                "person_ids": entry["person_ids"],
                "extras": entry["extras"],
            }
    return None


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the NextPlate sensor platform."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    async_add_entities([NextPlateNextMealSensor(store, entry)])


class NextPlateNextMealSensor(SensorEntity):
    """Sensor exposing the next planned meal and the current plan."""

    _attr_has_entity_name = True
    _attr_translation_key = "next_meal"
    _attr_icon = "mdi:silverware-fork-knife"
    _attr_should_poll = False

    def __init__(self, store: NextPlateStore, entry: ConfigEntry) -> None:
        """Initialize the sensor."""
        self._store = store
        self._attr_unique_id = f"{DOMAIN}_next_meal"
        self._attr_device_info = DeviceInfo(
            identifiers={(DOMAIN, entry.entry_id)},
            name="NextPlate",
            entry_type=None,
        )
        self._unsub_listener = None
        self._unsub_refresh = None

    @property
    def native_value(self) -> str | None:
        """Return the next meal's name."""
        upcoming = next_meal(self._store, self.hass, dt_util.now())
        return upcoming["meal"] if upcoming else None

    @property
    def extra_state_attributes(self) -> dict[str, Any]:
        """Expose the next meal details plus today's and tomorrow's plan."""
        now = dt_util.now()
        today = now.date()
        attributes: dict[str, Any] = {
            "today": slot_payload(self._store, self.hass, today),
            "tomorrow": slot_payload(self._store, self.hass, today + timedelta(days=1)),
        }
        upcoming = next_meal(self._store, self.hass, now)
        if upcoming:
            attributes.update(upcoming)
        return attributes

    async def async_added_to_hass(self) -> None:
        """Subscribe to store updates and slot boundaries."""
        self._unsub_listener = self._store.add_listener(self._handle_update)
        self._schedule_refresh()

    async def async_will_remove_from_hass(self) -> None:
        """Clean up listeners."""
        if self._unsub_listener:
            self._unsub_listener()
            self._unsub_listener = None
        if self._unsub_refresh:
            self._unsub_refresh()
            self._unsub_refresh = None

    @callback
    def _handle_update(self) -> None:
        """Write state after the store changed."""
        self.async_write_ha_state()

    @callback
    def _schedule_refresh(self) -> None:
        """Refresh at the next slot start (lunch/dinner), so the sensor rolls over."""
        now = dt_util.now()
        points: list[datetime] = []
        for offset in (0, 1):
            day = now.date() + timedelta(days=offset)
            for start_hm in (LUNCH_START, DINNER_START):
                point = datetime.combine(day, time(*start_hm), tzinfo=now.tzinfo)
                if point > now:
                    points.append(point)
        next_point = min(points) if points else now + timedelta(hours=1)
        if self._unsub_refresh:
            self._unsub_refresh()
        self._unsub_refresh = async_track_point_in_time(
            self.hass, self._async_slot_boundary, next_point
        )

    @callback
    def _async_slot_boundary(self, _now: datetime) -> None:
        """Handle a slot boundary: update and reschedule."""
        self.async_write_ha_state()
        self._schedule_refresh()