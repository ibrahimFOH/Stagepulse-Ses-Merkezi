from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
WIN_UI = ROOT / "ui"
ANDROID_UI = REPO / "android" / "app" / "src" / "main" / "assets" / "ui"
ANDROID_MAIN = REPO / "android" / "app" / "src" / "main" / "java" / "com" / "stagepulse" / "sesmerkezi" / "MainActivity.kt"
WINDOWS_API = ROOT / "Merkez.py"
EDGE = REPO / "supabase" / "functions" / "sesm-education-admin" / "index.ts"


def test_student_exam_ui_uses_server_actions_and_never_client_grades():
    win = (WIN_UI / "academy_plus.js").read_text("utf-8")
    android = (ANDROID_UI / "academy_plus.js").read_text("utf-8")
    assert win == android
    for action in ("published_exams", "exam_begin", "exam_submit"):
        assert "request('" + action + "'" in win
    assert "Yayımlanmış sınavlar" in win
    assert "Puanlama sunucuda yapıldı" in win
    assert "q.correct_answer" not in win
    assert "result.result" in win


def test_student_education_bridge_is_limited_to_student_actions():
    windows = WINDOWS_API.read_text("utf-8")
    android = ANDROID_MAIN.read_text("utf-8")
    for action in ("published_exams", "exam_begin", "exam_submit", "published_documents", "document_open"):
        assert action in windows
        assert action in android
    assert '"/functions/v1/sesm-education-admin"' in windows
    assert '"/functions/v1/sesm-education-admin"' in android
    assert 'if action not in allowed' in windows
    assert 'if (action !in allowed)' in android


def test_education_edge_function_implements_student_exam_and_pdf_endpoints():
    source = EDGE.read_text("utf-8")
    for action in ("published_exams", "exam_begin", "exam_submit", "published_documents", "document_open"):
        assert 'action==="' + action + '"' in source
    begin_match = re.search(r'if\s*\(\s*action\s*===\s*"exam_begin"\s*\)', source)
    end_match = re.search(r'if\s*\(\s*action\s*===\s*"exam_submit"\s*\)', source)
    assert begin_match and end_match
    begin_block = source[begin_match.start():end_match.start()]
    assert "correct_answer" not in begin_block
    assert 'createSignedUrl(doc.data.storage_path,600)' in source


def test_remote_student_pdf_uses_logged_signed_link_not_public_storage():
    windows = (WIN_UI / "app.js").read_text("utf-8")
    android = (ANDROID_UI / "app.js").read_text("utf-8")
    for source in (windows, android):
        assert "published_documents" in source
        assert "document_open" in source
        assert "item.remote" in source
    assert "open_remote_pdf" in android
    assert "file_name:doc.file_name" in windows
    assert "file_name:doc.file_name" in android
    assert "save_remote_education_pdf" in windows
    assert '"event_type": "download"' in (ROOT / "Merkez.py").read_text("utf-8")
    assert "isTrustedEducationPdfUrl" in (REPO / "android/app/src/main/java/com/stagepulse/sesmerkezi/SecurityContract.kt").read_text("utf-8")


def test_android_remote_pdf_url_is_restricted_to_the_private_education_bucket():
    source = ANDROID_MAIN.read_text("utf-8")
    contract = (REPO / "android/app/src/main/java/com/stagepulse/sesmerkezi/SecurityContract.kt").read_text("utf-8")
    tests = (REPO / "android/app/src/test/java/com/stagepulse/sesmerkezi/SecurityContractTest.kt").read_text("utf-8")
    assert "isTrustedEducationPdfUrl" in source
    assert "sesm-education-pdfs" in contract
    assert "remoteEducationPdfMustUseTrustedSignedStorageUrl" in tests


def test_git_lfs_manifest_and_streaming_resolvers_are_shared_across_platforms():
    win_catalog = (WIN_UI / "video_lessons.json").read_bytes()
    android_catalog = (ANDROID_UI / "video_lessons.json").read_bytes()
    assert win_catalog == android_catalog
    import json
    catalog = json.loads(win_catalog.decode("utf-8"))
    assert catalog["playback"] == "github-lfs-batch-range"
    assert len(catalog["lessons"]) == 20
    for lesson in catalog["lessons"]:
        assert len(lesson["lfs_oid"]) == 64
        assert lesson["lfs_size"] >= 16
        pointer = (REPO / lesson["storage_path"]).read_text("utf-8")
        assert f"oid sha256:{lesson['lfs_oid']}" in pointer
        assert f"size {lesson['lfs_size']}" in pointer

    windows = WINDOWS_API.read_text("utf-8")
    android = ANDROID_MAIN.read_text("utf-8")
    win_js = (WIN_UI / "app.js").read_text("utf-8")
    android_js = (ANDROID_UI / "app.js").read_text("utf-8")
    for source in (windows, android):
        assert "objects/batch" in source
        assert "application/vnd.git-lfs+json" in source
        assert "resolveVideoLfsUrl" in source or "resolve_video_lfs_url" in source
    for source in (win_js, android_js):
        assert "resolve_video_lfs_url" in source
        assert "async function stagepulseVideoUrl(lesson)" in source
        assert "STAGEPULSE_VIDEO_RAW_BASE+path" not in source



def test_admin_teacher_progress_catalog_matches_all_student_and_server_modules():
    student_app = (WIN_UI / "app.js").read_text("utf-8")
    desktop_admin = (REPO / "admin-app/desktop/assets/app.js").read_text("utf-8")
    android_admin = (REPO / "admin-app/android/app/src/main/assets/app.js").read_text("utf-8")
    desktop_html = (REPO / "admin-app/desktop/assets/index.html").read_text("utf-8")
    android_html = (REPO / "admin-app/android/app/src/main/assets/index.html").read_text("utf-8")
    edge_desktop = (REPO / "windows/supabase/functions/ses-merkezi-desktop/index.ts").read_text("utf-8")

    student_start = student_app.index("const progressModules = [")
    student_end = student_app.index("];", student_start) + 2
    expected = re.findall(r"\['([a-z0-9_]+)','([^']+)'\]", student_app[student_start:student_end])

    def admin_modules(source):
        start = source.index("const MODULES=")
        end = source.index("];", start) + 2
        return re.findall(r"\['([a-z0-9_]+)','([^']+)'\]", source[start:end])

    assert len(expected) == 58
    assert desktop_admin == android_admin
    assert desktop_html == android_html
    assert admin_modules(desktop_admin) == expected

    server_match = re.search(r"const MODULES = new Set\(\[(.*?)\]\);", edge_desktop, re.S)
    assert server_match, "Sunucu ilerleme modül izin listesi bulunamadı."
    server_ids = set(re.findall(r'"([a-z0-9_]+)"', server_match.group(1)))
    assert server_ids == {module_id for module_id, _ in expected}
    assert "Öğrenci ilerlemesi: 58 modül" in (REPO / "admin-app/README_TR.md").read_text("utf-8")
    assert "öğrencilerin uygulama içi PDF kitaplığında görünür" in desktop_html
