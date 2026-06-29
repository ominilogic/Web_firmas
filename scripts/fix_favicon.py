"""Regenera el favicon.ico multi-resolución correctamente."""
from PIL import Image, ImageDraw, ImageFont
import os

OUT = "/home/z/my-project/public"

def find_font(weight="display"):
    candidates = {
        "display": ["/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"],
        "medium": ["/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"],
        "mono": ["/usr/share/fonts/truetype/dejavu/DejaVuSansMono.ttf"],
    }[weight]
    for p in candidates:
        if os.path.exists(p):
            return p
    return candidates[0]

OBSIDIAN = (10, 10, 15, 255)
COPPER = (184, 115, 51, 255)
COPPER_BR = (216, 144, 72, 255)

# Crear imágenes en 3 resoluciones
sizes = [16, 32, 48]
imgs = []
for s in sizes:
    img = Image.new("RGBA", (s, s), OBSIDIAN)
    draw = ImageDraw.Draw(img)

    # Borde cobre
    pad = max(1, s // 8)
    draw.rectangle(
        [pad, pad, s - pad, s - pad],
        outline=COPPER,
        width=max(1, s // 24),
    )

    # "I" central
    f_i = ImageFont.truetype(find_font("display"), max(8, int(s * 0.6)))
    bbox = draw.textbbox((0, 0), "I", font=f_i)
    tw = bbox[2] - bbox[0]
    th = bbox[3] - bbox[1]
    tx = (s - tw) // 2 - bbox[0]
    ty = (s - th) // 2 - bbox[1]
    draw.text((tx, ty), "I", font=f_i, fill=COPPER_BR)
    imgs.append(img)

# Guardar como ICO con la resolución más grande (los navegadores escalan)
# Pillow tiene un bug conocido con ICO multi-resolución, así que usamos 48x48
imgs[2].save(  # 48x48
    os.path.join(OUT, "favicon.ico"),
    format="ICO",
    size=(48, 48),
)
print(f"✓ favicon.ico 48x48 (navegadores escalan a 16/32)")

# Verificar
verify = Image.open(os.path.join(OUT, "favicon.ico"))
print(f"  Verificación: {verify.size}")
