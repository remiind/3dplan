"""Websocket-API, über die Panel und Karte Pläne lesen und speichern."""

from __future__ import annotations

import base64
import binascii
import os
import re
import uuid
from typing import Any

import voluptuous as vol

from homeassistant.components import websocket_api
from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_connect

from .const import (
    ALLOWED_IMAGE_EXT,
    DOMAIN,
    MAX_UPLOAD_BYTES,
    MEDIA_DIR,
    MEDIA_URL,
    SIGNAL_PLANS_UPDATED,
)
from .store import PlanStore

PLAN_ID_RE = re.compile(r"^[A-Za-z0-9_\-]{1,64}$")


def _store(hass: HomeAssistant) -> PlanStore:
    return hass.data[DOMAIN]["store"]


@callback
def async_register(hass: HomeAssistant) -> None:
    websocket_api.async_register_command(hass, ws_list)
    websocket_api.async_register_command(hass, ws_get)
    websocket_api.async_register_command(hass, ws_save)
    websocket_api.async_register_command(hass, ws_delete)
    websocket_api.async_register_command(hass, ws_subscribe)
    websocket_api.async_register_command(hass, ws_upload)


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/list"})
@callback
def ws_list(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    connection.send_result(
        msg["id"],
        {"plans": _store(hass).list(), "can_edit": connection.user.is_admin},
    )


@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/get", vol.Required("plan_id"): str}
)
@callback
def ws_get(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    plan = _store(hass).get(msg["plan_id"])
    if plan is None:
        connection.send_error(msg["id"], "not_found", "Plan nicht gefunden")
        return
    connection.send_result(msg["id"], {"plan": plan})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/save", vol.Required("plan"): dict}
)
@callback
def ws_save(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    plan = msg["plan"]
    plan_id = plan.get("id")
    if not isinstance(plan_id, str) or not PLAN_ID_RE.match(plan_id):
        connection.send_error(msg["id"], "invalid_format", "Ungültige Plan-ID")
        return
    if not isinstance(plan.get("floors", []), list):
        connection.send_error(msg["id"], "invalid_format", "floors muss eine Liste sein")
        return
    saved = _store(hass).save(plan)
    connection.send_result(msg["id"], {"plan": saved})


@websocket_api.require_admin
@websocket_api.websocket_command(
    {vol.Required("type"): f"{DOMAIN}/delete", vol.Required("plan_id"): str}
)
@callback
def ws_delete(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    if not _store(hass).delete(msg["plan_id"]):
        connection.send_error(msg["id"], "not_found", "Plan nicht gefunden")
        return
    connection.send_result(msg["id"])


@websocket_api.websocket_command({vol.Required("type"): f"{DOMAIN}/subscribe"})
@callback
def ws_subscribe(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Meldet jede Änderung an einem Plan, damit offene Karten nachladen."""

    @callback
    def forward(plan_id: str, action: str) -> None:
        connection.send_message(
            websocket_api.event_message(msg["id"], {"plan_id": plan_id, "action": action})
        )

    connection.subscriptions[msg["id"]] = async_dispatcher_connect(
        hass, SIGNAL_PLANS_UPDATED, forward
    )
    connection.send_result(msg["id"])


@websocket_api.require_admin
@websocket_api.websocket_command(
    {
        vol.Required("type"): f"{DOMAIN}/upload",
        vol.Required("filename"): str,
        vol.Required("data"): str,
    }
)
@websocket_api.async_response
async def ws_upload(
    hass: HomeAssistant, connection: websocket_api.ActiveConnection, msg: dict[str, Any]
) -> None:
    """Speichert ein Grundrissbild unter /config/plan3d und gibt die URL zurück."""
    ext = os.path.splitext(msg["filename"])[1].lower()
    if ext not in ALLOWED_IMAGE_EXT:
        connection.send_error(msg["id"], "invalid_format", "Nur PNG, JPG, WebP oder SVG")
        return
    payload = msg["data"]
    if "," in payload[:100]:  # data:image/png;base64,....
        payload = payload.split(",", 1)[1]
    try:
        raw = base64.b64decode(payload, validate=True)
    except (binascii.Error, ValueError):
        connection.send_error(msg["id"], "invalid_format", "Bilddaten sind kein gültiges Base64")
        return
    if len(raw) > MAX_UPLOAD_BYTES:
        connection.send_error(msg["id"], "too_large", "Bild ist zu groß (max. 12 MB)")
        return

    name = f"{uuid.uuid4().hex[:12]}{ext}"
    path = os.path.join(hass.config.path(MEDIA_DIR), name)

    def _write() -> None:
        os.makedirs(os.path.dirname(path), exist_ok=True)
        with open(path, "wb") as fh:
            fh.write(raw)

    await hass.async_add_executor_job(_write)
    connection.send_result(msg["id"], {"url": f"{MEDIA_URL}/{name}"})
