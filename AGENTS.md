# AGENTS.md

Home Assistant custom integration for meal planning (Mittag/Abend). Repo is distributed via HACS; `main` releases are automated.

## Layout / naming
- Integration lives entirely in `custom_components/nextplate/` — one flat package, no `src/`, no build step, no package manager.
- Code and classes internally say **"Essensplaner"** (`EssensplanerStore`, `EssensplanerPanel`) even though the product/domain is `nextplate`. Don't rename on sight.
- The whole UI is one hand-written web component with shadow DOM: `frontend/nextplate-panel.js` (~1700 lines, all CSS in the `_renderShell()` template string). There is no framework and no bundler.
- Python: `__init__.py` (setup, services, websocket commands), `store.py` (persistence + carry-over logic), `calendar.py` (calendar entity), `const.py` (slots, calendar times, URLs).

## Verify (no test suite, no linter)
- `python3 -m py_compile custom_components/nextplate/*.py`
- `node --check custom_components/nextplate/frontend/nextplate-panel.js`
- CI only runs hassfest + HACS validation (`.github/workflows/validate.yml`); there are no local tests. Delete `__pycache__/` after py_compile — it is not gitignored.

## Frontend reload quirk
- `nextplate-panel.js` is served from `STATIC_URL_PATH` with `?v=<file mtime>` read **at setup time** (`__init__.py`). Editing the JS does nothing until Home Assistant restarts/reloads the integration, then the URL changes so browsers pick it up.
- DOM changes require restarting HA; there is no hot reload.

## Data model (single HA Store, key `nextplate_data`)
```
{"meals": {"YYYY-MM-DD": {
  "mittag": "Gericht", "abend": "Gericht",
  "mittag_persons": ["person.x"], "abend_persons": ["person.x"],
  "mittag_extra": [{"meal": "...", "persons": ["person.x"]}], "abend_extra": [...]
}}}
```
- `*_persons` and `*_extra` are optional keys, removed when empty (`ws_set_persons` / `ws_set_extra_meals`).
- Person IDs are raw `person.*` entity IDs; names/avatars are resolved on the frontend via `hass.states`.
- Carry-over: setting `abend` with `carry_over=True` also writes the next day's `mittag`; deleting `abend` with carry-over removes the next day's `mittag` only if it still equals the old value. Frontend always sends `carry_over = (slot === "abend")`.

## Contract between backend and frontend
- WS commands: `nextplate/get_meals`, `nextplate/set_persons`, `nextplate/set_extra_meals`.
- Services: `nextplate.set_meal`, `nextplate.delete_meal` (both fire the `nextplate_updated` bus event).
- Frontend live-syncs by subscribing to `nextplate_updated` — every write path must fire it, or the UI goes stale.

## Conventions that differ from defaults
- **All user-facing text is German**, hardcoded in the panel JS and `services.yaml`. `translations/` only covers config-flow strings. Don't translate the UI.
- Theming: dark is the base CSS (fallbacks are dark values); light mode is a set of `:host([light])` overrides toggled by `_updateTheme()` from `hass.themes.darkMode`. Any new color must be added for light explicitly, or it will be unreadable on light dashboards.
- Week view does **not** start on Monday: `_startDate = today - 1` (rolling, yesterday first) and the KW badge uses `_startDate + 1`. `_getMondayOfWeek()` is dead code. Preserve this behavior unless asked.
- Person indicators encode meal scope, not an on/off switch: **no icon = household/system-wide meal**, badges = that meal is only for those persons (one badge each). Badges are state and stay visible outside edit mode; only the neutral person-add button (household meals) is added on `focusin` / removed on `focusout` (120 ms grace) via `_bindPersonControlToEdit()`. Never render a dedicated "household" icon. Extra meals are added with the per-slot `+` (`_pendingExtra` + `_renderDays()`, not an imperative DOM insert, so a re-render can't wipe the new row); the `+` must only render when individual meals exist and at least one known person has no meal in that slot — never as a permanent affordance, and the meal it creates is assigned to exactly those uncovered persons (no extra click to assign them later). Extras are marked by a rail pseudo-element (`.input-row.extra::before`), not by indentation, so all rows keep the same left edge. The `mousedown` → `preventDefault()` handlers on the row buttons are deliberate: without them the input's `blur` commit re-renders and the click/popover is lost.
- Version in `manifest.json` is managed by release-please (`$.version`); don't bump it by hand. Releases come from conventional commits on `main`.

## Releases (release-please)
- `.github/workflows/release.yml` runs release-please on every push to `main`. It opens/updates a release PR; merging it creates the tag and the GitHub release.
- **Changelog and release notes are English** (section headings in `release-please-config.json`, commit subjects, `CHANGELOG.md`, GitHub release bodies). Only the in-app UI text stays German — don't mix the two.
- Only conventional commits count (`feat:`, `fix:`, `perf:`, `deps:`…) — plain messages are dropped from the changelog, so prefix them (in English).
- Tags **and** GitHub release names are bare semver without `v` and without a component (`0.2.0`), and `manifest.json` `version` is kept identical. The Marketplace uses the tag as the version and refuses installs when the manifest version differs.
- `CHANGELOG.md` is generated by release-please; the Marketplace shows the **GitHub release body**, which release-please fills from that changelog section. No extra file is read by the Marketplace.
- Repo setting prerequisite: GitHub Actions must be allowed to create pull requests, otherwise the release PR never appears.
- First release only: the repo has no tag yet, so `0.1.0` had to be tagged/released manually once; after that, never tag or bump by hand.
