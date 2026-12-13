"""3DPlan – eigener 3D-Grundriss für Home Assistant.

Die Integration stellt drei Dinge bereit:
* einen Speicher für Grundrisse samt Websocket-API (``websocket.py``),
* das Panel in der Seitenleiste (Editor, Live- und 3D-Ansicht),
* die Dashboard-Karte ``custom:plan3d-card`` (gleiches JS-Modul).
"""

from __future__ import annotations

import hashlib
import logging
import os

from homeassistant.components import frontend, panel_custom
from homeassistant.components.http import StaticPathConfig
from homeassistant.config_entries import ConfigEntry
from homeassistant.core import HomeAssistant

from . import websocket
from .const import (
    DOMAIN,
    FRONTEND_FILE,
    MEDIA_DIR,
    MEDIA_URL,
    PANEL_ELEMENT,
    PANEL_ICON,
    PANEL_TITLE,
    PANEL_URL_PATH,
    STATIC_URL,
    VERSION,
)
from .store import PlanStore

_LOGGER = logging.getLogger(__name__)

FRONTEND_DIR = os.path.join(os.path.dirname(__file__), "frontend")


def _file_hash(path: str) -> str:
    """Kurzer Inhalts-Hash, damit Browser nach Updates nicht die alte Datei cachen."""
    try:
        with open(path, "rb") as fh:
            return hashlib.sha1(fh.read()).hexdigest()[:10]
    except OSError:
        return VERSION


async def async_setup_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data.setdefault(DOMAIN, {})

    if "store" not in data:
        store = PlanStore(hass)
        await store.async_load()
        data["store"] = store

    # Statische Pfade lassen sich nicht wieder abmelden -> nur einmal pro HA-Start
    if not data.get("http_registered"):
        media_path = hass.config.path(MEDIA_DIR)
        await hass.async_add_executor_job(
            lambda: os.makedirs(media_path, exist_ok=True)
        )
        await hass.http.async_register_static_paths(
            [
                StaticPathConfig(STATIC_URL, FRONTEND_DIR, False),
                StaticPathConfig(MEDIA_URL, media_path, False),
            ]
        )
        data["http_registered"] = True

    if not data.get("ws_registered"):
        websocket.async_register(hass)
        data["ws_registered"] = True

    file_hash = await hass.async_add_executor_job(
        _file_hash, os.path.join(FRONTEND_DIR, FRONTEND_FILE)
    )
    module_url = f"{STATIC_URL}/{FRONTEND_FILE}?v={file_hash}"
    data["module_url"] = module_url

    # Lädt das Modul in jedem Dashboard, damit custom:plan3d-card verfügbar ist
    frontend.add_extra_js_url(hass, module_url)

    await panel_custom.async_register_panel(
        hass,
        frontend_url_path=PANEL_URL_PATH,
        webcomponent_name=PANEL_ELEMENT,
        sidebar_title=PANEL_TITLE,
        sidebar_icon=PANEL_ICON,
        module_url=module_url,
        require_admin=False,
        config={"version": VERSION},
    )
    _LOGGER.debug("3DPlan %s geladen (%s)", VERSION, module_url)
    return True


async def async_unload_entry(hass: HomeAssistant, entry: ConfigEntry) -> bool:
    data = hass.data.get(DOMAIN, {})
    frontend.async_remove_panel(hass, PANEL_URL_PATH)
    if module_url := data.pop("module_url", None):
        remove = getattr(frontend, "remove_extra_js_url", None)
        if remove is not None:
            remove(hass, module_url)
    return True
