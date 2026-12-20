#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Download verified public-domain/CC0 photos used in Stagepulse student PDF visual plates."""
from __future__ import annotations

from pathlib import Path
from urllib.request import Request, urlopen
from urllib.error import HTTPError, URLError
import time
from PIL import Image
from io import BytesIO

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "ui" / "assets" / "pdf_photos"
SOURCES = {
    "mixer.jpg": "https://upload.wikimedia.org/wikipedia/commons/5/56/AudioMixer.jpg",
    "mic.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e8/Silver_and_black_studio_microphone_condenser.jpg/1280px-Silver_and_black_studio_microphone_condenser.jpg",
    "spl_calibration.jpg": "https://upload.wikimedia.org/wikipedia/commons/e/e1/Soundlevelmetercalibration.jpg",
    "dante.jpg": "https://upload.wikimedia.org/wikipedia/commons/thumb/5/55/Dante_interface.jpg/1280px-Dante_interface.jpg",
    "iem.jpg": "https://upload.wikimedia.org/wikipedia/commons/8/8a/IEM_Rack.jpg",
}

def main() -> int:
    OUT.mkdir(parents=True, exist_ok=True)
    for name, url in SOURCES.items():
        request = Request(url, headers={
            "User-Agent": "StagepulseEducationPDF/1.0 (PDF visual asset; contact: https://stagepulse.com.tr)",
            "Accept": "image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8",
        })
        last_error = None
        for attempt in range(7):
            try:
                with urlopen(request, timeout=60) as response:
                    data = response.read()
                    content_type = response.headers.get("Content-Type", "")
                last_error = None
                break
            except HTTPError as exc:
                last_error = exc
                if exc.code not in (429, 500, 502, 503, 504) or attempt == 6:
                    raise
                retry_after = exc.headers.get("Retry-After")
                delay = max(float(retry_after), 5.0) if retry_after and retry_after.isdigit() else min(10 * (2 ** attempt), 120)
                print(f"PDF_PHOTO_RETRY {name} HTTP {exc.code}; wait={delay}s; attempt={attempt + 1}/7")
                time.sleep(delay)
            except URLError as exc:
                last_error = exc
                if attempt == 6:
                    raise
                delay = min(5 * (2 ** attempt), 60)
                print(f"PDF_PHOTO_RETRY {name} network={exc.reason}; wait={delay}s; attempt={attempt + 1}/7")
                time.sleep(delay)
        if last_error is not None:
            raise RuntimeError(f"Fotoğraf kaynağı alınamadı: {name}") from last_error
        time.sleep(2.0)
        if not content_type.startswith("image/") or len(data) < 10_000:
            raise RuntimeError(f"Fotoğraf kaynağı geçersiz: {name}; type={content_type}; bytes={len(data)}")
        with Image.open(BytesIO(data)) as image:
            image.verify()
        with Image.open(BytesIO(data)) as image:
            if image.width < 500 or image.height < 350:
                raise RuntimeError(f"Fotoğraf çözünürlüğü yetersiz: {name} ({image.width}x{image.height})")
            image.load()
        (OUT / name).write_bytes(data)
        print(f"PDF_PHOTO_OK {name} {len(data)} bytes {content_type}")
    return 0

if __name__ == "__main__":
    raise SystemExit(main())
