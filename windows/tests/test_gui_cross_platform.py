from pathlib import Path
import ast
import re

ROOT = Path(__file__).resolve().parents[1]
REPO = ROOT.parent
WIN_UI = ROOT / "ui"
ANDROID_UI = REPO / "android" / "app" / "src" / "main" / "assets" / "ui"
WIN_CORE = ROOT / "core"


def page_section(source: str, page: str) -> str:
    marker = f'data-page="{page}"'
    marker_at = source.index(marker)
    start = source.rfind("<section", 0, marker_at)
    next_page = source.find('<section class="page"', marker_at + len(marker))
    end = next_page if next_page >= 0 else len(source)
    return source[start:end]


def test_home_workspaces_route_to_real_pages_on_both_platforms():
    for ui in (WIN_UI, ANDROID_UI):
        html = (ui / "index.html").read_text("utf-8")
        pages = set(re.findall(r'data-page="([^"]+)"', html))
        home = page_section(html, "home")
        routes = re.findall(r'data-route="([^"]+)"', home)

        assert "mixlab" in routes, "Ana sayfa sanal mikser laboratuvarına yönlendirmeli."
        assert {"rf", "systemplan", "patch", "wavelab"}.issubset(set(routes))
        assert set(routes).issubset(pages), "Ana ekranda karşılığı olmayan bir yönlendirme var."
        assert "Sanal mikseri aç" in home
        assert "home-field-tools" in home


def test_rta_workspace_order_and_required_controls_are_valid_on_both_platforms():
    for ui in (WIN_UI, ANDROID_UI):
        html = (ui / "index.html").read_text("utf-8")
        rta = page_section(html, "rta")

        diagnostics = rta.find('class="panel rta-diagnostics"')
        spectrum = rta.find('class="panel rta-spectrum-panel"')
        optimizer = rta.find('class="panel rta-optimizer"')

        assert -1 not in (diagnostics, spectrum, optimizer)
        assert diagnostics < spectrum < optimizer
        for element_id in (
            "rtaDevice", "rtaStart", "rtaStop", "rtaPeakMeterFill",
            "rtaRmsMeterFill", "rtaCanvas", "rtaStatus",
        ):
            assert len(re.findall(rf'\bid="{re.escape(element_id)}"', rta)) == 1


def test_wav_workspace_markup_is_identical_between_windows_and_android():
    windows = (WIN_UI / "index.html").read_text("utf-8")
    android = (ANDROID_UI / "index.html").read_text("utf-8")
    assert page_section(windows, "wav") == page_section(android, "wav")

    wav = page_section(windows, "wav")
    for element_id in ("wavChoose", "wavSaveReport", "wavReport"):
        assert len(re.findall(rf'\bid="{re.escape(element_id)}"', wav)) == 1


def test_new_gui_design_tokens_and_accessibility_rules_are_mirrored():
    windows = (WIN_UI / "style.css").read_text("utf-8")
    android = (ANDROID_UI / "style.css").read_text("utf-8")
    required = (
        "home-field-tools", "rta-spectrum-panel", "wav-workspace",
        "planner-layout", "rf-coordinator-panel", ":focus-visible",
        "prefers-reduced-motion",
    )
    for token in required:
        assert token in windows
        assert token in android


def test_audio_callbacks_keep_heavy_numpy_work_on_worker_threads():
    rta = ast.parse((WIN_CORE / "rta_capture.py").read_text("utf-8"))
    tf = ast.parse((WIN_CORE / "tf_capture.py").read_text("utf-8"))

    def function_body(tree, name):
        for node in ast.walk(tree):
            if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef)) and node.name == name:
                return node
        raise AssertionError(f"{name} function not found")

    forbidden = {
        "asarray", "nan_to_num", "max", "min", "mean", "sqrt",
        "rfft", "fft", "log10",
    }
    for tree, callback in ((rta, "_audio_callback"), (tf, "_cb")):
        body = function_body(tree, callback)
        called = {
            node.func.attr
            for node in ast.walk(body)
            if isinstance(node, ast.Call) and isinstance(node.func, ast.Attribute)
        }
        assert not (called & forbidden), (
            f"{callback} audio callback contains heavy array or math work: "
            f"{sorted(called & forbidden)}"
        )

    assert "spectrum_power_db(samples, sample_rate)" in (WIN_CORE / "rta_capture.py").read_text("utf-8")
    assert "np.fft.rfft(ref.astype(np.float64) * window)" in (WIN_CORE / "tf_capture.py").read_text("utf-8")
    assert "measure_spl(samples, sample_rate, spl_offset)" in (WIN_CORE / "rta_capture.py").read_text("utf-8")


