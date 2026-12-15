"""Calendar platform for NextPlate."""
from __future__ import annotations

from datetime import date, datetime, time, timedelta

from homeassistant.components.calendar import CalendarEntity, CalendarEvent
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant
from homeassistant.helpers.entity_platform import AddEntitiesCallback
from homeassistant.util import dt as dt_util

from .const import (
    DINNER_END,
    DINNER_START,
    DOMAIN,
    LUNCH_END,
    LUNCH_START,
    SLOT_DINNER,
    SLOT_LUNCH,
)
from .store import NextPlateStore

# Calendar event titles follow the Home Assistant profile language.
_SLOT_LABELS: dict[str, dict[str, str]] = {
    "en": {SLOT_LUNCH: "Lunch", SLOT_DINNER: "Dinner"},
    "de": {SLOT_LUNCH: "Mittag", SLOT_DINNER: "Abend"},
    "it": {SLOT_LUNCH: "Pranzo", SLOT_DINNER: "Cena"},
    "fr": {SLOT_LUNCH: "Déjeuner", SLOT_DINNER: "Dîner"},
    "es": {SLOT_LUNCH: "Almuerzo", SLOT_DINNER: "Cena"},
}


def _slot_labels(hass: HomeAssistant | None) -> dict[str, str]:
    """Return lunch/dinner labels for the Home Assistant profile language."""
    language = "en"
    if hass is not None:
        locale = getattr(hass, "locale", None)
        language = (
            getattr(locale, "language", None)
            or getattr(hass, "language", None)
            or "en"
        )
    return _SLOT_LABELS.get(language.split("-")[0], _SLOT_LABELS["en"])


async def async_setup_entry(
    hass: HomeAssistant,
    entry: ConfigEntry,
    async_add_entities: AddEntitiesCallback,
) -> None:
    """Set up the NextPlate calendar platform."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    async_add_entities([NextPlateCalendarEntity(store)])


class NextPlateCalendarEntity(CalendarEntity):
    """Calendar entity representing lunch and dinner meals."""

    _attr_has_entity_name = False
    _attr_name = "NextPlate"
    _attr_unique_id = f"{DOMAIN}_calendar"
    _attr_icon = "mdi:silverware-fork-knife"

    def __init__(self, store: NextPlateStore) -> None:
        """Initialize the calendar entity."""
        self._store = store
        self._unsub_listener = None

    async def async_added_to_hass(self) -> None:
        """Subscribe to store updates."""
        self._unsub_listener = self._store.add_listener(self.async_write_ha_state)

    async def async_will_remove_from_hass(self) -> None:
        """Unsubscribe from store updates."""
        if self._unsub_listener:
            self._unsub_listener()
            self._unsub_listener = None

    @property
    def event(self) -> CalendarEvent | None:
        """Return the current or next upcoming meal event."""
        now = dt_util.now()
        events = self._build_events_for_range(now, now + timedelta(days=14))
        for ev in events:
            if ev.end > now:
                return ev
        return None

    async def async_get_events(
        self,
        hass: HomeAssistant,
        start_date: datetime,
        end_date: datetime,
    ) -> list[CalendarEvent]:
        """Return calendar events within a datetime range."""
        return self._build_events_for_range(start_date, end_date)

    def _build_events_for_range(
        self, start_dt: datetime, end_dt: datetime
    ) -> list[CalendarEvent]:
        """Build CalendarEvent objects for all meals in the given range."""
        tz = dt_util.get_default_time_zone()
        current_day: date = dt_util.as_local(start_dt).date()
        last_day: date = dt_util.as_local(end_dt).date()

        def format_summary(label: str, meal_name: str, person_ids: list[str]) -> str:
            if not person_ids or not self.hass:
                return f"{label}: {meal_name}"
            names = []
            for pid in person_ids:
                st = self.hass.states.get(pid)
                names.append(st.attributes.get("friendly_name", pid.replace("person.", "")) if st else pid.replace("person.", ""))
            return f"{label}: {meal_name} ({', '.join(names)})"

        events: list[CalendarEvent] = []
        while current_day <= last_day:
            day_meals = self._store.get_day(current_day)
            labels = _slot_labels(self.hass)
            for slot, start_hm, end_hm in (
                (SLOT_LUNCH, LUNCH_START, LUNCH_END),
                (SLOT_DINNER, DINNER_START, DINNER_END),
            ):
                label = labels[slot]
                ev_start = datetime.combine(
                    current_day, time(*start_hm), tzinfo=tz
                )
                ev_end = datetime.combine(
                    current_day, time(*end_hm), tzinfo=tz
                )
                if not (ev_end > start_dt and ev_start < end_dt):
                    continue

                meal = day_meals.get(slot)
                if meal:
                    persons = day_meals.get(f"{slot}_persons", [])
                    events.append(
                        CalendarEvent(
                            start=ev_start,
                            end=ev_end,
                            summary=format_summary(label, meal, persons),
                        )
                    )

                for extra in day_meals.get(f"{slot}_extra", []):
                    ex_meal = (extra.get("meal") or "").strip()
                    if ex_meal:
                        events.append(
                            CalendarEvent(
                                start=ev_start,
                                end=ev_end,
                                summary=format_summary(label, ex_meal, extra.get("persons", [])),
                            )
                        )
            current_day += timedelta(days=1)

        return events
