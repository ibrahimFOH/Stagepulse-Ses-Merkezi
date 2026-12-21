import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
LEGACY_IDS = {
    "frequency", "ear", "calculators", "protocol", "acoustics", "rta",
    "mixer", "wav", "lufs", "cues", "checklists", "docs",
}


def test_every_academy_module_is_teacher_trackable_on_both_platforms():
    catalog = json.loads((ROOT / "ui/academy_plus.json").read_text("utf-8"))
    expected = {module["id"] for module in catalog["modules"]}
    assert len(expected) == 46

    windows = (ROOT / "ui/app.js").read_text("utf-8")
    android = (REPO / "android/app/src/main/assets/ui/app.js").read_text("utf-8")
    edge = (REPO / "windows/supabase/functions/ses-merkezi-desktop/index.ts").read_text("utf-8")
    migration = (REPO / "supabase/migrations/20261221180000_sesm_progress_academy_46_modules.sql").read_text("utf-8")

    for module_id in expected:
        assert "['" + module_id + "'" in windows
        assert "['" + module_id + "'" in android
        assert '"' + module_id + '"' in edge
        assert "'" + module_id + "'::text" in migration
    for module_id in LEGACY_IDS:
        assert "['" + module_id + "'" in windows
        assert "['" + module_id + "'" in android
        assert '"' + module_id + '"' in edge
        assert "'" + module_id + "'::text" in migration
