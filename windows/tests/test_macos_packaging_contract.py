from pathlib import Path
import sys

import pytest

ROOT = Path(__file__).resolve().parents[1]


@pytest.mark.skipif(sys.platform != "darwin", reason="macOS runtime integration test")
def test_macos_platform_uses_cocoa_runtime_and_user_application_support():
    import Merkez

    assert Merkez.APP_PLATFORM == "macos"
    assert Merkez.APP_RUNTIME == "WKWebView"
    assert Merkez.UPDATE_MANIFEST_URL.endswith("platform=macos&channel=stable")
    assert Merkez.DATA_ROOT == Path.home() / "Library" / "Application Support" / "Stagepulse" / "SesMerkezi"
    source = (ROOT / "Merkez.py").read_text(encoding="utf-8")
    assert 'webview.start(gui="cocoa"' in source


@pytest.mark.skipif(sys.platform != "darwin", reason="macOS Keychain integration test")
def test_macos_secure_store_uses_keychain_not_a_plaintext_dev_key(tmp_path, monkeypatch):
    import core.secure_store as store

    records = {}

    class FakeKeyring:
        @staticmethod
        def get_password(service, account):
            return records.get((service, account))

        @staticmethod
        def set_password(service, account, value):
            records[(service, account)] = value

    monkeypatch.setitem(sys.modules, "keyring", FakeKeyring)
    path = tmp_path / "profile.dat"
    encrypted = store.encrypt_bytes(b'{"ok":true}', path)
    assert encrypted.startswith(store.MAGIC_DEV)
    assert store.decrypt_bytes(encrypted, path) == b'{"ok":true}'
    assert records
    assert not path.with_suffix(path.suffix + ".devkey").exists()


def test_macos_build_defines_intel_and_apple_silicon_targets():
    builder = (ROOT / "macos" / "build_app.sh").read_text(encoding="utf-8")
    packager = (ROOT / "macos" / "package_universal.sh").read_text(encoding="utf-8")
    postinstall = (ROOT / "macos" / "scripts" / "postinstall").read_text(encoding="utf-8")
    assert 'ROOT="$(cd "$(dirname "$0")/.." && pwd)"' in packager
    assert '$ROOT/build/x86_64/Stagepulse-Ses-Merkezi-macOS-x86_64.zip' in packager
    assert '$ROOT/macos/scripts' in packager
    requirements = (ROOT / "requirements-macos.txt").read_text(encoding="utf-8")

    assert "--collect-data certifi" in builder
    assert any(line.strip().startswith("certifi>=") for line in requirements.splitlines())

    assert 'x86_64|arm64' in builder
    assert '--target-arch "$TARGET_ARCH"' in builder
    assert "--collect-all _sounddevice_data" in builder
    assert "libportaudio.dylib" in builder
    assert "lipo -archs" in builder
    assert "MacPayload/x86_64" in packager
    assert "MacPayload/arm64" in packager
    assert "hw.optional.arm64" in postinstall
    assert 'TARGET_VOLUME="${3:-/}"' in postinstall
    assert 'info["LSMinimumSystemVersion"] = "15.0"' in builder
    assert "Stagepulse Ses Merkezi.app" in postinstall
    assert "keyring" in requirements
    assert not any(line.strip().startswith(("pythonnet", "clr_loader")) for line in requirements.splitlines())


def test_apple_iconset_uses_canonical_base_and_retina_files():
    builder = (ROOT / "macos" / "build_app.sh").read_text(encoding="utf-8")
    for name in (
        "icon_16x16.png", "icon_16x16@2x.png",
        "icon_32x32.png", "icon_32x32@2x.png",
        "icon_128x128.png", "icon_128x128@2x.png",
        "icon_256x256.png", "icon_256x256@2x.png",
        "icon_512x512.png", "icon_512x512@2x.png",
    ):
        assert name in builder


