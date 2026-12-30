"""Constants for the NextPlate integration."""

DOMAIN = "nextplate"
STORAGE_KEY = "nextplate_data"
STORAGE_VERSION = 1
STASH_STORAGE_KEY = "nextplate_stash"
STASH_VERSION = 1
STASH_LIMIT = 60

SLOT_LUNCH = "lunch"
SLOT_DINNER = "dinner"
VALID_SLOTS = (SLOT_LUNCH, SLOT_DINNER)

# Ingredient storage keys per slot
INGREDIENTS_LUNCH = "lunch_ingredients"
INGREDIENTS_DINNER = "dinner_ingredients"

# Config entry option: todo.* entity ingredients are written to
CONF_TODO_LIST = "todo_list"

# Legacy German slot names used up to 0.1.1. Accepted everywhere a slot is
# taken so existing automations keep working; stored data is migrated to the
# keys above on load (see store.py).
LEGACY_SLOT_ALIASES = {"mittag": SLOT_LUNCH, "abend": SLOT_DINNER}


def normalize_slot(value: str) -> str:
    """Map a legacy slot alias to its canonical slot value."""
    return LEGACY_SLOT_ALIASES.get(value, value)


# Default event times for the calendar entity (hour, minute)
LUNCH_START = (12, 0)
LUNCH_END = (13, 0)
DINNER_START = (18, 30)
DINNER_END = (19, 30)

PANEL_URL = "/nextplate-panel"
PANEL_TITLE = "NextPlate"
PANEL_ICON = "mdi:silverware-fork-knife"
STATIC_URL_PATH = "/nextplate_static"
