# AGENTS.md

Home Assistant custom integration for meal planning (lunch/dinner). Repo is distributed via HACS; `main` releases are automated.

## Layout / naming
- Integration lives entirely in `custom_components/nextplate/` — one flat package, no `src/`, no build step, no package manager.
- Code and classes are consistently named **NextPlate** (`NextPlateStore`, `NextPlatePanel`), matching the product/domain `nextplate`.
- The whole UI is one hand-written web component with shadow DOM: `frontend/nextplate-panel.js` (~1700 lines, all CSS in the `_renderShell()` template string). There is no framework and no bundler.
- Python: `__init__.py` (setup, services, websocket commands), `store.py` (persistence + carry-over logic), `calendar.py` (calendar entity), `sensor.py` (next-meal sensor), `const.py` (slots, calendar times, URLs).

## Verify (no test suite, no linter)
- `python3 -m py_compile custom_components/nextplate/*.py`
- `node --check custom_components/nextplate/frontend/nextplate-panel.js`
- CI only runs hassfest + HACS validation (`.github/workflows/validate.yml`); there are no local tests — verify new Python logic by loading the module with stubbed `homeassistant.*` modules and exercising its pure helpers (see `sensor.py`: `next_meal`, `slot_payload`). `__pycache__/` and `.DS_Store` are gitignored.

## Frontend reload quirk
- `nextplate-panel.js` is served from `STATIC_URL_PATH` with `?v=<file mtime>` read **at setup time** (`__init__.py`). Editing the JS does nothing until Home Assistant restarts/reloads the integration, then the URL changes so browsers pick it up. The module can execute twice in the same scoped registry (update while the frontend tab stayed open); the `customElements.get` guard at the end of the file is load-bearing — don't remove it.
- DOM changes require restarting HA; there is no hot reload.

## Data model (single HA Store, key `nextplate_data`)
```
{"meals": {"YYYY-MM-DD": {
  "lunch": "Meal", "dinner": "Meal",
  "lunch_persons": ["person.x"], "dinner_persons": ["person.x"],
  "lunch_extra": [{"meal": "...", "persons": ["person.x"]}], "dinner_extra": [...],
  "lunch_ingredients": ["..."], "dinner_ingredients": ["..."]
}}}
```
- `*_persons`, `*_extra` and `*_ingredients` are optional keys, removed when empty (`ws_set_persons` / `ws_set_extra_meals` / `ws_set_ingredients`).
- Meal stash lives in a separate HA Store (`nextplate_stash`, `{"stash": [...]}` max 60, newest first) via `get_stash`/`set_stash`; the panel migrates the former per-browser localStorage stash on first load, then syncs every change (300 ms debounce, `set_stash` fires `nextplate_updated`).
- Person IDs are raw `person.*` entity IDs; names/avatars are resolved on the frontend via `hass.states`.
- Carry-over is a 1:1 copy: setting `dinner` with `carry_over=True` writes the next day's `lunch` with the same meal, person assignment and extras (`_mirror_dinner_to_next_lunch`). Later dinner person/extra changes keep mirroring onto the carried lunch as long as its meal still matches; a manually edited lunch is left alone. Deleting `dinner` with carry-over removes the carried lunch only if meal, persons and extras still match exactly. Deleting a meal also removes its `*_persons`/`*_extra`. Frontend always sends `carry_over = (slot === "dinner")`.
- Legacy slot values `mittag`/`abend` (<= 0.1.1) are accepted as aliases everywhere (`normalize_slot()` in `const.py`) and stored keys are migrated to `lunch`/`dinner` on load (`NextPlateStore._migrate_legacy_keys`). Don't remove the aliases without a major release.

## Contract between backend and frontend
- WS commands: `nextplate/get_meals`, `nextplate/get_settings`, `nextplate/set_persons`, `nextplate/set_extra_meals`, `nextplate/get_ingredients`, `nextplate/set_ingredients`, `nextplate/get_stash`, `nextplate/set_stash`.
- Config entry options (options flow in `config_flow.py`): only `todo_list` — a `todo.*` entity ID the panel writes ticked ingredients to. There is no default: without it `_writeToTodoList` writes nothing. Options changes reload the entry via `entry.add_update_listener`.
- Services: `nextplate.set_meal`, `nextplate.delete_meal` (both fire the `nextplate_updated` bus event).
- Entities: `calendar.nextplate` plus `sensor.nextplate_next_meal` (state = next meal name, `unknown` when nothing is planned; attributes `date`, `slot`, `meal`, `persons`, `person_ids`, `extras`, `today`, `tomorrow`). The sensor listens to store updates and re-renders at each slot start (12:00/18:30) so it rolls over without polling.
- Frontend live-syncs by subscribing to `nextplate_updated` — every write path must fire it, or the UI goes stale.

