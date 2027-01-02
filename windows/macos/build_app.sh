#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

TARGET_ARCH="${1:-$(uname -m)}"
case "$TARGET_ARCH" in
  x86_64|arm64) ;;
  *) echo "Desteklenmeyen macOS mimarisi: $TARGET_ARCH" >&2; exit 2 ;;
esac

HOST_ARCH="$(uname -m)"
if [[ "$HOST_ARCH" != "$TARGET_ARCH" ]]; then
  echo "Çapraz derleme desteklenmiyor. Hedef=$TARGET_ARCH, derleme makinesi=$HOST_ARCH" >&2
  exit 2
fi

VERSION="$(python - <<'PY'
import re
from pathlib import Path
source = Path("Merkez.py").read_text(encoding="utf-8")
match = re.search(r'^APP_VERSION\s*=\s*"([^"]+)"', source, re.M)
if not match:
    raise SystemExit("Merkez.py içinde APP_VERSION bulunamadı.")
print(match.group(1))
PY
)"

ICONSET="$ROOT/build/macos-icon.iconset"
mkdir -p "$ICONSET" "$ROOT/build" "$ROOT/dist"
ICON_SOURCE="$ROOT/ui/assets/stagepulse-icon-256.png"
test -f "$ICON_SOURCE" || { echo "Stagepulse ikon kaynağı eksik: $ICON_SOURCE" >&2; exit 3; }

# Apple iconset accepts five base sizes and their corresponding @2x variants.
sips -z 16 16 "$ICON_SOURCE" --out "$ICONSET/icon_16x16.png" >/dev/null
sips -z 32 32 "$ICON_SOURCE" --out "$ICONSET/icon_16x16@2x.png" >/dev/null
sips -z 32 32 "$ICON_SOURCE" --out "$ICONSET/icon_32x32.png" >/dev/null
sips -z 64 64 "$ICON_SOURCE" --out "$ICONSET/icon_32x32@2x.png" >/dev/null
sips -z 128 128 "$ICON_SOURCE" --out "$ICONSET/icon_128x128.png" >/dev/null
sips -z 256 256 "$ICON_SOURCE" --out "$ICONSET/icon_128x128@2x.png" >/dev/null
sips -z 256 256 "$ICON_SOURCE" --out "$ICONSET/icon_256x256.png" >/dev/null
sips -z 512 512 "$ICON_SOURCE" --out "$ICONSET/icon_256x256@2x.png" >/dev/null
sips -z 512 512 "$ICON_SOURCE" --out "$ICONSET/icon_512x512.png" >/dev/null
sips -z 1024 1024 "$ICON_SOURCE" --out "$ICONSET/icon_512x512@2x.png" >/dev/null
iconutil -c icns "$ICONSET" -o "$ROOT/build/stagepulse.icns"

rm -rf "$ROOT/build/pyinstaller" "$ROOT/dist/Stagepulse Ses Merkezi.app"
mkdir -p "$ROOT/build/pyinstaller" "$ROOT/dist"

DOCS=(
  "00_BASLANGIC_TR.md"
  "01_CANLI_SES_IS_AKISI_TR.md"
  "02_PA_ARRAY_SUB_HIZALAMA_TR.md"
  "03_RF_KABLOSUZ_SISTEM_TR.md"
  "04_SES_KALITE_KONTROL_TR.md"
  "05_KONUSMA_KAYDI_HAZIRLIK_TR.md"
  "06_YAPAY_ZEKA_ISTEMLERI_TR.md"
  "07_GURULTU_YALITIM_RAPORU_TR.md"
  "08_SES_AI_ARASTIRMA_REHBERI_TR.md"
  "09_API_GIZLILIK_TR.md"
  "10_MUZIK_PRODUKSIYONU_VE_OGRENME_TR.md"
)
DATA_ARGS=(
  --add-data "ui:ui"
  --add-data "araclar:araclar"
  --add-data "egitim_paketleri:egitim_paketleri"
  --add-data "references:references"
)
for DOC in "${DOCS[@]}"; do
  test -f "$ROOT/docs/$DOC" || { echo "Öğrenci rehberi eksik: $DOC" >&2; exit 4; }
  DATA_ARGS+=(--add-data "docs/$DOC:docs")
