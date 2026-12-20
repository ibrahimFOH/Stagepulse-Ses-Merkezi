from pathlib import Path
import json

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent


def test_video_lesson_catalog_is_complete_and_mirrored():
    win_path = ROOT / "ui/video_lessons.json"
    android_path = REPO / "android/app/src/main/assets/ui/video_lessons.json"
    assert win_path.is_file()
    assert android_path.is_file()
    win_bytes = win_path.read_bytes()
    android_bytes = android_path.read_bytes()
    assert win_bytes == android_bytes

    catalog = json.loads(win_bytes.decode("utf-8"))
    assert catalog["version"] == "1.0.0"
    assert catalog["bucket"] == "sesm-course-videos"
    lessons = catalog["lessons"]
    assert len(lessons) == 20
    assert len({lesson["id"] for lesson in lessons}) == 20
    assert all(lesson["content_type"] == "video/mp4" for lesson in lessons)
    assert all(lesson["storage_path"].startswith("courses/") for lesson in lessons)
    assert all(lesson["status"] in {"pending_upload", "published"} for lesson in lessons)
    assert all(
        (lesson["public_url"] is None and lesson["status"] == "pending_upload")
        or (lesson["public_url"] and lesson["status"] == "published")
        for lesson in lessons
    )


def test_video_academy_is_connected_on_windows_and_android():
    win_js = (ROOT / "ui/app.js").read_text("utf-8")
    android_js = (REPO / "android/app/src/main/assets/ui/app.js").read_text("utf-8")
    win_html = (ROOT / "ui/index.html").read_text("utf-8")
    android_html = (REPO / "android/app/src/main/assets/ui/index.html").read_text("utf-8")
    for source in (win_js, android_js):
        assert "function stagepulseInitVideoAcademy" in source
        assert "stagepulseLoadVideoCatalog()" in source
        assert "stagepulseSelectVideoLesson" in source
    for source in (win_html, android_html):
        assert 'data-page="videoacademy"' in source
        assert 'id="videoLessonList"' in source
        assert 'id="videoLessonPlayer"' in source
        assert 'id="videoLessonStatus"' in source
