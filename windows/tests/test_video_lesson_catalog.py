from pathlib import Path
import json
import re

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
VIDEO_PATH = re.compile(r"videos/[A-Za-z0-9_.-]+\\.mp4\\Z")
OID_PATH = re.compile(r"[a-f0-9]{64}\\Z")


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
    assert catalog["bucket"] == "github-lfs"
    assert catalog["visibility"] == "public"
    assert catalog["platform_sync"] == "windows+android"
    assert catalog["upload_state"] == "complete"
    assert catalog["playback"] == "github-lfs-batch-range"

    lessons = catalog["lessons"]
    assert len(lessons) == 20
    assert len({lesson["id"] for lesson in lessons}) == 20
    assert len({lesson["order"] for lesson in lessons}) == 20
    for lesson in lessons:
        assert re.fullmatch(r"[a-z0-9_]+", lesson["id"])
        assert lesson["content_type"] == "video/mp4"
        assert VIDEO_PATH.fullmatch(lesson["storage_path"])
        assert lesson["file"] == lesson["storage_path"].rsplit("/", 1)[-1]
        assert lesson["status"] == "available"
        assert OID_PATH.fullmatch(lesson["lfs_oid"])
        assert isinstance(lesson["lfs_size"], int) and lesson["lfs_size"] >= 16
        pointer = (REPO / lesson["storage_path"]).read_text("utf-8")
        assert pointer == (
            "version https://git-lfs.github.com/spec/v1\\n"
            f"oid sha256:{lesson['lfs_oid']}\\n"
            f"size {lesson['lfs_size']}\\n"
        )


def test_video_catalog_contract_matches_the_player_on_both_platforms():
    win_js = (ROOT / "ui/app.js").read_text("utf-8")
    android_js = (REPO / "android/app/src/main/assets/ui/app.js").read_text("utf-8")
    win_html = (ROOT / "ui/index.html").read_text("utf-8")
    android_html = (REPO / "android/app/src/main/assets/ui/index.html").read_text("utf-8")

    for source in (win_js, android_js):
        assert "function stagepulseInitVideoAcademy" in source
        assert "stagepulseLoadVideoCatalog()" in source
        assert "async function stagepulseVideoUrl(lesson)" in source
        assert "resolve_video_lfs_url" in source
        assert "github-lfs-batch-range" in source
        assert "STAGEPULSE_VIDEO_RAW_BASE+path" not in source
        assert "Git LFS üzerinden video akışı bağlandı" in source

    for source in (win_html, android_html):
        assert 'data-page="videoacademy"' in source
        assert 'id="videoLessonList"' in source
        assert 'id="videoLessonPlayer"' in source
        assert 'id="videoLessonStatus"' in source
