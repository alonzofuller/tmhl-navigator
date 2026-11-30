"""Creates the branded NSIS installer images (sidebar and header) in src-tauri/installer/."""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont

root = Path(__file__).resolve().parent.parent
out = root / "src-tauri" / "installer"
out.mkdir(parents=True, exist_ok=True)
logo = Image.open(root / "src-tauri" / "icons" / "icon.png").convert("RGBA")

NAVY = (27, 42, 65)
NAVY_DARK = (17, 25, 38)
GOLD = (214, 188, 134)
WHITE = (255, 255, 255)
MUTED = (181, 203, 226)

def font(name, size):
    try:
        return ImageFont.truetype(f"C:/Windows/Fonts/{name}", size)
    except OSError:
        return ImageFont.load_default()

def gradient(w, h, top, bottom):
    img = Image.new("RGB", (w, h))
    d = ImageDraw.Draw(img)
    for y in range(h):
        t = y / max(1, h - 1)
        d.line([(0, y), (w, y)], fill=tuple(int(top[i] + (bottom[i] - top[i]) * t) for i in range(3)))
    return img

# Sidebar (welcome / finish pages): 164 x 314 at 2x then downscaled for crispness
S = 2
side = gradient(164 * S, 314 * S, (36, 57, 90), NAVY_DARK)
d = ImageDraw.Draw(side)
d.rectangle([0, 0, 164 * S, 4 * S], fill=GOLD)
lg = logo.resize((84 * S, 84 * S), Image.LANCZOS)
side.paste(lg, ((164 * S - lg.width) // 2, 52 * S), lg)
d.text((82 * S, 160 * S), "TMHL", font=font("seguisb.ttf", 22 * S), fill=WHITE, anchor="mm")
d.text((82 * S, 184 * S), "NAVIGATOR", font=font("seguisb.ttf", 11 * S), fill=GOLD, anchor="mm")
d.line([(52 * S, 204 * S), (112 * S, 204 * S)], fill=GOLD, width=S)
for i, line in enumerate(["Texas Mental Health", "Law Navigator"]):
    d.text((82 * S, (222 + i * 15) * S), line, font=font("segoeui.ttf", 10 * S), fill=MUTED, anchor="mm")
d.text((82 * S, 292 * S), "Professional legal reference", font=font("segoeui.ttf", 8 * S), fill=(147, 169, 194), anchor="mm")
side.resize((164, 314), Image.LANCZOS).save(out / "sidebar.bmp")

# Header (inner pages): 150 x 57
H = 3
head = Image.new("RGB", (150 * H, 57 * H), NAVY)
d = ImageDraw.Draw(head)
d.rectangle([0, 54 * H, 150 * H, 57 * H], fill=GOLD)
lg = logo.resize((38 * H, 38 * H), Image.LANCZOS)
head.paste(lg, (8 * H, 8 * H), lg)
d.text((54 * H, 22 * H), "TMHL", font=font("seguisb.ttf", 15 * H), fill=WHITE, anchor="lm")
d.text((54 * H, 38 * H), "NAVIGATOR", font=font("seguisb.ttf", 8 * H), fill=GOLD, anchor="lm")
head.resize((150, 57), Image.LANCZOS).save(out / "header.bmp")
print("Installer art written to", out)
