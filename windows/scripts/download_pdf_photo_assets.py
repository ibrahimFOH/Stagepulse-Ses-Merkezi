#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""Download verified public-domain/CC0 photos used in Stagepulse student PDF visual plates."""
from __future__ import annotations

from pathlib import Path
from urllib.request import Request, urlopen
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
        request = Request(url, headers={"User-Agent": "StagepulseEducationPDF/1.0 (PDF visual asset; contact: stagepulse.com.tr)"})
        with urlopen(request, timeout=45) as response:
            data = response.read()
            content_type = response.headers.get("Content-Type", "")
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
