"""Persistente Ablage der Grundrisse in /config/.storage/plan3d.plans."""

from __future__ import annotations

from copy import deepcopy
import time
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from .const import SIGNAL_PLANS_UPDATED, STORAGE_KEY, STORAGE_VERSION


class PlanStore:
    """Hält alle Pläne im Speicher und schreibt sie verzögert auf Platte."""

    def __init__(self, hass: HomeAssistant) -> None:
        self.hass = hass
        self._store: Store[dict[str, Any]] = Store(hass, STORAGE_VERSION, STORAGE_KEY)
        self._plans: dict[str, dict[str, Any]] = {}

    async def async_load(self) -> None:
        data = await self._store.async_load() or {}
        plans = data.get("plans", {})
        self._plans = plans if isinstance(plans, dict) else {}

    @callback
    def _data_to_save(self) -> dict[str, Any]:
        return {"plans": self._plans}

    @callback
    def list(self) -> list[dict[str, Any]]:
        return sorted(
            (
                {
                    "id": plan_id,
                    "name": plan.get("name") or plan_id,
                    "updated": plan.get("updated", 0),
                }
                for plan_id, plan in self._plans.items()
            ),
            key=lambda p: p["name"].lower(),
        )

    @callback
    def get(self, plan_id: str) -> dict[str, Any] | None:
        plan = self._plans.get(plan_id)
        return deepcopy(plan) if plan is not None else None

    @callback
    def save(self, plan: dict[str, Any]) -> dict[str, Any]:
        plan = deepcopy(plan)
        plan["updated"] = int(time.time() * 1000)
        self._plans[plan["id"]] = plan
        self._store.async_delay_save(self._data_to_save, 1.0)
        async_dispatcher_send(self.hass, SIGNAL_PLANS_UPDATED, plan["id"], "saved")
        return deepcopy(plan)

    @callback
    def delete(self, plan_id: str) -> bool:
        if plan_id not in self._plans:
            return False
        del self._plans[plan_id]
        self._store.async_delay_save(self._data_to_save, 1.0)
        async_dispatcher_send(self.hass, SIGNAL_PLANS_UPDATED, plan_id, "deleted")
        return True