## Conventions that differ from defaults
- **All user-facing text is English source.**
  - `services.yaml` names/descriptions are mirrored in `strings.json` + `translations/en.json` (the file hassfest checks for custom integrations); select options use `translation_key: meal_slot` + a `selector` section.
  - Panel strings live in the `I18N` dict in `nextplate-panel.js` (`en` is the fallback). Shipped locales: `en`, `de`, `it`, `fr`, `es` — keep all dictionaries key-identical (55 keys) and placeholders intact. Use `_t(key, params)`, never hardcode UI text.
  - Plural-sensitive keys are `{one, other}` objects; `_t()` picks the form via `Intl.PluralRules` (`params.n`/`count`/`total`). Lunch/dinner count labels resolve through `lunchWord`/`dinnerWord` at the call site.
  - Dates/months/weekdays follow the Home Assistant profile locale via `_locale()` + `Intl` — never hardcode a locale.
  - Add translations as `translations/<lang>.json` (+ matching `I18N` entry); calendar event labels live in `_SLOT_LABELS` in `calendar.py`. Don't reintroduce hard-coded languages.
- Theming: dark is the base CSS (fallbacks are dark values); light mode is a set of `:host([light])` overrides toggled by `_updateTheme()` from `hass.themes.darkMode`. Any new color must be added for light explicitly, or it will be unreadable on light dashboards. Brand accents use the `--np-*` tokens defined on `:host` / `:host([light])` (logo colors crushed-berry `#880d1e`, icy-aqua `#a8f9ff`, pastel-petal `#eac5d8`; gradients via `--np-bar-fill`); the toolbar intentionally keeps the HA `--primary-color`. Person badge backgrounds use brand-colour `bg`/`fg` pairs in `_getPersons()` (also visible behind transparent person pictures).
- Week view does **not** start on Monday: `_startDate = today - 1` (rolling, yesterday first) and the week badge uses `_startDate + 1`. `_getMondayOfWeek()` is dead code. Preserve this behavior unless asked.
- Person indicators encode meal scope, not an on/off switch: **no icon = household/system-wide meal**, badges = that meal is only for those persons (one badge each). Badges are state and stay visible outside edit mode; only the neutral person-add button (household meals) is added on `focusin` / removed on `focusout` (120 ms grace) via `_bindPersonControlToEdit()`. Never render a dedicated "household" icon. Extra meals are added with the per-slot `+` (`_pendingExtra` + `_renderDays()`, not an imperative DOM insert, so a re-render can't wipe the new row); the `+` must only render when individual meals exist and at least one known person has no meal in that slot — never as a permanent affordance, and the meal it creates is assigned to exactly those uncovered persons (no extra click to assign them later). Extras are intentionally not visually distinguished from main meals (no rail, no indentation); the `extra` class remains only as a semantic hook. The `mousedown` → `preventDefault()` handlers on the row buttons are deliberate: without them the input's `blur` commit re-renders and the click/popover is lost. The stash drawer surfaces dormant dishes (not planned for over 30 days, or not in the current plan) in a 'Long time ago' section with their age. Drag & drop moves/swaps whole slot bundles (meal + persons + extras) 1:1 via `_applyBundle`; dragging an extra meal onto an occupied slot turns the displaced main meal into an extra of the source slot instead of overwriting it. Copies from the stash take over only the meal text and keep the target's persons/extras.
- Version in `manifest.json` is managed by release-please (`$.version`); don't bump it by hand. Releases come from conventional commits on `main`.

## Releases (release-please)
- `.github/workflows/release.yml` runs release-please on every push to `main`. It opens/updates a release PR; merging it creates the tag and the GitHub release.
- **Changelog, release notes and UI strings are English** (section headings in `release-please-config.json`, commit subjects, `CHANGELOG.md`, GitHub release bodies, `I18N` dict). Localisations go through the i18n mechanisms above, not hard-coded text.
- Only conventional commits count (`feat:`, `fix:`, `perf:`, `deps:`…) — plain messages are dropped from the changelog, so prefix them (in English).
- Tags **and** GitHub release names are bare semver without `v` and without a component (`0.2.0`), and `manifest.json` `version` is kept identical. The Marketplace uses the tag as the version and refuses installs when the manifest version differs.
- `CHANGELOG.md` is generated by release-please; the Marketplace shows the **GitHub release body**, which release-please fills from that changelog section. No extra file is read by the Marketplace.
- Repo setting prerequisite: GitHub Actions must be allowed to create pull requests, otherwise the release PR never appears.
- `0.1.0` was bootstrapped with a manual release (done). After that, never tag or bump by hand — release-please owns both.
- `main` is protected by the "Protect main" ruleset (PR required, `hassfest` + `hacs` checks required, no force-push/delete; repository admins bypass). Note: Validate runs on release-please PR branches start as `action_required` and must be approved once (Actions tab or `POST /actions/runs/{id}/approve`) before they execute.

## Marketplace submission
- In-repo prerequisites are done: manifest `version` == release tag (release-please), `categories` set in `manifest.json`, `brand/icon.png` (256x256) inside the integration, complete `translations/en.json`, hassfest + HACS action green, releases published. Brand images are taken from the latest release, so merge the release PR first.
- Catalog entry = PR to `hacs/default` adding `"d-shmt/NextPlate"` to the `integration` JSON array (alphabetical; currently right after `"d-shmt/ha-opencloud-integration"`). The catalog refreshes about every 4 hours, Home Assistant reads it about every 6 hours.
- Until then, users can add the repo from a link (Marketplace "Add from link" / HACS custom repository, category Integration) — updates then arrive via the GitHub API instead of the catalog.
