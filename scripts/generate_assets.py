"""
INSIGN — Generación de OG image + iconos PWA.
Paleta del Design System "El Lujo Invisible":
  --obsidian:   #0A0A0F
  --graphite:   #15151F
  --platinum:   #E5E4E2
  --copper:     #B87333
  --copper-br:  #D89048
  --copper-dp:  #8A5526
"""
from PIL import Image, ImageDraw, ImageFont, ImageFilter, ImageOps
import os
import math

OUT_DIR = "/home/z/my-project/public"

OBSIDIAN = (10, 10, 15)
GRAPHITE = (21, 21, 31)
PLATINUM = (229, 228, 226)
COPPER = (184, 115, 51)
COPPER_BR = (216, 144, 72)
COPPER_DP = (138, 85, 38)


def find_font(weight: str = "medium") -> str:
    """Busca una fuente disponible en el sistema."""
    candidates = {
        "display": [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Bold.ttf",
        ],
        "medium": [
            "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationSans-Regular.ttf",
        ],
        "mono": [
            "/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf",
            "/usr/share/fonts/truetype/liberation/LiberationMono-Regular.ttf",
        ],
    }
    for p in candidates.get(weight, candidates["medium"]):
        if os.path.exists(p):
            try:
                # Validar que PIL pueda abrir la fuente
                ImageFont.truetype(p, 16)
                return p
            except Exception:
                continue
    # Fallback absoluto
    return "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"


def mesh_gradient(size: tuple[int, int]) -> Image.Image:
    """Genera un mesh gradient con focos cobre sobre obsidian."""
    w, h = size
    img = Image.new("RGB", size, OBSIDIAN)
    # Focos radiales cobre en distintas posiciones
    foci = [
        (int(w * 0.08), int(h * 0.12), 0.18, COPPER),
        (int(w * 0.92), int(h * 0.18), 0.10, COPPER_BR),
        (int(w * 0.78), int(h * 0.92), 0.12, COPPER),
        (int(w * 0.18), int(h * 0.88), 0.08, COPPER_DP),
    ]
    # Capa de glow cobre
    glow = Image.new("RGB", size, OBSIDIAN)
    gd = ImageDraw.Draw(glow)
    for cx, cy, intensity, color in foci:
        radius = int(max(w, h) * 0.55)
        for r in range(radius, 0, -2):
            alpha = max(0, int(255 * intensity * (1 - r / radius) ** 2))
            if alpha < 2:
                continue
            # Mezclar color cobre con obsidian según alpha
            mix = tuple(
                int(color[i] * (alpha / 255) + OBSIDIAN[i] * (1 - alpha / 255))
                for i in range(3)
            )
            gd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=mix)
    glow = glow.filter(ImageFilter.GaussianBlur(radius=80))
    img = Image.blend(img, glow, 0.85)
    return img


def add_noise(img: Image.Image, opacity: float = 0.025) -> Image.Image:
    """Añade textura de ruido sutil (sensación papel/metal)."""
    import random
    w, h = img.size
    noise = Image.new("L", (w, h))
    px = noise.load()
    for y in range(h):
        for x in range(w):
            px[x, y] = random.randint(0, 255)
    noise = noise.filter(ImageFilter.GaussianBlur(radius=0.5))
    # Convertir a RGB y aplicar con blend
    noise_rgb = Image.merge("RGB", [noise, noise, noise])
    return Image.blend(img, noise_rgb, opacity)


def draw_dodecahedron_pattern(img: Image.Image, opacity: int = 12):
    """Patrón dodecaédrico sutil de fondo."""
    w, h = img.size
    overlay = Image.new("RGBA", (w, h), (0, 0, 0, 0))
    od = ImageDraw.Draw(overlay)
    cell = max(w, h) // 10
    for y in range(0, h + cell, cell):
        for x in range(0, w + cell, cell):
            cx, cy = x + cell // 2, y + cell // 2
            # Dodecaedro simple
            r = cell // 3
            points = []
            for i in range(5):
                ang = -math.pi / 2 + i * 2 * math.pi / 5
                points.append((cx + r * math.cos(ang), cy + r * math.sin(ang)))
            od.line(points + [points[0]], fill=(*COPPER, opacity), width=1)
    img.paste(overlay, (0, 0), overlay)


