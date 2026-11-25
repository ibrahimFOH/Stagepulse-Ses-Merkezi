import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]

def test_education_catalog_has_all_requested_branches_and_master_gate():
    catalog = json.loads((ROOT / "egitim_paketleri/stagepulse_egitim_katalogu_v1.json").read_text("utf-8"))
    ids = {x["id"] for x in catalog["tracks"]}
    assert {"live_sound", "rf_wireless", "pa_system", "studio_post", "mix_mastering", "spl_acoustics", "digital_console", "speech_broadcast", "maintenance"} <= ids
    assert [x["id"] for x in catalog["levels"]] == ["L0", "L1", "L2", "L3", "L4", "L5"]
    assert all(x["practicals"] and x["master_gate"] for x in catalog["tracks"])
    assert catalog["evaluation_policy"]["student_can_mark_mastery"] is False
    assert len(catalog["packages"]) >= 8

def test_curriculum_ui_has_practice_test_and_single_license_scope():
    html = (ROOT / "ui/index.html").read_text("utf-8")
    js = (ROOT / "ui/app.js").read_text("utf-8")
    core = (ROOT / "Merkez.py").read_text("utf-8")
    edge = (ROOT / "supabase/functions/ses-merkezi-desktop/index.ts").read_text("utf-8")
    migration = (ROOT / "supabase/migrations/20261031184952_ses_merkezi_education_bundles.sql").read_text("utf-8")
    sales_migration = (ROOT / "supabase/migrations/20261107143016_sesm_full_package_store_and_purchase_requests.sql").read_text("utf-8")
    assert 'data-page="curriculum"' in html and 'id="curriculumQuizButton"' in html
    assert 'function renderCurriculumQuiz()' in js and 'id="licenseBundle"' not in html
    assert 'sesm_review_full_package_purchase' in edge
    assert 'bundle_code' in core
    assert "'full_master'" in sales_migration
    assert 'bundle_code: valid ? (lic!.bundle_code ?? \"start\") : null' in edge
    assert 'bundle_code text not null' in migration


def test_mix_mastering_branch_has_complete_turkish_training_content():
    catalog = json.loads((ROOT / "egitim_paketleri/stagepulse_egitim_katalogu_v1.json").read_text("utf-8"))
    track = next(x for x in catalog["tracks"] if x["id"] == "mix_mastering")
    assert len(track["workflow"]) == 12
    assert len(track["cards"]) == 72
    assert len(track["problems"]) == 40
    assert all(x["title"] and x["principle"] and x["practice"] and x["verification"] for x in track["cards"])
    assert all(x["symptom"] and x["possible_causes"] and x["diagnosis"] and x["first_action"] for x in track["problems"])
    for path in (ROOT / "ui/index.html", ROOT / "ui/app.js"):
        assert "mix_mastering" in path.read_text("utf-8")


def test_mix_mastering_is_fully_wired_on_windows_and_android():
    repo = ROOT.parent
    android = repo / "android/app/src/main/assets"
    windows_html = (ROOT / "ui/index.html").read_text("utf-8")
    android_html = (android / "ui/index.html").read_text("utf-8")
    windows_js = (ROOT / "ui/app.js").read_text("utf-8")
    android_js = (android / "ui/app.js").read_text("utf-8")
    windows_core = (ROOT / "Merkez.py").read_text("utf-8")
    windows_doc = ROOT / "docs/MIKS_MASTERING_KAYNAK_REHBERI_TR.md"
    android_doc = android / "docs/MIKS_MASTERING_KAYNAK_REHBERI_TR.md"
    android_docs_list = json.loads((android / "ui/docs-list.json").read_text("utf-8"))
    windows_catalog = ROOT / "egitim_paketleri/stagepulse_egitim_katalogu_v1.json"
    android_catalog = android / "egitim_paketleri/stagepulse_egitim_katalogu_v1.json"

    assert "MIKS_MASTERING_KAYNAK_REHBERI_TR.md" in windows_core
    assert windows_doc.is_file() and android_doc.is_file()
    assert any(item["file"] == "MIKS_MASTERING_KAYNAK_REHBERI_TR.md" for item in android_docs_list)
    assert windows_doc.read_bytes() == android_doc.read_bytes()
    assert windows_catalog.read_bytes() == android_catalog.read_bytes()
    for html in (windows_html, android_html):
        assert 'data-select-track="mix_mastering"' in html
        assert 'value="mix_mastering"' in html
    for js in (windows_js, android_js):
        assert "data-select-track" in js
        assert "curriculumQuizBank.mix_mastering" in js
        assert "chooseBrowserLufs(target,tp);return;" in js
    assert "normalize_lufs_dialog(target,tp)" in windows_js
    assert "normalize_lufs_dialog(target,tp)" not in android_js
    marker = "function initLufs"
    win_engine = windows_js[windows_js.index("async function normalizeLoudnessBrowser"):windows_js.index(marker)]
    android_engine = android_js[android_js.index("async function normalizeLoudnessBrowser"):android_js.index(marker)]
    assert win_engine == android_engine


