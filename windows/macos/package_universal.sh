#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/../.." && pwd)"
VERSION="${1:-}"
if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Kullanım: package_universal.sh MAJOR.MINOR.PATCH" >&2
  exit 2
fi

BUILD_ROOT="$ROOT/build/macos-universal"
PKG_ROOT="$BUILD_ROOT/pkgroot"
SCRIPTS="$ROOT/macos/scripts"
INTEL_ZIP="$ROOT/build/x86_64/Stagepulse-Ses-Merkezi-macOS-x86_64.zip"
ARM_ZIP="$ROOT/build/arm64/Stagepulse-Ses-Merkezi-macOS-arm64.zip"
OUTPUT="$ROOT/dist/Stagepulse-Ses-Merkezi-macOS-$VERSION.pkg"

test -f "$INTEL_ZIP" || { echo "Intel app artifact eksik: $INTEL_ZIP" >&2; exit 3; }
test -f "$ARM_ZIP" || { echo "Apple Silicon app artifact eksik: $ARM_ZIP" >&2; exit 3; }

rm -rf "$BUILD_ROOT"
mkdir -p "$PKG_ROOT/Library/Application Support/StagepulseInstaller/MacPayload/x86_64"
mkdir -p "$PKG_ROOT/Library/Application Support/StagepulseInstaller/MacPayload/arm64"
mkdir -p "$ROOT/dist" "$ROOT/build/x86_64/extracted" "$ROOT/build/arm64/extracted"

ditto -x -k "$INTEL_ZIP" "$ROOT/build/x86_64/extracted"
ditto -x -k "$ARM_ZIP" "$ROOT/build/arm64/extracted"

INTEL_APP="$ROOT/build/x86_64/extracted/Stagepulse Ses Merkezi.app"
ARM_APP="$ROOT/build/arm64/extracted/Stagepulse Ses Merkezi.app"
test -d "$INTEL_APP" || { echo "Intel .app arşivden çıkarılamadı." >&2; exit 4; }
test -d "$ARM_APP" || { echo "Apple Silicon .app arşivden çıkarılamadı." >&2; exit 4; }

ditto "$INTEL_APP" "$PKG_ROOT/Library/Application Support/StagepulseInstaller/MacPayload/x86_64/Stagepulse Ses Merkezi.app"
ditto "$ARM_APP" "$PKG_ROOT/Library/Application Support/StagepulseInstaller/MacPayload/arm64/Stagepulse Ses Merkezi.app"
chmod 755 "$SCRIPTS/postinstall"

pkgbuild \
  --root "$PKG_ROOT" \
  --scripts "$SCRIPTS" \
  --identifier "com.stagepulse.sesmerkezi.pkg" \
  --version "$VERSION" \
  --install-location "/" \
  "$OUTPUT"

xar -tf "$OUTPUT" | grep -q 'Payload' || { echo "PKG Payload bölümü bulunamadı." >&2; exit 5; }
pkgutil --payload-files "$OUTPUT" | grep -q 'MacPayload/x86_64/Stagepulse Ses Merkezi.app' || {
  echo "PKG Intel uygulamasını içermiyor." >&2; exit 5;
}
pkgutil --payload-files "$OUTPUT" | grep -q 'MacPayload/arm64/Stagepulse Ses Merkezi.app' || {
  echo "PKG Apple Silicon uygulamasını içermiyor." >&2; exit 5;
}

shasum -a 256 "$OUTPUT" | tee "$OUTPUT.sha256"
echo "MACOS_UNIVERSAL_PKG_OK version=$VERSION path=$OUTPUT"
