# NextPlate

Fast meal planning for Home Assistant built around one simple workflow: **cook dinner once, automatically plan it for tomorrow's lunch.**

## Features
- **Automatic Carry-Over**: Setting a dinner (`dinner`) automatically fills the next day's lunch (`lunch`).
- **Calendar Entity (`calendar.nextplate`)**: Displays planned lunches and dinners directly in your Home Assistant calendar.
- **Next Meal Sensor (`sensor.nextplate_next_meal`)**: State is the next planned meal (lunch before dinner, up to 14 days ahead); attributes carry the slot, date, persons and extra meals plus the full `today` and `tomorrow` plans — ready for dashboards, cards and automations.
- **Built-in Sidebar Dashboard**: Adds a **NextPlate** panel to the Home Assistant sidebar for quick 7-day planning.
- **Person-Specific Meals**: Assign a meal to individual household members (Home Assistant `person.*` entities); everyone else gets a prompt for their own meal. No icon on a meal means it applies to the whole household.
- **Meal Stash**: Frequently used meals are remembered with suggestions, search and drag & drop.
- **Ingredients & To-Do List**: Keep an ingredient list per meal and write the ticked ingredients to a Home Assistant to-do list of your choice.
- **Statistics**: Top dishes, weekday/month distribution, people distribution and planning streaks.
- **Services**: `nextplate.set_meal` and `nextplate.delete_meal` for automations and scripts.
- **Multilingual**: English, German, Italian, French and Spanish — the panel, config flow and services follow your Home Assistant profile language automatically.

## Installation

**Requirements:** Home Assistant 2024.6.0 or newer.

### Marketplace / HACS (recommended)
1. In Home Assistant, open **Settings → Marketplace** (2026.11+) and add this repository from a link, or in HACS use **Custom repositories**: enter `https://github.com/d-shmt/NextPlate` with category *Integration* and download it.
2. Restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration** and search for **NextPlate**.

### Manual installation
1. Copy `custom_components/nextplate` into your Home Assistant `config/custom_components/` directory.
2. Restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration** and search for **NextPlate**.

## Usage
Open **NextPlate** in the sidebar. You get a rolling 7-day view with a lunch and a dinner slot per day.

- **Planning**: Click an empty slot and type a meal (saved suggestions appear as you type), or click a filled meal to edit it. `Enter` saves, `Esc` cancels.
- **Carry-over**: Planning a dinner automatically fills the next day's lunch with the same dish.
- **Person-specific meals**: While editing a meal, assign it to individual household members. A meal without a person badge applies to the whole household; badges mean it is only for those people. If someone has no meal yet, a `+` offers another meal for exactly the still-uncovered people.
- **Meal stash**: The clipboard button (top right) opens your saved meals — drag a dish into any slot, click its text to rename it, or remove it with `×`.
- **Ingredients**: The ingredients button on a meal row opens the ingredient list for that meal. Add ingredients with the input field or `Enter` (saved immediately on the meal). Untick an ingredient to keep it on the meal but skip it when syncing. The confirm button writes the ticked ingredients to the to-do list you configured; duplicates already on that list are skipped. Nothing is written when no list is configured.
- **Statistics**: The chart button toggles statistics (top dishes, weekday/month distribution, people, streaks).

## Options
The ingredients feature writes to a Home Assistant `todo.*` list. There is no default list: pick one in **Settings → Devices & Services → NextPlate → Configure** (leave it empty to disable writing to a to-do list). Without a configured list, the ingredient list still works on the meal, but nothing is added to any to-do list.

## Services

### `nextplate.set_meal`
| Field | Required | Description |
|---|---|---|
| `date` | no | Date in `YYYY-MM-DD` format (default is today). |
| `slot` | yes | `lunch` or `dinner` (default `dinner`). Legacy values `mittag`/`abend` from 0.1.x remain accepted. |
| `meal` | yes | Name of the meal. |
| `carry_over` | no | Copy a dinner to the next day's lunch (default `true` for `dinner`). |

### `nextplate.delete_meal`
| Field | Required | Description |
|---|---|---|
| `date` | no | Date in `YYYY-MM-DD` format (default is today). |
| `slot` | yes | `lunch` or `dinner`. |
| `carry_over` | no | Also delete the carried-over next-day lunch if it is identical (default `false`). |

`nextplate_updated` is fired on the event bus after every change, so dashboards and automations stay in sync.

## Upgrading from 0.1.x
Stored data is migrated automatically on upgrade (`mittag`/`abend` keys become `lunch`/`dinner`), and the legacy slot values remain accepted in services and automations — no action required.
