#!/bin/bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
VERSION="${1:-}"
if [[ ! "$VERSION" =~ ^[0-9]+\.[0-9]+\.[0-9]+$ ]]; then
  echo "Kullanım: package_universal.sh MAJOR.MINOR.PATCH" >&2
  exit 2
fi

BUILD_ROOT="$ROOT/build/macos-universal"
PKG_ROOT="$BUILD_ROOT/pkgroot"
DMG_ROOT="$BUILD_ROOT/dmgroot"
MOUNT_POINT="$BUILD_ROOT/dmg-mounted"
SCRIPTS="$ROOT/macos/scripts"
INTEL_ZIP="$ROOT/build/x86_64/Stagepulse-Ses-Merkezi-macOS-x86_64.zip"
ARM_ZIP="$ROOT/build/arm64/Stagepulse-Ses-Merkezi-macOS-arm64.zip"
PKG_OUTPUT="$ROOT/dist/Stagepulse-Ses-Merkezi-macOS-$VERSION.pkg"
DMG_OUTPUT="$ROOT/dist/Stagepulse-Ses-Merkezi-macOS-$VERSION.dmg"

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
chmod 755 "$SCRIPTS/preinstall" "$SCRIPTS/postinstall"

pkgbuild \
  --root "$PKG_ROOT" \
  --scripts "$SCRIPTS" \
  --identifier "com.stagepulse.sesmerkezi.pkg" \
  --version "$VERSION" \
  --install-location "/" \
  "$PKG_OUTPUT"

xar -tf "$PKG_OUTPUT" | grep -q 'Payload' || { echo "PKG Payload bölümü bulunamadı." >&2; exit 5; }
pkgutil --payload-files "$PKG_OUTPUT" | grep -q 'MacPayload/x86_64/Stagepulse Ses Merkezi.app' || {
  echo "PKG Intel uygulamasını içermiyor." >&2; exit 5;
}
pkgutil --payload-files "$PKG_OUTPUT" | grep -q 'MacPayload/arm64/Stagepulse Ses Merkezi.app' || {
  echo "PKG Apple Silicon uygulamasını içermiyor." >&2; exit 5;
}
(cd "$ROOT/dist" && shasum -a 256 "$(basename "$PKG_OUTPUT")" > "$(basename "$PKG_OUTPUT").sha256")

# The DMG intentionally contains the universal PKG installer, not a misleading
# "fat" .app. The PKG selects the matching native app bundle during installation.
rm -rf "$DMG_ROOT" "$MOUNT_POINT"
mkdir -p "$DMG_ROOT" "$MOUNT_POINT"
ditto "$PKG_OUTPUT" "$DMG_ROOT/$(basename "$PKG_OUTPUT")"
cat > "$DMG_ROOT/README - Kurulum.txt" <<EOF
STAGEPULSE SES MERKEZI $VERSION - macOS KURULUMU

1. Stagepulse-Ses-Merkezi-macOS-$VERSION.pkg dosyasina cift tiklayin.
2. Kurulum sihirbazindaki adimlari izleyin.
3. Kurulum tamamlandiginda uygulamayi Applications klasorunden acin.

Bu tek PKG, Intel (x86_64) ve Apple Silicon (arm64) Mac'ler icin
iki yerel uygulama derlemesini icerir ve uygun olanini otomatik kurar.
Asgari sistem gereksinimi macOS 15.0'dir.

GUVENLIK / IMZALAMA
Bu surumde PKG Developer ID ile imzalanmamis ve Apple tarafindan
notarize edilmemistir. macOS Gatekeeper uyarisi gosterebilir.
Bu paket, imzali/notarize edilmis dagitim olarak tanitilmamaktadir.
EOF

hdiutil create \
  -volname "Stagepulse Ses Merkezi $VERSION" \
  -srcfolder "$DMG_ROOT" \
  -ov \
  -format UDZO \
  "$DMG_OUTPUT"

hdiutil verify "$DMG_OUTPUT"

hdiutil attach \
  -readonly \
  -nobrowse \
  -noautoopen \
  -mountpoint "$MOUNT_POINT" \
  "$DMG_OUTPUT" >/dev/null
trap 'hdiutil detach "$MOUNT_POINT" -quiet >/dev/null 2>&1 || true' EXIT

test -s "$MOUNT_POINT/Stagepulse-Ses-Merkezi-macOS-$VERSION.pkg" || {
  echo "DMG içinde sürümlü PKG kurulum dosyası bulunamadı." >&2
  exit 6
}
test -s "$MOUNT_POINT/README - Kurulum.txt" || {
  echo "DMG kurulum açıklaması bulunamadı." >&2
  exit 6
}

hdiutil detach "$MOUNT_POINT" -quiet
trap - EXIT

(cd "$ROOT/dist" && shasum -a 256 "$(basename "$DMG_OUTPUT")" > "$(basename "$DMG_OUTPUT").sha256")
test -s "$DMG_OUTPUT"
test "$(wc -c < "$DMG_OUTPUT")" -gt 1000000

echo "MACOS_UNIVERSAL_PKG_OK version=$VERSION path=$PKG_OUTPUT"
echo "MACOS_UNIVERSAL_DMG_OK version=$VERSION path=$DMG_OUTPUT"