def test_audio_memory_profiles_and_import_guards_match_between_platforms():
    windows = (WIN_UI / "app.js").read_text("utf-8")
    android = (ANDROID_UI / "app.js").read_text("utf-8")

    def extract(source, start_marker, end_marker):
        start = source.index(start_marker)
        end = source.index(end_marker, start)
        return source[start:end]

    win_profile = extract(windows, "const AUDIO_MEMORY_PROFILE =", "let lastMasterGainDb")
    android_profile = extract(android, "const AUDIO_MEMORY_PROFILE =", "let lastMasterGainDb")
    assert win_profile == android_profile
    assert "navigator.deviceMemory" in win_profile
    assert "navigator.hardwareConcurrency" in win_profile
    assert "Düşük bellek" in win_profile
    assert "128 * mib" in win_profile
    assert "96 * mib" in win_profile
    assert "256 * mib" in win_profile

    win_loader = extract(windows, "async function loadTrackFiles(files){", "function renderTracks(){")
    android_loader = extract(android, "async function loadTrackFiles(files){", "function renderTracks(){")
    assert win_loader == android_loader
    assert "decodeAudioData(encodedBytes)" in win_loader
    assert "encodedBytes=null" in win_loader
    assert "buffer.numberOfChannels>2" in win_loader
    assert "MAX_AUDIO_WORK_BYTES" in win_loader
    assert "12-mixerTracks.length" in win_loader


def test_gate_processing_yields_and_is_cached_on_both_platforms():
    windows = (WIN_UI / "app.js").read_text("utf-8")
    android = (ANDROID_UI / "app.js").read_text("utf-8")

    start = "async function gateBuffer("
    end = "async function renderMix("
    win_start = windows.index(start)
    android_start = android.index(start)
    win_block = windows[win_start:windows.index(end, win_start)]
    android_block = android[android_start:android.index(end, android_start)]

    assert win_block == android_block
    assert "await yieldToUi()" in win_block
    assert "function yieldToUi(){return new Promise(resolve=>setTimeout(resolve,0));}" in windows
    assert "yieldEveryWindows=256" in win_block
    assert "const gateCache = new WeakMap()" in win_block
    assert "async function gateBufferCached(" in win_block
    assert "new OfflineAudioContext" not in win_block

    for source in (windows, android):
        render_start = source.index("async function renderMix(")
        render_end = source.index("function audioBufferToWav(", render_start)
        render = source[render_start:render_end]
        assert "await gateBufferCached(t,t.buffer,t.gate)" in render


def test_multitrack_render_and_wav_export_yield_to_the_ui_thread():
    for ui in (WIN_UI, ANDROID_UI):
        app = (ui / "app.js").read_text("utf-8")

        render_start = app.index("async function renderMix(")
        wav_start = app.index("async function audioBufferToWav(", render_start)
        preview_start = app.index("async function previewMix(", wav_start)
        render = app[render_start:wav_start]
        encoder = app[wav_start:preview_start]

        assert "await yieldToUi()" in render
        assert "scanCount%1048576" in render
        assert "await yieldToUi()" in encoder
        assert "%262144===0" in encoder

        download_start = app.index("async function renderAndDownloadMix(")
        download_end = app.index("function exportMixProject(", download_start)
        assert "await audioBufferToWav(rendered)" in app[download_start:download_end]


