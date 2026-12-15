# NextPlate

Fast meal planning for Home Assistant built around one simple workflow: **cook dinner once, automatically plan it for tomorrow's lunch.**

## Features
- **Automatic Carry-Over**: Setting a dinner (`dinner`) automatically fills the next day's lunch (`lunch`).
- **Calendar Entity (`calendar.nextplate`)**: Displays planned lunches and dinners directly in your Home Assistant calendar.
- **Built-in Sidebar Dashboard**: Adds a **NextPlate** panel to the Home Assistant sidebar for quick 7-day planning.
- **Person-Specific Meals**: Assign a meal to individual household members (Home Assistant `person.*` entities); everyone else gets a prompt for their own meal. No icon on a meal means it applies to the whole household.
- **Meal Stash**: Frequently used meals are remembered with suggestions, search and drag & drop.
- **Statistics**: Top dishes, weekday/month distribution, people distribution and planning streaks.
- **Services**: `nextplate.set_meal` and `nextplate.delete_meal` for automations and scripts.

## Installation

### Marketplace / HACS (recommended)
1. In Home Assistant, open **Settings → Marketplace** (2026.11+) and add this repository from a link, or in HACS use **Custom repositories**: enter `https://github.com/d-shmt/NextPlate` with category *Integration* and download it.
2. Restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration** and search for **NextPlate**.

### Manual installation
1. Copy `custom_components/nextplate` into your Home Assistant `config/custom_components/` directory.
2. Restart Home Assistant.
3. Go to **Settings → Devices & Services → Add Integration** and search for **NextPlate**.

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
