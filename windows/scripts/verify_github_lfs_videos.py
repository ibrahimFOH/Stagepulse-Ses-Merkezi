from __future__ import annotations

import concurrent.futures
import json
import re
import sys
from pathlib import Path
from urllib.error import HTTPError, URLError
from urllib.parse import urlsplit
from urllib.request import Request, urlopen

ROOT = Path(__file__).resolve().parents[2]
REPOSITORY = "ibrahimFOH/Stagepulse-Ses-Merkezi"
BATCH_URL = f"https://github.com/{REPOSITORY}.git/info/lfs/objects/batch"
MANIFEST = ROOT / "windows/ui/video_lessons.json"
OID_RE = re.compile(r"^[a-f0-9]{64}$")
ALLOWED_HOST_SUFFIXES = (
    "github.com",
    "githubusercontent.com",
    "amazonaws.com",
    "blob.core.windows.net",
)


def fail(message: str) -> None:
    print(f"ERROR: {message}", file=sys.stderr)
    raise SystemExit(1)


def allowed_download_url(value: str) -> bool:
    parsed = urlsplit(value)
    host = (parsed.hostname or "").lower()
    return (
        parsed.scheme == "https"
        and parsed.username is None
        and parsed.password is None
        and parsed.query
        and any(host == suffix or host.endswith("." + suffix) for suffix in ALLOWED_HOST_SUFFIXES)
    )


def main() -> None:
    catalog = json.loads(MANIFEST.read_text("utf-8"))
    lessons = catalog.get("lessons", [])
    if len(lessons) != 20:
        fail(f"20 video bekleniyordu; bulunan={len(lessons)}")

    objects = []
    for lesson in lessons:
        lesson_id = str(lesson.get("id", ""))
        oid = str(lesson.get("lfs_oid", ""))
        size = lesson.get("lfs_size")
        path = str(lesson.get("storage_path", ""))
        if not OID_RE.fullmatch(oid) or not isinstance(size, int) or size < 1:
            fail(f"LFS OID/size eksik veya geçersiz: {lesson_id}")
        pointer_path = ROOT / path
        try:
            pointer = pointer_path.read_text("utf-8")
        except OSError as exc:
            fail(f"LFS pointer okunamadı ({path}): {exc}")
        expected = (
            "version https://git-lfs.github.com/spec/v1\n"
            f"oid sha256:{oid}\n"
            f"size {size}\n"
        )
        if pointer != expected:
            fail(f"Manifest OID/size gerçek Git LFS pointer ile uyuşmuyor: {lesson_id}")
        objects.append({"oid": oid, "size": size})

    body = {
        "operation": "download",
        "transfers": ["basic"],
        "ref": {"name": "refs/heads/main"},
        "objects": objects,
    }
    request = Request(
        BATCH_URL,
        data=json.dumps(body).encode("utf-8"),
        headers={
            "Accept": "application/vnd.git-lfs+json",
            "Content-Type": "application/vnd.git-lfs+json",
            "User-Agent": "Stagepulse-LFS-Healthcheck/1.0",
        },
        method="POST",
    )
    try:
        with urlopen(request, timeout=35) as response:
            if response.status != 200:
                fail(f"LFS Batch API HTTP {response.status}")
            raw = response.read(512 * 1024)
    except (HTTPError, URLError, TimeoutError, OSError) as exc:
        fail(f"LFS Batch API'ye erişilemedi: {exc}")

    try:
        batch = json.loads(raw.decode("utf-8"))
    except (UnicodeDecodeError, json.JSONDecodeError) as exc:
        fail(f"LFS Batch API geçerli JSON döndürmedi: {exc}")

    returned = {str(item.get("oid")): item for item in batch.get("objects", [])}
    if len(returned) != len(objects):
        fail(f"Batch API nesne sayısı uyuşmuyor: {len(returned)}/{len(objects)}")

    checks = []
    for lesson in lessons:
        oid = lesson["lfs_oid"]
        item = returned.get(oid)
        if not item or item.get("error"):
            fail(f"LFS nesnesi indirilebilir değil: {lesson['id']} / {item.get('error') if item else 'missing'}")
        if item.get("size") != lesson["lfs_size"]:
            fail(f"LFS Batch size uyuşmazlığı: {lesson['id']}")
        action = (item.get("actions") or {}).get("download") or {}
        href = str(action.get("href") or "")
        headers = action.get("header") or {}
        if headers:
            fail(f"{lesson['id']} indirme için HTML5 video etiketinin gönderemediği HTTP başlıkları istiyor.")
        if not allowed_download_url(href):
            fail(f"{lesson['id']} güvenli olmayan veya tanınmayan LFS indirme URL'si döndürdü.")
        checks.append((lesson["id"], href, lesson["lfs_size"]))

    def verify_range(item: tuple[str, str, int]) -> tuple[str, int, str]:
        lesson_id, href, expected_size = item
        req = Request(
            href,
            headers={"Range": "bytes=0-15", "Accept": "video/mp4"},
            method="GET",
        )
        try:
            with urlopen(req, timeout=45) as response:
                status = response.status
                content_range = response.headers.get("Content-Range", "")
                data = response.read(16)
        except (HTTPError, URLError, TimeoutError, OSError) as exc:
            raise RuntimeError(f"{lesson_id}: Range isteği başarısız: {exc}") from exc
        if status != 206:
            raise RuntimeError(f"{lesson_id}: HTTP 206 bekleniyordu, gelen={status}")
        if content_range != f"bytes 0-15/{expected_size}":
            raise RuntimeError(f"{lesson_id}: Content-Range uyuşmuyor: {content_range!r}")
        if len(data) != 16 or b"ftyp" not in data[:16]:
            raise RuntimeError(f"{lesson_id}: ilk 16 baytta beklenen MP4 ftyp imzası yok.")
        return lesson_id, expected_size, content_range

    with concurrent.futures.ThreadPoolExecutor(max_workers=5) as pool:
        try:
            results = list(pool.map(verify_range, checks))
        except RuntimeError as exc:
            fail(str(exc))

    for lesson_id, size, content_range in results:
        print(f"LFS_RANGE_OK {lesson_id} size={size} {content_range}")
    print(f"VIDEO_LFS_ACCEPTANCE_OK: {len(results)}/{len(lessons)} gerçek MP4 nesnesi HTTP Range ile doğrulandı.")


if __name__ == "__main__":
    main()
