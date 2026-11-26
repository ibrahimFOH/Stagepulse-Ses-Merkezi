from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
PANEL = ROOT / "ses-merkezi-lisans"


def test_mobile_web_panel_has_secure_login_and_core_actions():
    html = (PANEL / "index.html").read_text("utf-8")
    js = (PANEL / "admin.js").read_text("utf-8")
    css = (PANEL / "admin.css").read_text("utf-8")
    assert '<html lang="tr">' in html
    assert 'meta name="robots" content="noindex,nofollow,noarchive"' in html
    assert 'id="loginForm"' in html and 'id="licenseForm"' in html
    assert 'id="licenseList"' in html and 'id="auditList"' in html
    assert 'stagepulse_sesm_admin_token' in js
    assert 'loginWithCustomCredentials' in js
    assert 'ADMIN_LOGIN_URL' in js and '/functions/v1/admin-login' in js
    assert 'window.supabase' not in js and 'getClient()' not in js
    assert 'cdn.jsdelivr.net/npm/@supabase/supabase-js' not in html
    assert 'data.session?.access_token' in js and 'data.session?.refresh_token' in js
    assert 'stagepulse_sesm_admin_refresh' in js and 'refreshAdminSession' in js
    assert 'itasctyjzyewcykozuex.supabase.co' in js and 'mtjcqqrogjqaxkagwkti' not in js
    assert 'signInWithPassword' not in js
    assert "context" in js and ("context.role !== 'owner'" in js or "c.role!=='owner'" in js)
    for action in ('license_list', 'license_create', 'license_payment_update', 'license_revoke', 'license_activations', 'activation_revoke', 'license_extend', 'audit_list'):
        assert f"invoke('{action}'" in js or f"invoke(\"{action}\"" in js
    assert 'SUPABASE_SERVICE_ROLE_KEY' not in js
    assert 'service_role' not in html.lower()
    assert '@media(max-width:640px)' in css
    assert 'navigator.clipboard.writeText' in js
    assert 'Tahsilatı gerçekten aldığını onaylıyor musun?' in js
    assert 'sb_secret_' not in js and 'service_role' not in js.lower()
    assert ('escapeHtml' in js or 'const esc =' in js)


def test_new_admin_actions_are_owner_guarded_and_license_scoped():
    edge = (ROOT / "supabase" / "functions" / "ses-merkezi-desktop" / "index.ts").read_text("utf-8")
    for action in ('license_activations', 'activation_revoke', 'license_extend', 'audit_list'):
        action_block = edge.split(f'if (action === "{action}") {{', 1)[1].split('\n    if (action === ', 1)[0]
        assert 'await requireOwner(user.id);' in action_block
    assert '.eq("created_by", user.id)' in edge
    assert 'device_hint:' in edge
    assert 'license_extended' in edge
    assert 'activation_revoked' in edge


def test_session_device_identity_migration_adds_column_before_index():
    migration = (ROOT.parent / "supabase/migrations/20261122160702_sesm_session_device_identity_audit.sql").read_text("utf-8")
    table = (ROOT.parent / "supabase/migrations/20261112194947_sesm_admin_center_session_events.sql").read_text("utf-8")
    assert "create table if not exists public.sesm_session_events" in table
    add_column = migration.index("add column if not exists device_hash text")
    create_index = migration.index("sesm_session_events_device_lookup_idx")
    column_comment = migration.index("comment on column public.sesm_session_events.device_hash")
    assert add_column < create_index < column_comment