def test_browser_audio_analysis_uses_shared_memory_limits_and_yields():
    windows = (WIN_UI / "app.js").read_text("utf-8")
    android = (ANDROID_UI / "app.js").read_text("utf-8")

    blocks = (
        ("async function normalizeLoudnessBrowser(", "function chooseBrowserLufs("),
        ("async function analyzeAudioEvidence()", "function renderAudioEvidence()"),
        ("async function indexSoundLibrary()", "function renderSoundLibrary()"),
    )
    for start_marker, end_marker in blocks:
        start = windows.index(start_marker)
        end = windows.index(end_marker, start)
        win_block = windows[start:end]
        android_start = android.index(start_marker)
        android_end = android.index(end_marker, android_start)
        android_block = android[android_start:android_end]

        assert win_block == android_block
        assert "MAX_DECODED_AUDIO_BYTES" in win_block
        assert "MAX_AUDIO_WORK_BYTES" in win_block
        assert "estimatedPcmBytes" in win_block
        assert "await yieldToUi()" in win_block

    lufs = windows[windows.index(blocks[0][0]):windows.index(blocks[0][1])]
    assert "estimatedWorkBytes=Number(file.size||0)+estimatedPcmBytes*5" in lufs
    assert "encodedBytes=null" in lufs


def test_browser_loudness_dsp_is_async_and_mirrored_without_formula_drift():
    windows = (WIN_UI / "app.js").read_text("utf-8")
    android = (ANDROID_UI / "app.js").read_text("utf-8")
    start_marker = "async function stagepulseApplyBiquad("
    end_marker = "function chooseBrowserLufs("
    win_start = windows.index(start_marker)
    android_start = android.index(start_marker)
    win_block = windows[win_start:windows.index(end_marker, win_start)]
    android_block = android[android_start:android.index(end_marker, android_start)]

    assert win_block == android_block
    for required in (
        "async function stagepulseApplyBiquad(",
        "async function stagepulseMeasureLoudness(",
        "async function stagepulseTruePeak4x(",
        "await stagepulseApplyBiquad(",
        "await yieldToUi()",
        "await stagepulseMeasureLoudness(channels,rate)",
        "await stagepulseTruePeak4x(channels)",
        "absolute_gate_lufs:-70",
        "relative_gate_lu:-10",
        "block_ms:400",
        "overlap_percent:75",
        "lra_relative_gate_lu:-20",
        "lra_block_seconds:3",
        "lra_step_seconds:.1",
    ):
        assert required in win_block, required


def test_all_html_routes_resolve_and_dom_ids_are_unique_on_both_platforms():
    for ui in (WIN_UI, ANDROID_UI):
        html = (ui / "index.html").read_text("utf-8")
        pages = set(re.findall(r'data-page="([^"]+)"', html))
        routes = set(re.findall(r'data-route="([^"]+)"', html))
        ids = re.findall(r'\bid="([^"]+)"', html)

        assert len(pages) == 29
        assert routes.issubset(pages), "HTML contains a route without a destination page."
        assert len(ids) == len(set(ids)), "HTML contains duplicate DOM IDs."


def test_teacher_admin_release_versions_match_main_windows_and_android():
    main_windows = (ROOT / "Merkez.py").read_text("utf-8")
    main_android = (REPO / "android/app/build.gradle").read_text("utf-8")
    admin_windows = (REPO / "admin-app/desktop/main.py").read_text("utf-8")
    admin_android = (REPO / "admin-app/android/app/build.gradle").read_text("utf-8")

    def find(pattern, source, label):
        match = re.search(pattern, source)
        assert match, f"{label} release version not found."
        return match.group(1)

    main_win_version = find(r'APP_VERSION\s*=\s*"([^"]+)"', main_windows, "Main Windows")
    main_android_version = find(r"versionName\s+'([^']+)'", main_android, "Main Android")
    admin_win_version = find(r'APP_VERSION\s*=\s*"([^"]+)"', admin_windows, "Admin Windows")
    admin_android_version = find(r"versionName\s+'([^']+)'", admin_android, "Admin Android")
    admin_version_code = int(find(r"versionCode\s+(\d+)", admin_android, "Admin Android versionCode"))

    assert main_win_version == main_android_version
    assert admin_win_version == admin_android_version
    assert admin_win_version == main_win_version

    major, minor, patch = map(int, admin_win_version.split("."))
    assert admin_version_code == major * 10000 + minor * 100 + patch