def test_catalogue_is_current_and_identical_across_platforms():
    repo = ROOT.parent
    android_catalog = repo / "android/app/src/main/assets/egitim_paketleri/stagepulse_egitim_katalogu_v1.json"
    windows_catalog = ROOT / "egitim_paketleri/stagepulse_egitim_katalogu_v1.json"
    win_data = json.loads(windows_catalog.read_text("utf-8"))
    android_data = json.loads(android_catalog.read_text("utf-8"))
    assert windows_catalog.read_bytes() == android_catalog.read_bytes()
    assert win_data["catalog_version"] == "4.0.0"
    assert win_data["active_commercial_model"] == "FULL_PACKAGE_ONLY"
    assert "yalnızca FULL PAKET" in win_data["pricing_status"]
    assert len(win_data["tracks"]) == 9
    assert {x["id"] for x in win_data["tracks"]} >= {
        "live_sound", "rf_wireless", "pa_system", "studio_post",
        "spl_acoustics", "digital_console", "speech_broadcast",
        "maintenance", "mix_mastering"
    }


def test_windows_android_have_same_29_primary_screens_including_admin_center():
    repo = ROOT.parent
    win_html = (ROOT / "ui/index.html").read_text("utf-8")
    android_html = (repo / "android/app/src/main/assets/ui/index.html").read_text("utf-8")
    import re
    win_pages = set(re.findall(r"""data-page=["']([^"']+)["']""", win_html))
    android_pages = set(re.findall(r"""data-page=["']([^"']+)["']""", android_html))
    assert len(win_pages) == 29
    assert "admin" in win_pages
    assert win_pages == android_pages


def test_instructor_assessment_standard_is_documented():
    guide = (ROOT / "docs/EGITIM_DALLARI_USTA_YOLU_VE_FIYATLANDIRMA_TR.md").read_text("utf-8")
    assert "Standart 100 puanlık uygulama rubriği" in guide
    assert "Kanıt dosyası standardı" in guide
    assert "Öğretmen ve öğrenci yetki sınırı" in guide
    assert "kritik güvenlik hatası" in guide.casefold()


def test_android_gradle_wrapper_matches_quality_ci():
    repo = ROOT.parent
    wrapper = (repo / "android/gradle/wrapper/gradle-wrapper.properties").read_text("utf-8")
    workflow = (repo / ".github/workflows/android-quality.yml").read_text("utf-8")
    assert "gradle-8.13-bin.zip" in wrapper
    assert 'gradle-version: "8.13"' in workflow


def test_curriculum_catalog_fetch_paths_resolve_on_both_platforms():
    repo = ROOT.parent
    windows_js = (ROOT / "ui/app.js").read_text("utf-8")
    android_js = (repo / "android/app/src/main/assets/ui/app.js").read_text("utf-8")
    windows_catalog = ROOT / "egitim_paketleri/stagepulse_egitim_katalogu_v1.json"
    android_catalog = repo / "android/app/src/main/assets/egitim_paketleri/stagepulse_egitim_katalogu_v1.json"
    assert "fetch('/egitim_paketleri/stagepulse_egitim_katalogu_v1.json')" in windows_js
    assert "fetch('../egitim_paketleri/stagepulse_egitim_katalogu_v1.json')" in android_js
    assert windows_catalog.is_file() and android_catalog.is_file()


def test_bilingual_terminology_is_global_and_shared_by_windows_android():
    repo = ROOT.parent
    win_html = (ROOT / "ui/index.html").read_text("utf-8")
    android_html = (repo / "android/app/src/main/assets/ui/index.html").read_text("utf-8")
    win_script = (ROOT / "ui/bilingual_terms.js").read_text("utf-8")
    android_script = (repo / "android/app/src/main/assets/ui/bilingual_terms.js").read_text("utf-8")
    glossary = (ROOT / "scripts/append_bilingual_glossary.py").read_text("utf-8")
    assert 'src="/ui/bilingual_terms.js"' in win_html
    assert 'src="/assets/ui/bilingual_terms.js"' in android_html
    assert win_script == android_script
    for term in ["Threshold", "Ratio", "Knee", "Attack", "Release", "Makeup Gain",
                 "Noise Gate", "Signal Flow", "Gain Staging", "Sound Pressure Level",
                 "Frequency Response", "Sample Rate", "Line Array", "Subwoofer",
                 "Transfer Function", "Impulse Response"]:
        assert term in win_script
        assert term in glossary
    assert "MutationObserver" in win_script
    assert "data-no-bilingual" in win_script