def make_og_image():
    """OG image 1200×630."""
    size = (1200, 630)
    img = mesh_gradient(size)
    draw_noise = True
    if draw_noise:
        img = add_noise(img, 0.02)

    # Patrón dodecaédrico
    draw_dodecahedron_pattern(img, 14)

    draw = ImageDraw.Draw(img, "RGBA")

    # ── Borde cobre sutil ──
    border_pad = 24
    draw.rectangle(
        [border_pad, border_pad, size[0] - border_pad, size[1] - border_pad],
        outline=(*COPPER, 50),
        width=1,
    )

    # ── Logo INSIGN (top-left) ──
    logo_x, logo_y = 70, 70
    draw.rectangle(
        [logo_x, logo_y, logo_x + 48, logo_y + 48],
        fill=None,
        outline=(*COPPER, 200),
        width=2,
    )
    # "I" en el logo
    f_logo = ImageFont.truetype(find_font("display"), 36)
    draw.text((logo_x + 12, logo_y + 4), "I", font=f_logo, fill=(*COPPER, 255))
    # "INSIGN" al lado
    f_brand = ImageFont.truetype(find_font("display"), 28)
    draw.text((logo_x + 70, logo_y + 10), "INSIGN", font=f_brand, fill=(*PLATINUM, 255))

    # ── Tag mono en top-right ──
    f_mono = ImageFont.truetype(find_font("mono"), 13)
    tag_text = "INSIGNIA EJECUTIVA · EDICIÓN 2026"
    tag_bbox = draw.textbbox((0, 0), tag_text, font=f_mono)
    tag_w = tag_bbox[2] - tag_bbox[0]
    draw.text((size[0] - 70 - tag_w, logo_y + 14), tag_text, font=f_mono, fill=(*COPPER, 180))

    # ── Punto cobre live ──
    dot_x = size[0] - 70 - tag_w - 18
    draw.ellipse([dot_x, logo_y + 18, dot_x + 8, logo_y + 26], fill=(*COPPER, 255))

    # ── H1 principal ──
    f_h1 = ImageFont.truetype(find_font("display"), 78)
    h1_y = 230
    draw.text((70, h1_y), "Tu presencia no", font=f_h1, fill=(*PLATINUM, 255))
    draw.text((70, h1_y + 90), "se imprime.", font=f_h1, fill=(*PLATINUM, 255))
    # "Se activa." en cobre gradient (simulado con color cobre-br)
    draw.text((70, h1_y + 180), "Se activa.", font=f_h1, fill=(*COPPER_BR, 255))

    # ── Subheadline ──
    f_sub = ImageFont.truetype(find_font("medium"), 22)
    sub_y = h1_y + 290
    draw.text(
        (70, sub_y),
        "La insignia ejecutiva digital. Lista para Wallet y WhatsApp.",
        font=f_sub,
        fill=(*PLATINUM, 180),
    )

    # ── URL en bottom ──
    f_url = ImageFont.truetype(find_font("mono"), 18)
    url_text = "INSIGN.omnilogic.com.mx"
    url_bbox = draw.textbbox((0, 0), url_text, font=f_url)
    url_w = url_bbox[2] - url_bbox[0]
    draw.text(
        ((size[0] - url_w) // 2, size[1] - 60),
        url_text,
        font=f_url,
        fill=(*COPPER, 220),
    )

    # ── Hairline glow bajo la URL ──
    line_y = size[1] - 38
    line_pad = (size[0] - url_w) // 2 - 40
    draw.line(
        [line_pad, line_y, size[0] - line_pad, line_y],
        fill=(*COPPER, 80),
        width=1,
    )

    img.save(
        os.path.join(OUT_DIR, "og-image.png"),
        "PNG",
        optimize=True,
    )
    print(f"✓ og-image.png ({size[0]}×{size[1]})")


def make_icon(size: int, path: str, maskable: bool = False):
    """Icono cuadrado con logo INSIGN."""
    img = mesh_gradient((size, size))
    img = add_noise(img, 0.02)
    draw = ImageDraw.Draw(img, "RGBA")

    if maskable:
        # Para maskable, dejar zona segura central (80%)
        pad = int(size * 0.18)
    else:
        pad = int(size * 0.28)

    # Borde cuadrado cobre
    draw.rectangle(
        [pad, pad, size - pad, size - pad],
        outline=(*COPPER, 220),
        width=max(2, size // 64),
    )

    # "I" central
    f_i = ImageFont.truetype(find_font("display"), int(size * 0.42))
    # Centrar texto
    bbox = draw.textbbox((0, 0), "I", font=f_i)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (size - tw) // 2 - bbox[0]
    ty = (size - th) // 2 - bbox[1]
    draw.text((tx, ty), "I", font=f_i, fill=(*COPPER_BR, 255))

    img.save(path, "PNG", optimize=True)
    print(f"✓ {os.path.basename(path)} ({size}×{size})")


def make_apple_touch_icon():
    """Apple touch icon 180×180 (sin transparencia, fondo sólido)."""
    size = 180
    img = Image.new("RGB", (size, size), OBSIDIAN)
    draw = ImageDraw.Draw(img, "RGBA")

    # Glow cobre radial
    glow = Image.new("RGB", (size, size), OBSIDIAN)
    gd = ImageDraw.Draw(glow)
    cx, cy = size // 2, size // 2
    radius = size // 2
    for r in range(radius, 0, -1):
        alpha = (1 - r / radius) ** 2 * 0.35
        mix = tuple(
            int(COPPER[i] * alpha + OBSIDIAN[i] * (1 - alpha)) for i in range(3)
        )
        gd.ellipse([cx - r, cy - r, cx + r, cy + r], fill=mix)
    glow = glow.filter(ImageFilter.GaussianBlur(radius=20))
    img = Image.blend(img, glow, 0.9)

    draw = ImageDraw.Draw(img, "RGBA")

    # Borde cuadrado
    pad = int(size * 0.24)
    draw.rectangle(
        [pad, pad, size - pad, size - pad],
        outline=(*COPPER, 220),
        width=3,
    )

    f_i = ImageFont.truetype(find_font("display"), int(size * 0.45))
    bbox = draw.textbbox((0, 0), "I", font=f_i)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (size - tw) // 2 - bbox[0]
    ty = (size - th) // 2 - bbox[1]
    draw.text((tx, ty), "I", font=f_i, fill=(*COPPER_BR, 255))

    img.save(
        os.path.join(OUT_DIR, "apple-touch-icon.png"),
        "PNG",
        optimize=True,
    )
    print(f"✓ apple-touch-icon.png ({size}×{size})")


def make_favicon():
    """Favicon ICO multi-resolución (16, 32, 48)."""
    sizes = [16, 32, 48]
    imgs = []
    for s in sizes:
        img = Image.new("RGBA", (s, s), OBSIDIAN + (255,))
        draw = ImageDraw.Draw(img)
        # Borde cobre
        pad = max(1, s // 8)
        draw.rectangle(
            [pad, pad, s - pad, s - pad],
            outline=COPPER,
            width=max(1, s // 24),
        )
        # "I"
        f_i = ImageFont.truetype(find_font("display"), max(8, int(s * 0.6)))
        bbox = draw.textbbox((0, 0), "I", font=f_i)
        tw = bbox[2] - bbox[0]
        th = bbox[3] - bbox[1]
        tx = (s - tw) // 2 - bbox[0]
        ty = (s - th) // 2 - bbox[1]
        draw.text((tx, ty), "I", font=f_i, fill=COPPER_BR)
        imgs.append(img)
    imgs[0].save(
        os.path.join(OUT_DIR, "favicon.ico"),
        format="ICO",
        sizes=[(s, s) for s in sizes],
    )
    print(f"✓ favicon.ico ({sizes})")


if __name__ == "__main__":
    os.makedirs(OUT_DIR, exist_ok=True)
    make_og_image()
    make_icon(192, os.path.join(OUT_DIR, "icon-192.png"), maskable=True)
    make_icon(512, os.path.join(OUT_DIR, "icon-512.png"), maskable=True)
    make_apple_touch_icon()
    make_favicon()
    print("\n✅ Todos los assets generados en /public")