def test_macos_license_trial_offline_lease_and_update_contract_is_wired():
    desktop_edge = (ROOT / "supabase" / "functions" / "ses-merkezi-desktop" / "index.ts").read_text(encoding="utf-8")
    license_core = (ROOT / "supabase" / "functions" / "license-core" / "index.ts").read_text(encoding="utf-8")
    updates = (ROOT / "supabase" / "functions" / "ses-merkezi-updates" / "index.ts").read_text(encoding="utf-8")
    migration = (ROOT.parent / "supabase" / "migrations" / "20261225121500_sesm_macos_platform_support.sql").read_text(encoding="utf-8")
    supabase_config = (ROOT / "supabase" / "config.toml").read_text(encoding="utf-8")

    assert 'project_id = "itasctyjzyewcykozuex"' in supabase_config
    assert "[functions.ses-merkezi-updates]" in supabase_config
    assert "verify_jwt = false" in supabase_config
    assert '["windows", "macos"].includes(expectedPlatform)' in desktop_edge
    assert '["windows", "macos", "android", "web", "unknown"]' in desktop_edge
    assert '["windows", "macos", "android"].includes(String(body.platform))' in desktop_edge
    assert "platform: expectedPlatform" in desktop_edge

    education_edge = (ROOT.parent / "supabase" / "functions" / "sesm-education-admin" / "index.ts").read_text(encoding="utf-8")
    app_source = (ROOT / "Merkez.py").read_text(encoding="utf-8")
    ui_source = (ROOT / "ui" / "app.js").read_text(encoding="utf-8")
    assert '["windows","macos","android","web"]' in education_edge
    assert '"platform": APP_PLATFORM' in app_source
    assert "platform:window.StagepulseEducationApi.platform||'windows'" in ui_source
    assert "macOS masaüstü" in ui_source

    assert 'app.app_id === "ses-merkezi" && platform === "macos"' in license_core
    assert 'type Platform = "windows" | "macos" | "android"' in updates
    assert 'const macosName = `Stagepulse-Ses-Merkezi-macOS-${parsed.version}.pkg`' in updates
    assert "Bu sürüm için henüz doğrulanmış bir macOS kurulum paketi yayımlanmadı." in updates

    assert "check (platform in ('web','windows','macos','android','legacy'))" in migration
    assert "check (platform in ('windows','macos','android','unknown'))" in migration
    assert "p_device_hash !~ '^[0-9a-f]{64}$'" in migration
    assert "sesm_document_events_platform_check" in migration
    assert "(p_app_id='ses-merkezi' and app.platform='windows' and p_platform='macos')" in migration
    assert "active_here" in migration
    application_review_migration = (ROOT.parent / "supabase" / "migrations" / "20261126190500_sesm_owner_application_actor_binding.sql").read_text(encoding="utf-8")
    assert "STUDENT_PHONE_VERIFICATION_NOTE_REQUIRED" in application_review_migration
    assert "Telefon doğrulaması:" in application_review_migration
    assert "p_application_status in ('pending','rejected') and v_student.license_id is not null" in application_review_migration
    assert "update public.license_core_devices set is_active=false" not in application_review_migration

    bundled_owner_policy = (ROOT / "supabase" / "functions" / "_shared" / "owner_policy.ts").read_text(encoding="utf-8")
    canonical_owner_policy = (ROOT.parent / "shared" / "contracts" / "owner_policy.ts").read_text(encoding="utf-8")
    assert bundled_owner_policy == canonical_owner_policy
    for function_name in ("ses-merkezi-desktop", "license-core"):
        edge_source = (ROOT / "supabase" / "functions" / function_name / "index.ts").read_text(encoding="utf-8")
        assert '../_shared/owner_policy.ts' in edge_source

    root_config = (ROOT.parent / "supabase" / "config.toml").read_text(encoding="utf-8")
    assert 'project_id = "itasctyjzyewcykozuex"' in root_config
    assert "[functions.sesm-education-admin]" in root_config
    education_owner_policy = (ROOT.parent / "supabase" / "functions" / "_shared" / "owner_policy.ts").read_text(encoding="utf-8")
    assert education_owner_policy == canonical_owner_policy
    education_edge = (ROOT.parent / "supabase" / "functions" / "sesm-education-admin" / "index.ts").read_text(encoding="utf-8")
    assert 'from "../_shared/owner_policy.ts"' in education_edge
    assert "verify_jwt = false" in root_config

    security_migration = (ROOT.parent / "supabase" / "migrations" / "20261126190000_sesm_security_activation_payment_hardening.sql").read_text(encoding="utf-8")
    assert "drop trigger if exists sesm_sync_email_verification on auth.users" in security_migration
    assert "drop trigger if exists sesm_auth_student_email_verification_after_update on auth.users" in security_migration


def test_universal_dmg_wraps_verified_pkg_and_emits_checksum():
    packager = (ROOT / "macos" / "package_universal.sh").read_text(encoding="utf-8")

    assert 'DMG_OUTPUT="$ROOT/dist/Stagepulse-Ses-Merkezi-macOS-$VERSION.dmg"' in packager
    assert "hdiutil create" in packager
    assert "hdiutil verify" in packager
    assert "hdiutil attach" in packager
    assert "hdiutil detach" in packager
    assert 'shasum -a 256 "$(basename "$DMG_OUTPUT")"' in packager
    assert 'shasum -a 256 "$(basename "$PKG_OUTPUT")"' in packager
    assert 'cd "$ROOT/dist"' in packager
    assert 'Stagepulse-Ses-Merkezi-macOS-$VERSION.pkg' in packager
    assert 'README - Kurulum.txt' in packager


