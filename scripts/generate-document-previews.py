"""Generate lightweight, exact visual previews from the original PDF files."""
from pathlib import Path
from tempfile import TemporaryDirectory
from subprocess import run
import json
from PIL import Image

root = Path(__file__).resolve().parents[1]
public = root / "public"
output = public / "document-previews"
output.mkdir(exist_ok=True)
manifest = {}
documents = {"resume": "Parth_Sharma_Resume.pdf", "singing": "PRDX26P-W-0062.pdf", "hackathon": "Parth.pdf"}
for key, filename in documents.items():
    source = public / filename
    if not source.is_file():
        if key == "resume":
            raise FileNotFoundError(source)
        continue
    with TemporaryDirectory() as temporary:
        prefix = Path(temporary) / "page"
        run(["pdftoppm", "-r", "144", "-png", str(source), str(prefix)], check=True)
        images = sorted(Path(temporary).glob("page-*.png"),
                        key=lambda p: int(p.stem.split("-")[-1]))
        if not images:
            raise RuntimeError(f"No preview pages for {filename}")
        pages = []
        for number, png in enumerate(images, 1):
            name = f"{key}-{number}.webp"
            with Image.open(png) as image:
                image = image.convert("RGB")
                image.save(output / name, "WEBP", quality=94, method=6)
                pages.append({"file": name, "width": image.width, "height": image.height})
        manifest[key] = pages
(output / "manifest.json").write_text(json.dumps(manifest, indent=2) + "\n", encoding="utf-8")
print("Generated document previews:", {key: len(pages) for key, pages in manifest.items()})
