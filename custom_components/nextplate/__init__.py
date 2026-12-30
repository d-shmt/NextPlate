"""The NextPlate integration."""
from __future__ import annotations

from datetime import date
from pathlib import Path
from typing import Any

import voluptuous as vol

from homeassistant.components import frontend, panel_custom, websocket_api
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.const import Platform
from homeassistant.core import HomeAssistant, ServiceCall
from homeassistant.helpers import config_validation as cv
from homeassistant.util import dt as dt_util

from .const import (
    CONF_TODO_LIST,
    DOMAIN,
    LEGACY_SLOT_ALIASES,
    PANEL_ICON,
    PANEL_TITLE,
    SLOT_DINNER,
    STATIC_URL_PATH,
    VALID_SLOTS,
)
from .store import NextPlateStore

PLATFORMS: list[Platform] = [Platform.CALENDAR, Platform.SENSOR]

SERVICE_SET_MEAL = "set_meal"
SERVICE_DELETE_MEAL = "delete_meal"

SET_MEAL_SCHEMA = vol.Schema(
    {
        vol.Optional("date"): cv.date,
        vol.Required("slot", default=SLOT_DINNER): vol.In(
            (*VALID_SLOTS, *LEGACY_SLOT_ALIASES)
        ),
        vol.Required("meal"): cv.string,
        vol.Optional("carry_over", default=True): cv.boolean,
    }
)