def test_macos_local_csp_allows_pywebview_api_dynamic_function_binding():
    from pathlib import Path
    import webview

    source = (ROOT / "Merkez.py").read_text(encoding="utf-8")
    api_js = Path(webview.__file__).resolve().parent / "js" / "api.js"
    api_source = api_js.read_text(encoding="utf-8")

    # pywebview 5.4 builds window.pywebview.api methods with Function().
    assert "new Function(" in api_source
    assert "script-src 'self' 'unsafe-eval';" in source
    # Keep local script sources restricted; do not enable inline scripts.
    assert "script-src 'self' 'unsafe-inline'" not in source


def test_auth_ui_waits_for_native_webview_bridge_and_uses_4_2_1_contract():
    app_source = (ROOT / "Merkez.py").read_text(encoding="utf-8")
    ui_source = (ROOT / "ui" / "app.js").read_text(encoding="utf-8")

    assert 'APP_VERSION = "4.2.1"' in app_source
    assert "version:'4.2.1'" in ui_source
    assert "def bridge_status(self)" in app_source
    assert "waitForNativeApiMethod(method, timeoutMs=15000)" in ui_source
    assert "waitForNativeApiMethod('auth_login')" in ui_source
    assert "waitForNativeApiMethod('auth_signup')" in ui_source
    assert "await api().auth_login(" not in ui_source
    assert "await api().auth_signup(" not in ui_source

def test_macos_installer_supports_logged_in_place_upgrade_with_rollback():
    preinstall = (ROOT / "macos" / "scripts" / "preinstall").read_text(encoding="utf-8")
    postinstall = (ROOT / "macos" / "scripts" / "postinstall").read_text(encoding="utf-8")
    packager = (ROOT / "macos" / "package_universal.sh").read_text(encoding="utf-8")

    assert "stagepulse-ses-merkezi-installer.log" in preinstall
    assert "com.stagepulse.sesmerkezi" in preinstall
    assert "launchctl asuser" in preinstall
    assert "pgrep" in preinstall
    assert "stagepulse-ses-merkezi-installer.log" in postinstall
    assert "APP_STAGED=" in postinstall
    assert "APP_BACKUP=" in postinstall
    assert "Previous application restored." in postinstall
    assert 'chmod 755 "$SCRIPTS/preinstall" "$SCRIPTS/postinstall"' in packager



def test_macos_audio_ui_uses_platform_neutral_native_audio_contract():
    ui_source = (ROOT / "ui" / "app.js").read_text(encoding="utf-8")
    html_source = (ROOT / "ui" / "index.html").read_text(encoding="utf-8")
    capture_source = (ROOT / "core" / "rta_capture.py").read_text(encoding="utf-8")

    assert "Yalnızca Windows masaüstü EXE" not in ui_source
    assert "Windows masaüstü sürümünde kullanılabilir" not in ui_source
    assert "Windows giriş aygıtı bulunamadı" not in ui_source
    assert "Windows mikrofon izinlerini" not in ui_source
    assert "Windows Mikrofon iznini" not in capture_source
    assert "Sistem Ayarları → Gizlilik ve Güvenlik → Mikrofon" in ui_source
    assert "Windows ve macOS masaüstü sürümünde yerel çalışır" in html_source
    assert "Windows + macOS + Android" in html_source


def test_macos_native_bridge_wait_recovers_early_ready_event_and_reports_root_cause():
    ui_source = (ROOT / "ui" / "app.js").read_text(encoding="utf-8")

    assert "if(api()){apiReady=true;queueMicrotask(initializeNativeData);}" in ui_source
    assert "nativeBridgeFailure(method)" in ui_source
    assert "Yerel API nesnesi var ancak" in ui_source
    assert "window.pywebview.api nesnesi oluşturulmadı." in ui_source
    assert "waitForNativeApiMethod('start_tf')" in ui_source
    assert "waitForNativeApiMethod('list_rta_devices')" in ui_source
    assert "waitForNativeApiMethod('calibrate_rta_spl')" in ui_source
    assert "waitForNativeApiMethod('select_ebu_test_folder')" in ui_source
    assert "waitForNativeApiMethod('run_ebu_loudness_validation')" in ui_source
    assert "waitForNativeApiMethod('run_spl_filter_self_test')" in ui_source


def test_macos_startup_errors_use_native_appkit_dialog():
    source = (ROOT / "Merkez.py").read_text(encoding="utf-8")

    assert "from AppKit import NSAlert, NSAlertStyleCritical, NSApplication" in source
    assert "NSApplication.sharedApplication()" in source
    assert "alert.setInformativeText_(str(message))" in source
    assert 'alert.addButtonWithTitle_("Tamam")' in source
    assert "alert.runModal()" in source
    assert "OS-specific encrypted secure store (DPAPI/Keychain)" in source
    assert "Restore an OS-protected session" in source
