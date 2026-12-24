# -*- coding: utf-8 -*-
"""Stagepulse Yönetim Paneli: sınırlı localhost statik varlık sunucusu."""
from __future__ import annotations

import functools
import sys
import threading
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path

import webview

APP_VERSION = "4.1.8"
HOST = "127.0.0.1"


def resource_path(relative: str) -> Path:
    base = Path(getattr(sys, "_MEIPASS", Path(__file__).resolve().parent))
    return base / relative


class SecureAssetHandler(SimpleHTTPRequestHandler):
    def list_directory(self, path: str):
        self.send_error(403, "Directory listing is disabled")
        return None

    def end_headers(self) -> None:
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "DENY")
        self.send_header("Cache-Control", "no-store")
        self.send_header("Permissions-Policy", "camera=(), microphone=(), geolocation=(), payment=()")
        self.send_header(
            "Content-Security-Policy",
            "default-src 'self' data: blob:; script-src 'self'; "
            "style-src 'self' 'unsafe-inline'; img-src 'self' data: blob:; "
            "connect-src 'self' https://*.supabase.co wss://*.supabase.co https://api.groq.com; "
            "frame-src 'none'; object-src 'none'; base-uri 'none'; "
            "form-action 'self'; frame-ancestors 'none'",
        )
        super().end_headers()

    def log_message(self, fmt: str, *args) -> None:
        return


class LocalAssetServer(ThreadingHTTPServer):
    allow_reuse_address = True
    daemon_threads = True


def main() -> None:
    assets = resource_path("assets").resolve()
    if not assets.is_dir():
        raise RuntimeError(f"Yönetim arayüzü varlık klasörü bulunamadı: {assets}")

    handler = functools.partial(SecureAssetHandler, directory=str(assets))
    server = LocalAssetServer((HOST, 0), handler)
    port = int(server.server_address[1])
    thread = threading.Thread(target=server.serve_forever, name="StagepulseLocalUI", daemon=True)
    thread.start()
    try:
        webview.create_window(
            f"Stagepulse | Usta Öğretmen Yönetim Paneli v{APP_VERSION}",
            f"http://{HOST}:{port}/index.html",
            width=1280,
            height=820,
            min_size=(980, 650),
            background_color="#0b0b0c",
            text_select=True,
        )
        webview.start(debug=False)
    finally:
        server.shutdown()
        server.server_close()
        thread.join(timeout=2)


if __name__ == "__main__":
    main()