def test_student_progress_modules_match_server_and_database_contract():
    # Bu test, UI ve Edge Function sözleşmesini canlı DB migration'ıyla birlikte korur.
    repo = ROOT.parent
    import re
    ui = (ROOT / "ui/app.js").read_text("utf-8")
    edge = (ROOT / "supabase/functions/ses-merkezi-desktop/index.ts").read_text("utf-8")
    migration = repo / "supabase/migrations/20261119052518_sesm_progress_protocol_module.sql"
    assert not (repo / "supabase/migrations/20261119083000_sesm_progress_protocol_module.sql").exists()
    ui_block = re.search(r"const progressModules = \[(.*?)\n\];", ui, re.S)
    server_block = re.search(r"const MODULES = new Set\(\[(.*?)\]\);", edge)
    assert ui_block and server_block
    ui_ids = set(re.findall(r"\['([^']+)'\s*,", ui_block.group(1)))
    server_ids = set(re.findall(r'"([^"]+)"', server_block.group(1)))
    assert ui_ids == server_ids
    assert "protocol" in ui_ids
    assert migration.is_file()
    sql = migration.read_text("utf-8")
    assert "'protocol'::text" in sql


def test_all_supplemental_student_pdfs_are_registered_on_windows_and_android():
    repo = ROOT.parent
    names = [
        "Allen_Heath_Avantis_Serisi.pdf",
        "Behringer_WING_Serisi.pdf",
        "Dante_Dijital_Ses_Agi.pdf",
        "DiGiCo_Quantum_Serisi.pdf",
        "DiGiCo_SD_Serisi_SD7_SD10_SD12.pdf",
        "Dijital_Mikser_Genel_Kavramlar_Ve_Routing.pdf",
        "Midas_M32_Serisi_M32_M32Live.pdf",
        "Modul_1_Ses_Fiziği_Ve_Temel_Kavramlar.pdf",
        "Modul_2_Kayit_Zinciri_Mikrofonlar_Donanim.pdf",
        "Modul_3_DAW_Proje_Duzeni_Ritim_Zamanlama.pdf",
        "Modul_4_Dinamik_Ve_Ton_Islemcileri.pdf",
        "Modul_5_Zaman_Uzay_Efektleri.pdf",
        "Modul_6_Miksaj_Stratejisi_Ve_Dengeleme.pdf",
        "Modul_7_Mastering_Ve_Yayin_Standartlari.pdf",
        "Mufredat_Ve_Ders_Plani.pdf",
        "Pratik_Sinav_Uygulama_Testi.pdf",
        "RF_Kablosuz_Mikrofon_Ve_IEM.pdf",
        "SPL_Olcumu_Ve_Cevresel_Gurultu.pdf",
        "Soundcraft_Si_Impact.pdf",
        "Stageplot_Teknik_Rider_Input_Patch.pdf",
        "Yamaha_CL_Serisi_CL1_CL3_CL5.pdf",
        "Yamaha_TF_Serisi_TF1_TF3_TF5.pdf",
        "Yazili_Sinav_Kagidi_Ses_Muhendisligi.pdf",
        "Yeni_Konu_Canli_Ses_FOH_Operasyonu.pdf",
        "Yeni_Konu_Ekipman_Bakimi_Arıza_Giderme.pdf",
        "Yeni_Konu_Guvence_Ve_Saha_Prosedurleri.pdf",
        "Yeni_Konu_Monitor_Muhendisligi.pdf",
        "Yeni_Konu_Sahne_Yonetimi_Protokol.pdf"
]
    windows_core = (ROOT / "Merkez.py").read_text("utf-8")
    android_js = (repo / "android/app/src/main/assets/ui/app.js").read_text("utf-8")
    android_kotlin = (repo / "android/app/src/main/java/com/stagepulse/sesmerkezi/MainActivity.kt").read_text("utf-8")
    android_verifier = (repo / "android/scripts/verify_assets.py").read_text("utf-8")
    pdf_verifier = (ROOT / "scripts/verify_education_pdfs.py").read_text("utf-8")
    for name in names:
        assert name in windows_core
        assert name in android_js
        assert name in android_kotlin
        assert name in android_verifier
        assert name in pdf_verifier
        assert (ROOT / "egitim_paketleri" / name).is_file()
        assert (repo / "android/app/src/main/assets/egitim_paketleri" / name).is_file()


