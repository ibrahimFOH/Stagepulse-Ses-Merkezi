from pathlib import Path


def test_supabase_migrations_use_one_canonical_ledger():
    root = Path(__file__).resolve().parents[2]
    canonical = root / "supabase" / "migrations"
    legacy = root / "windows" / "supabase" / "migrations"

    assert canonical.is_dir()
    files = sorted(canonical.glob("*.sql"))
    assert len(files) >= 47
    assert not list(legacy.glob("*.sql")) if legacy.exists() else True

    versions = [path.name.split("_", 1)[0] for path in files]
    assert all(version.isdigit() and len(version) == 14 for version in versions)
    assert len(versions) == len(set(versions)), "Supabase migration version collision"
    assert versions == sorted(versions), "Canonical migration ledger is not chronological"



def test_obsolete_repository_snapshot_files_are_removed():
    root = Path(__file__).resolve().parents[2]
    obsolete = (
        "AndroidManifest.xml.head",
        "MainActivity.kt.head",
        "MainActivity_full.kt",
        "app_head.js",
        "build-windows-exe.yml",
    )
    assert all(not (root / name).exists() for name in obsolete)