DELETE_MEAL_SCHEMA = vol.Schema(
    {
        vol.Optional("date"): cv.date,
        vol.Required("slot"): vol.In(VALID_SLOTS),
        vol.Optional("carry_over", default=False): cv.boolean,
    }
)


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Set up NextPlate from a config entry."""
    store = NextPlateStore(hass)
    await store.async_load()

    hass.data.setdefault(DOMAIN, {})
    hass.data[DOMAIN]["store"] = store
    hass.data[DOMAIN]["entry"] = entry
    entry.async_on_unload(entry.add_update_listener(_async_update_listener))

    async def handle_set_meal(call: ServiceCall) -> None:
        day: date = call.data.get("date") or dt_util.now().date()
        slot: str = call.data["slot"]
        meal: str = call.data["meal"]
        carry_over: bool = call.data.get("carry_over", True)
        await store.async_set_meal(day, slot, meal, carry_over=carry_over)
        hass.bus.async_fire(f"{DOMAIN}_updated")

    async def handle_delete_meal(call: ServiceCall) -> None:
        day: date = call.data.get("date") or dt_util.now().date()
        slot: str = call.data["slot"]
        carry_over: bool = call.data.get("carry_over", False)
        await store.async_delete_meal(day, slot, carry_over=carry_over)
        hass.bus.async_fire(f"{DOMAIN}_updated")

    if not hass.services.has_service(DOMAIN, SERVICE_SET_MEAL):
        hass.services.async_register(
            DOMAIN, SERVICE_SET_MEAL, handle_set_meal, schema=SET_MEAL_SCHEMA
        )

    if not hass.services.has_service(DOMAIN, SERVICE_DELETE_MEAL):
        hass.services.async_register(
            DOMAIN, SERVICE_DELETE_MEAL, handle_delete_meal, schema=DELETE_MEAL_SCHEMA
        )

    websocket_api.async_register_command(hass, ws_get_meals)
    websocket_api.async_register_command(hass, ws_get_settings)
    websocket_api.async_register_command(hass, ws_set_persons)
    websocket_api.async_register_command(hass, ws_set_extra_meals)
    websocket_api.async_register_command(hass, ws_get_stash)
    websocket_api.async_register_command(hass, ws_set_stash)
    websocket_api.async_register_command(hass, ws_get_ingredients)
    websocket_api.async_register_command(hass, ws_set_ingredients)

    await _async_register_frontend(hass)

    await hass.config_entries.async_forward_entry_setups(entry, PLATFORMS)
    return True


async def _async_update_listener(hass: HomeAssistant, entry: ConfigEntry) -> None:
    """Reload the entry when its options change."""
    await hass.config_entries.async_reload(entry.entry_id)


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    """Unload a config entry."""
    unload_ok = await hass.config_entries.async_unload_platforms(entry, PLATFORMS)
    if unload_ok:
        frontend.async_remove_panel(hass, DOMAIN, warn_if_unknown=False)
        hass.data.pop(DOMAIN, None)
    return unload_ok


async def _async_register_frontend(hass: HomeAssistant) -> None:
    """Serve the panel files and (re-)register the sidebar panel.

    Runs on every setup, including a config entry reload, so the ?v= cache
    buster follows the panel file's mtime and a reload is enough to pick up
    frontend changes (no HA restart needed).
    """
    await _async_register_static_path(hass)

    frontend_dir = Path(__file__).parent / "frontend"
    panel_file = frontend_dir / "nextplate-panel.js"
    panel_version = int(panel_file.stat().st_mtime) if panel_file.exists() else 0

    # A panel cannot be registered twice, so drop the previous registration
    # (on a reload) before adding it again with the current module URL.
    frontend.async_remove_panel(hass, DOMAIN, warn_if_unknown=False)
    await panel_custom.async_register_panel(
        hass,
        webcomponent_name="nextplate-panel",
        frontend_url_path=DOMAIN,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=f"{STATIC_URL_PATH}/nextplate-panel.js?v={panel_version}",
        require_admin=False,
    )


async def _async_register_static_path(hass: HomeAssistant) -> None:
    """Register the static path once per Home Assistant run.

    Static paths cannot be unregistered and registering the same path again
    only adds an unreachable route, so remember it outside the config entry
    data (which is dropped on unload).
    """
    frontend_data = hass.data.setdefault(f"{DOMAIN}_frontend", {})
    if frontend_data.get("static_path_registered"):
        return
    await hass.http.async_register_static_paths(
        [
            StaticPathConfig(
                STATIC_URL_PATH,
                str(Path(__file__).parent / "frontend"),
                cache_headers=False,
            )
        ]
    )
    frontend_data["static_path_registered"] = True


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/get_meals",
    }
)
@websocket_api.async_response
async def ws_get_meals(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return all planned meals over WebSocket."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    connection.send_result(msg["id"], {"meals": store.get_all_meals()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/get_settings",
    }
)
@websocket_api.async_response
async def ws_get_settings(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the user-configurable settings over WebSocket."""
    entry: ConfigEntry | None = hass.data.get(DOMAIN, {}).get("entry")
    todo_list = entry.options.get(CONF_TODO_LIST) if entry else None
    connection.send_result(msg["id"], {"todo_list": todo_list})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/set_persons",
        vol.Required("date"): str,
        vol.Required("slot"): vol.In((*VALID_SLOTS, *LEGACY_SLOT_ALIASES)),
        vol.Required("persons"): [str],
    }
)
@websocket_api.async_response
async def ws_set_persons(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set or clear optional person assignments for a meal slot."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    store.set_slot_persons(msg["date"], msg["slot"], msg["persons"])
    await store.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/set_extra_meals",
        vol.Required("date"): str,
        vol.Required("slot"): vol.In((*VALID_SLOTS, *LEGACY_SLOT_ALIASES)),
        vol.Required("extras"): [
            vol.Schema(
                {
                    vol.Required("meal"): str,
                    vol.Optional("persons", default=[]): [str],
                }
            )
        ],
    }
)
@websocket_api.async_response
async def ws_set_extra_meals(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set or clear extra meals for a given day and slot."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    store.set_slot_extras(msg["date"], msg["slot"], msg["extras"])
    await store.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/get_ingredients",
        vol.Required("date"): str,
        vol.Required("slot"): vol.In((*VALID_SLOTS, *LEGACY_SLOT_ALIASES)),
    }
)
@websocket_api.async_response
async def ws_get_ingredients(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return ingredients for a given day and slot."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    ingredients = store.get_slot_ingredients(msg["date"], msg["slot"])
    connection.send_result(msg["id"], {"ingredients": ingredients})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/set_ingredients",
        vol.Required("date"): str,
        vol.Required("slot"): vol.In((*VALID_SLOTS, *LEGACY_SLOT_ALIASES)),
        vol.Required("ingredients"): [str],
    }
)
@websocket_api.async_response
async def ws_set_ingredients(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Set or clear ingredients for a given day and slot."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    store.set_slot_ingredients(msg["date"], msg["slot"], msg["ingredients"])
    await store.async_save()
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"ok": True})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/get_stash",
    }
)
@websocket_api.async_response
async def ws_get_stash(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Return the meal stash over WebSocket."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    connection.send_result(msg["id"], {"stash": store.get_stash()})


@websocket_api.websocket_command(
    {
        vol.Required("type"): "nextplate/set_stash",
        vol.Required("stash"): [str],
    }
)
@websocket_api.async_response
async def ws_set_stash(
    hass: HomeAssistant,
    connection: websocket_api.ActiveConnection,
    msg: dict[str, Any],
) -> None:
    """Replace the meal stash and notify other clients."""
    store: NextPlateStore = hass.data[DOMAIN]["store"]
    await store.async_set_stash(msg["stash"])
    hass.bus.async_fire(f"{DOMAIN}_updated")
    connection.send_result(msg["id"], {"ok": True})