def test_release_version_alignment_and_ci_artifacts_use_source_version():
    import re

    repo = ROOT.parent
    core = (ROOT / "Merkez.py").read_text("utf-8")
    android_gradle = (repo / "android/app/build.gradle").read_text("utf-8")
    admin_gradle = (repo / "admin-app/android/app/build.gradle").read_text("utf-8")
    admin_desktop = (repo / "admin-app/desktop/main.py").read_text("utf-8")
    installer = (ROOT / "EXE_OLUSTUR.ps1").read_text("utf-8")
    nsis = (ROOT / "setup/StagepulseSesMerkezi.nsi").read_text("utf-8")
    windows_js = (ROOT / "ui/app.js").read_text("utf-8")
    android_js = (repo / "android/app/src/main/assets/ui/app.js").read_text("utf-8")

    version = re.search(r'APP_VERSION\s*=\s*"([^"]+)"', core)
    assert version
    current = version.group(1)
    assert re.fullmatch(r"\d+\.\d+\.\d+", current)
    major, minor, patch = (int(x) for x in current.split("."))
    expected_code = major * 10000 + minor * 100 + patch

    assert re.search(r"versionName\s+'([^']+)'", android_gradle).group(1) == current
    assert int(re.search(r"versionCode\s+(\d+)", android_gradle).group(1)) == expected_code
    assert re.search(r"versionName\s+'([^']+)'", admin_gradle).group(1) == current
    assert int(re.search(r"versionCode\s+(\d+)", admin_gradle).group(1)) == expected_code
    assert re.search(r'APP_VERSION\s*=\s*"([^"]+)"', admin_desktop).group(1) == current
    assert re.search(r"\$version\s*=\s*'([^']+)'", installer).group(1) == current
    assert re.search(r'!define\s+VERSION\s+"([^"]+)"', nsis).group(1) == current
    assert f"version:'{current}'" in windows_js
    assert f"version:'{current}'" in android_js

    for path in (
        ROOT / "scripts/generate_core_curriculum_pdfs.py",
        ROOT / "scripts/generate_student_guide.py",
        ROOT / "scripts/generate_acoustic_appendix.py",
        ROOT / "scripts/generate_spl_visual_atlas.py",
    ):
        source = path.read_text("utf-8")
        assert current in source
        assert "4.0.2" not in source

    windows_readme = (ROOT / "README_TR.md").read_text("utf-8")
    android_readme = (repo / "android/README_ANDROID_TR.md").read_text("utf-8")
    assert f"{current} kaynak sürümüdür" in windows_readme
    assert current in android_readme

    pdf_scripts = (
        ROOT / "scripts/generate_core_curriculum_pdfs.py",
        ROOT / "scripts/generate_console_training_pdfs.py",
        ROOT / "scripts/generate_student_guide.py",
        ROOT / "scripts/generate_acoustic_appendix.py",
        ROOT / "scripts/generate_spl_visual_atlas.py",
    )
    for script in pdf_scripts:
        assert "invariant=1" in script.read_text("utf-8"), f"PDF üretimi deterministik değil: {script.name}"
    glossary_script = (ROOT / "scripts/append_bilingual_glossary.py").read_text("utf-8")
    assert "no_new_id=True" in glossary_script

    android_ci = (repo / ".github/workflows/android-quality.yml").read_text("utf-8")
    admin_ci = (repo / ".github/workflows/build-admin-apps.yml").read_text("utf-8")
    release_ci = (repo / ".github/workflows/trigger-ses-merkezi-release.yml").read_text("utf-8")
    assert 'workflows: ["Stagepulse Windows EXE kalite ve derleme"]' in android_ci
    assert "github.event.workflow_run.conclusion == 'success'" in android_ci
    assert 'workflows: ["Android kalite ve testler"]' in release_ci
    assert "github.event.workflow_run.event == 'workflow_run'" in release_ci

    windows_ci = (repo / ".github/workflows/build-windows-exe.yml").read_text("utf-8")
    assert "steps.version.outputs.name" in android_ci
    assert "steps.version.outputs.code" in android_ci
    assert "4.1.5" not in android_ci and "40105" not in android_ci
    assert "steps.version.outputs.name" in admin_ci
    assert "4.1.5" not in admin_ci
    assert "git fetch --no-tags origin +refs/heads/main:refs/remotes/origin/main" in windows_ci
    assert "git rebase origin/main" in windows_ci
