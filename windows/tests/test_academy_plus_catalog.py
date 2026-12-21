import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
WIN_UI = ROOT / "ui"
ANDROID_UI = REPO / "android" / "app" / "src" / "main" / "assets" / "ui"
WIN_PDF = ROOT / "egitim_paketleri"
ANDROID_PDF = REPO / "android" / "app" / "src" / "main" / "assets" / "egitim_paketleri"
WIN_TRACKS = ROOT / "egitim_paketleri" / "stagepulse_egitim_katalogu_v1.json"
ANDROID_TRACKS = REPO / "android" / "app" / "src" / "main" / "assets" / "egitim_paketleri" / "stagepulse_egitim_katalogu_v1.json"


def load_catalog():
    win_bytes = (WIN_UI / "academy_plus.json").read_bytes()
    android_bytes = (ANDROID_UI / "academy_plus.json").read_bytes()
    assert win_bytes == android_bytes
    return json.loads(win_bytes.decode("utf-8"))


def test_academy_plus_catalog_is_complete_and_platform_identical():
    catalog = load_catalog()
    modules = catalog["modules"]
    assert catalog["schema_version"] == "1.0.0"
    assert catalog["curriculum_version"] == "1.1.0"
    assert len(modules) == 46
    assert len({module["id"] for module in modules}) == 46
    assert len(catalog["reference_cards"]) == 30
    assert len({card["id"] for card in catalog["reference_cards"]}) == 30
    assert sum(len(module["tasks"]) for module in modules) == 138
    assert sum(len(module["questions"]) for module in modules) == 138

    required = {
        "title", "level", "order", "track_id", "objective", "flow", "points",
        "formula", "worked_example", "caution", "pdf_file", "video_id",
        "tasks", "questions"
    }
    for module in modules:
        assert required.issubset(module)
        assert len(module["flow"]) >= 3
        assert len(module["points"]) >= 3
        assert len(module["tasks"]) == 3
        assert len(module["questions"]) == 3
        assert module["formula"]["expression"].strip()
        assert len(module["worked_example"]["steps"]) >= 2
        for task in module["tasks"]:
            assert {"id", "title", "scenario", "deliverable", "rubric"}.issubset(task)
        for question in module["questions"]:
            assert len(question["options"]) >= 3
            assert 0 <= question["answer_index"] < len(question["options"])
            assert question["explanation"].strip()


def test_academy_modules_are_linked_to_all_nine_specialization_tracks():
    catalog = load_catalog()
    windows_bytes = WIN_TRACKS.read_bytes()
    android_bytes = ANDROID_TRACKS.read_bytes()
    assert windows_bytes == android_bytes
    tracks_catalog = json.loads(windows_bytes.decode("utf-8"))
    tracks = {track["id"]: track for track in tracks_catalog["tracks"]}
    assert len(tracks) == 9

    seen = set()
    for module in catalog["modules"]:
        track_id = module["track_id"]
        assert track_id in tracks
        track = tracks[track_id]
        assert module["id"] in track["academy_module_ids"]
        assert module["title"] in track["modules"]
        seen.add(module["id"])
    assert len(seen) == 46
    assert tracks_catalog["catalog_version"] == "1.1.0"


def test_academy_plus_links_existing_video_and_student_pdf_assets():
    catalog = load_catalog()
    video_catalog = json.loads((WIN_UI / "video_lessons.json").read_text("utf-8"))
    video_ids = {lesson["id"] for lesson in video_catalog["lessons"]}
    assert {m["video_id"] for m in catalog["modules"]}.issubset(video_ids)

    for module in catalog["modules"]:
        filename = module["pdf_file"]
        assert (WIN_PDF / filename).is_file(), filename
        assert (ANDROID_PDF / filename).is_file(), filename


def test_academy_plus_javascript_and_bootstrap_are_identical_on_windows_and_android():
    win_js = (WIN_UI / "academy_plus.js").read_bytes()
    android_js = (ANDROID_UI / "academy_plus.js").read_bytes()
    assert win_js == android_js
    assert b"function startQuiz" in win_js
    assert b"function printBook" in win_js
    assert b"apxPrintBook" in win_js
    assert b"data-apx-task" in win_js
    assert b"saveStudentProfile(false)" in win_js
    assert b"stagepulseSelectVideoLesson" in win_js

    win_html = (WIN_UI / "index.html").read_text("utf-8")
    android_html = (ANDROID_UI / "index.html").read_text("utf-8")
    assert '<script src="/ui/academy_plus.js" defer></script>' in win_html
    assert '<script src="/assets/ui/academy_plus.js"></script>' in android_html
