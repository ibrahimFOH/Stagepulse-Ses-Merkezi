from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]


def test_curriculum_quiz_uses_five_questions_and_fisher_yates_on_both_platforms():
    repo = ROOT.parent
    win = (ROOT / "ui/app.js").read_text("utf-8")
    android = (repo / "android/app/src/main/assets/ui/app.js").read_text("utf-8")
    for source in (win, android):
        assert "function fisherYates(items)" in source
        assert "fisherYates(pool).slice(0,5)" in source
        assert "Beş soruyu yanıtla." in source
        assert "pool.slice().sort(()=>Math.random()-.5)" not in source
