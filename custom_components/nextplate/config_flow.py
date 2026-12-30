"""Config flow for the NextPlate integration."""
from __future__ import annotations

from typing import Any

import voluptuous as vol

from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers import selector

from .const import CONF_TODO_LIST, DOMAIN


class NextPlateConfigFlow(ConfigFlow, domain=DOMAIN):
    """Handle a config flow for NextPlate."""

    VERSION = 1

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> NextPlateOptionsFlow:
        """Return the options flow handler."""
        return NextPlateOptionsFlow()

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Handle the initial step."""
        await self.async_set_unique_id(DOMAIN)
        self._abort_if_unique_id_configured()

        if user_input is not None:
            return self.async_create_entry(title="NextPlate", data={})

        return self.async_show_form(step_id="user")


class NextPlateOptionsFlow(OptionsFlow):
    """Handle options for NextPlate."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        """Let the user pick the to-do list ingredients are written to."""
        if user_input is not None:
            return self.async_create_entry(title="", data=user_input)

        current_todo_list = self.config_entry.options.get(CONF_TODO_LIST)
        schema = vol.Schema(
            {
                vol.Optional(
                    CONF_TODO_LIST,
                    description={"suggested_value": current_todo_list},
                ): selector.EntitySelector(
                    selector.EntitySelectorConfig(domain="todo")
                ),
            }
        )
        return self.async_show_form(step_id="init", data_schema=schema)
