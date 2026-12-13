"""Konstanten für 3DPlan."""

from __future__ import annotations

DOMAIN = "plan3d"
NAME = "3DPlan"
VERSION = "0.4.0"

STORAGE_KEY = f"{DOMAIN}.plans"
STORAGE_VERSION = 1

# Statische Pfade, unter denen HA das Frontend und hochgeladene Grundrisse ausliefert
STATIC_URL = f"/{DOMAIN}_static"
MEDIA_URL = f"/{DOMAIN}_media"
MEDIA_DIR = DOMAIN  # Unterordner in /config

PANEL_URL_PATH = DOMAIN
PANEL_TITLE = NAME
PANEL_ICON = "mdi:floor-plan"
PANEL_ELEMENT = "plan3d-panel"

FRONTEND_FILE = "plan3d.js"

SIGNAL_PLANS_UPDATED = f"{DOMAIN}_plans_updated"

# Maximale Größe eines hochgeladenen Grundrissbilds (nach Base64-Dekodierung)
MAX_UPLOAD_BYTES = 12 * 1024 * 1024
ALLOWED_IMAGE_EXT = {".png", ".jpg", ".jpeg", ".webp", ".svg"}