done

python -m PyInstaller \
  --noconfirm --clean --onedir --windowed --contents-directory _internal \
  --workpath "$ROOT/build/pyinstaller" --distpath "$ROOT/dist" \
  --name "Stagepulse Ses Merkezi" \
  --target-arch "$TARGET_ARCH" \
  --osx-bundle-identifier "com.stagepulse.sesmerkezi" \
  --icon "$ROOT/build/stagepulse.icns" \
  --collect-data certifi \
  --collect-all webview \
  --collect-all numpy \
  --collect-all scipy \
  --collect-all soundfile \
  --collect-all sounddevice \
  --collect-all _sounddevice_data \
  --collect-all keyring \
  --collect-all objc \
  --collect-all AppKit \
  --collect-all Foundation \
  --collect-all Quartz \
  --collect-all WebKit \
  --collect-all Security \
  --hidden-import webview.platforms.cocoa \
  --hidden-import Quartz \
  --hidden-import WebKit \
  --hidden-import Security \
  --hidden-import keyring.backends.macOS \
  "${DATA_ARGS[@]}" \
  "$ROOT/Merkez.py"

APP="$ROOT/dist/Stagepulse Ses Merkezi.app"
PLIST="$APP/Contents/Info.plist"
EXECUTABLE="$APP/Contents/MacOS/Stagepulse Ses Merkezi"
test -d "$APP" || { echo "PyInstaller .app paketi üretmedi." >&2; exit 5; }
test -f "$EXECUTABLE" || { echo "Uygulama çalıştırılabilir dosyası bulunamadı." >&2; exit 5; }

python - "$PLIST" <<'PY'
import plistlib
import sys
from pathlib import Path

path = Path(sys.argv[1])
with path.open("rb") as source:
    info = plistlib.load(source)
info["CFBundleDisplayName"] = "Stagepulse Ses Merkezi"
info["CFBundleName"] = "Stagepulse Ses Merkezi"
info["LSMinimumSystemVersion"] = "15.0"
info["NSMicrophoneUsageDescription"] = "Stagepulse, RTA ve SPL ölçümü için seçtiğin ses giriş aygıtına erişir."
info["NSHighResolutionCapable"] = True
with path.open("wb") as target:
    plistlib.dump(info, target, fmt=plistlib.FMT_XML, sort_keys=True)
PY

ACTUAL_ARCHS="$(lipo -archs "$EXECUTABLE")"
echo "$ACTUAL_ARCHS" | grep -q "$TARGET_ARCH" || {
  echo "Uygulama mimarisi hatalı. Beklenen=$TARGET_ARCH, bulunan=$ACTUAL_ARCHS" >&2
  exit 6
}

# sounddevice depends on the architecture-matched PortAudio dylib shipped in its wheel.
PORTAUDIO="$(find "$APP/Contents" -name 'libportaudio.dylib' -type f -print -quit)"
test -n "$PORTAUDIO" || { echo "PortAudio dylib .app içine alınmadı; RTA ses girişi çalışmayacak." >&2; exit 7; }
PORTAUDIO_ARCHS="$(lipo -archs "$PORTAUDIO")"
echo "$PORTAUDIO_ARCHS" | grep -q "$TARGET_ARCH" || {
  echo "PortAudio mimarisi hatalı. Beklenen=$TARGET_ARCH, bulunan=$PORTAUDIO_ARCHS" >&2
  exit 8
}

# Ad-hoc signing is for CI integrity checks only. Public distribution requires
# Developer ID Application + Installer certificates and Apple notarization.
codesign --force --deep --sign - "$APP"
codesign --verify --deep --strict "$APP"

echo "MACOS_APP_BUILD_OK version=$VERSION arch=$TARGET_ARCH"
