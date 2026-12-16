import json
import subprocess
import urllib.request
from pathlib import Path
from PIL import Image, ImageDraw

root = Path(__file__).resolve().parents[1]
books_path = root / "src" / "data" / "books.json"
books = json.loads(books_path.read_text(encoding="utf-8"))
pdf_dir = root / ".cache" / "pdfs"
render_dir = root / ".cache" / "rendered"
cover_dir = root / "public" / "covers"
for directory in (pdf_dir, render_dir, cover_dir):
    directory.mkdir(parents=True, exist_ok=True)

for index, book in enumerate(books, start=1):
    if not book["id"].startswith("muslim-library-"):
        continue
    source_id = book["id"].replace("muslim-library-", "")
    if not book.get("pdfUrl"):
        book["coverUrl"] = None
        continue
    pdf_path = pdf_dir / f"{source_id}.pdf"
    if not pdf_path.exists():
        print(f"Baixando {book['title']}", flush=True)
        request = urllib.request.Request(book["pdfUrl"], headers={"User-Agent": "BibliotecaIslamicaPortugues/1.0"})
        with urllib.request.urlopen(request, timeout=90) as response:
            pdf_path.write_bytes(response.read())
    rendered_prefix = render_dir / source_id
    rendered_path = render_dir / f"{source_id}.png"
    if not rendered_path.exists():
        subprocess.run([
            "pdftoppm", "-f", "1", "-l", "1", "-scale-to", "1600",
            "-png", "-singlefile", str(pdf_path), str(rendered_prefix),
        ], check=True, timeout=90)
    with Image.open(rendered_path) as source:
        image = source.convert("RGB")
        if image.width / image.height > 1.15:
            image = image.crop((image.width // 2, 0, image.width, image.height))
        if image.width > 900:
            height = round(image.height * 900 / image.width)
            image = image.resize((900, height), Image.Resampling.LANCZOS)
        cover_path = cover_dir / f"{book['slug']}.webp"
        image.save(cover_path, "WEBP", quality=90, method=6)
    book["coverUrl"] = f"/covers/{book['slug']}.webp"
    print(f"[{index}/{len(books)}] {book['title']}", flush=True)

books_path.write_text(json.dumps(books, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")

thumbs = []
for book in books:
    if not book.get("coverUrl"):
        continue
    with Image.open(cover_dir / f"{book['slug']}.webp") as image:
        image = image.convert("RGB")
        image.thumbnail((150, 210))
        cell = Image.new("RGB", (170, 255), "white")
        cell.paste(image, ((170 - image.width) // 2, 5))
        ImageDraw.Draw(cell).text((8, 225), book["id"].replace("muslim-library-", ""), fill="#101B4C")
        thumbs.append(cell)
columns = 8
rows = (len(thumbs) + columns - 1) // columns
sheet = Image.new("RGB", (columns * 170, rows * 255), "#E8F2FA")
for index, cell in enumerate(thumbs):
    sheet.paste(cell, ((index % columns) * 170, (index // columns) * 255))
sheet.save(root / ".cache" / "contact-sheet.jpg", quality=90)
print(f"Capas geradas: {len(thumbs)}; fallbacks tipográficos: {len(books) - len(thumbs)}")
