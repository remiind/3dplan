"""Ende-zu-Ende-Tests der Integration gegen ein Test-Home-Assistant."""

import base64
import os

from homeassistant.core import HomeAssistant
from homeassistant.setup import async_setup_component
from pytest_homeassistant_custom_component.common import MockConfigEntry

from custom_components.plan3d.const import DOMAIN, MEDIA_DIR


async def _setup(hass: HomeAssistant) -> MockConfigEntry:
    assert await async_setup_component(hass, "http", {})
    entry = MockConfigEntry(domain=DOMAIN, title="3DPlan", data={})
    entry.add_to_hass(hass)
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    return entry


async def test_setup_registers_panel(hass: HomeAssistant) -> None:
    await _setup(hass)
    panels = hass.data["frontend_panels"]
    assert DOMAIN in panels
    panel = panels[DOMAIN]
    assert panel.sidebar_title == "3DPlan"
    assert panel.config["_panel_custom"]["name"] == "plan3d-panel"
    assert panel.config["_panel_custom"]["module_url"].startswith("/plan3d_static/plan3d.js?v=")


async def test_crud_roundtrip(hass: HomeAssistant, hass_ws_client) -> None:
    await _setup(hass)
    ws = await hass_ws_client(hass)

    await ws.send_json({"id": 1, "type": "plan3d/list"})
    res = await ws.receive_json()
    assert res["success"] and res["result"] == {"plans": [], "can_edit": True}

    await ws.send_json({"id": 2, "type": "plan3d/subscribe"})
    assert (await ws.receive_json())["success"]

    plan = {"id": "plan_test", "name": "Wohnung", "floors": [{"id": "f1", "rooms": [], "items": []}]}
    await ws.send_json({"id": 3, "type": "plan3d/save", "plan": plan})
    msg = await ws.receive_json()
    # Reihenfolge von Event und Ergebnis ist nicht garantiert
    msgs = [msg, await ws.receive_json()]
    result = next(m for m in msgs if m.get("type") == "result")
    event = next(m for m in msgs if m.get("type") == "event")
    assert result["success"] and result["result"]["plan"]["updated"] > 0
    assert event["event"] == {"plan_id": "plan_test", "action": "saved"}

    await ws.send_json({"id": 4, "type": "plan3d/get", "plan_id": "plan_test"})
    res = await ws.receive_json()
    assert res["result"]["plan"]["name"] == "Wohnung"

    await ws.send_json({"id": 5, "type": "plan3d/save", "plan": {"id": "../evil", "floors": []}})
    res = await ws.receive_json()
    assert not res["success"] and res["error"]["code"] == "invalid_format"

    await ws.send_json({"id": 6, "type": "plan3d/delete", "plan_id": "plan_test"})
    msgs = [await ws.receive_json(), await ws.receive_json()]
    assert any(m.get("type") == "result" and m["success"] for m in msgs)

    await ws.send_json({"id": 7, "type": "plan3d/get", "plan_id": "plan_test"})
    res = await ws.receive_json()
    assert not res["success"] and res["error"]["code"] == "not_found"


async def test_upload(hass: HomeAssistant, hass_ws_client) -> None:
    await _setup(hass)
    ws = await hass_ws_client(hass)
    png = base64.b64encode(b"\x89PNG\r\n\x1a\nfake").decode()
    await ws.send_json({"id": 1, "type": "plan3d/upload", "filename": "grundriss.png", "data": f"data:image/png;base64,{png}"})
    res = await ws.receive_json()
    assert res["success"]
    url = res["result"]["url"]
    assert url.startswith("/plan3d_media/") and url.endswith(".png")
    path = os.path.join(hass.config.path(MEDIA_DIR), url.rsplit("/", 1)[1])
    assert os.path.exists(path)

    await ws.send_json({"id": 2, "type": "plan3d/upload", "filename": "x.exe", "data": png})
    res = await ws.receive_json()
    assert not res["success"]


async def test_non_admin_cannot_save(hass: HomeAssistant, hass_ws_client, hass_read_only_access_token) -> None:
    await _setup(hass)
    ws = await hass_ws_client(hass, hass_read_only_access_token)
    await ws.send_json({"id": 1, "type": "plan3d/list"})
    res = await ws.receive_json()
    assert res["success"] and res["result"]["can_edit"] is False
    await ws.send_json({"id": 2, "type": "plan3d/save", "plan": {"id": "p", "floors": []}})
    res = await ws.receive_json()
    assert not res["success"] and res["error"]["code"] == "unauthorized"


async def test_unload(hass: HomeAssistant) -> None:
    entry = await _setup(hass)
    assert await hass.config_entries.async_unload(entry.entry_id)
    await hass.async_block_till_done()
    assert DOMAIN not in hass.data["frontend_panels"]
    # erneut laden darf nicht an doppelt registrierten Pfaden scheitern
    assert await hass.config_entries.async_setup(entry.entry_id)
    await hass.async_block_till_done()
    assert DOMAIN in hass.data["frontend_panels"]
