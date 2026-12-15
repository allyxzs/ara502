#!/usr/bin/env python3
"""Gera assets/print.png e assets/demo.gif (820x460): vitrine de loja com
letreiro, toldo listrado, prateleira com etiquetas de preço penduradas e
balcão de madeira, com os dados reais da demo. O GIF anima as etiquetas
balançando e a placa ABERTO girando de leve."""
import math
import os
from PIL import Image, ImageDraw, ImageFont

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
W, H = 820, 460
SANS = "/usr/share/fonts/truetype/dejavu/DejaVuSans.ttf"
SANS_B = "/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf"


def fonte(tam, bold=False):
    try:
        return ImageFont.truetype(SANS_B if bold else SANS, tam)
    except OSError:
        return ImageFont.load_default()


PRODUTOS = [
    ("Camiseta", "R$ 59,90", "margem 53,3%", None),
    ("Tênis", "R$ 349,90", "margem 40,0%", ("REPOR", (194, 109, 27))),
    ("Mochila", "R$ 189,90", "margem 50,0%", ("ESGOTADO", (176, 58, 46))),
    ("Boné", "R$ 49,90", "margem 63,9%", None),
    ("Meia", "R$ 19,90", "margem 64,8%", ("REPOR", (194, 109, 27))),
]


def etiqueta(preco, margem):
    img = Image.new("RGBA", (124, 66), (0, 0, 0, 0))
    d = ImageDraw.Draw(img)
    d.rounded_rectangle([2, 2, 122, 64], 6, fill=(253, 243, 201, 255),
                        outline=(201, 162, 39, 255), width=3)
    d.ellipse([54, 6, 70, 22], fill=(243, 229, 205, 255), outline=(138, 106, 74, 255), width=2)
    d.text((62, 34), preco, font=fonte(17, True), fill=(163, 59, 46, 255), anchor="mm")
    d.text((62, 54), margem, font=fonte(10), fill=(138, 106, 74, 255), anchor="mm")
    return img


def cena(t):
    """t em 0..1: progresso da animação (etiquetas + placa ABERTO)."""
    img = Image.new("RGB", (W, H), (93, 110, 99))
    d = ImageDraw.Draw(img)
    # fachada e letreiro
    d.rounded_rectangle([56, 22, 764, 438], 10, fill=(243, 229, 205), outline=(107, 68, 35), width=6)
    d.rectangle([56, 22, 764, 92], fill=(107, 68, 35))
    d.text((410, 46), "LOJA DE EXEMPLO", font=fonte(30, True), fill=(247, 232, 200), anchor="mm")
    d.text((410, 76), "ARA 502 · Varejo & Lojas · nº 502", font=fonte(14), fill=(229, 207, 159), anchor="mm")
    # toldo listrado com babado
    for i, x in enumerate(range(56, 764, 59)):
        cor = (163, 59, 46) if i % 2 == 0 else (247, 239, 224)
        d.rectangle([x, 92, min(x + 59, 764), 138], fill=cor)
        d.pieslice([x, 122, min(x + 59, 764), 162], 0, 180, fill=cor)
    # vidro da vitrine com reflexo
    d.rectangle([84, 168, 736, 352], fill=(223, 233, 228), outline=(107, 68, 35), width=7)
    d.polygon([(180, 352), (330, 168), (420, 168), (270, 352)], fill=(244, 248, 242))
    d.polygon([(470, 352), (580, 168), (620, 168), (510, 352)], fill=(238, 245, 240))
    # prateleira e produtos com etiquetas penduradas
    d.rectangle([96, 316, 724, 330], fill=(138, 90, 46))
    balanco = math.sin(t * math.pi * 2)
    for i, (nome, preco, margem, selo) in enumerate(PRODUTOS):
        cx = 158 + i * 128
        d.rounded_rectangle([cx - 52, 196, cx + 52, 268], 8, fill=(255, 253, 244),
                            outline=(201, 177, 138), width=2)
        d.text((cx, 226), nome, font=fonte(16, True), fill=(74, 44, 20), anchor="mm")
        if selo:
            texto, cor = selo
            d.rectangle([cx - 52, 184, cx - 52 + 10 + len(texto) * 8, 204], fill=cor)
            d.text((cx - 47, 194), texto, font=fonte(11, True), fill=(255, 255, 255), anchor="lm")
        # barbante + etiqueta balançando
        angulo = balanco * (5 if i % 2 == 0 else -5)
        etq = etiqueta(preco, margem).rotate(angulo, expand=True, resample=Image.BICUBIC)
        desloc = int(balanco * (4 if i % 2 == 0 else -4))
        d.line([cx, 268, cx + desloc, 282], fill=(138, 106, 74), width=2)
        img.paste(etq, (cx - etq.width // 2 + desloc, 280), etq)
    d = ImageDraw.Draw(img)
    # placa ABERTO balançando
    placa = Image.new("RGBA", (128, 44), (0, 0, 0, 0))
    pd = ImageDraw.Draw(placa)
    pd.rounded_rectangle([2, 2, 126, 42], 5, fill=(253, 248, 234, 255),
                         outline=(107, 68, 35, 255), width=3)
    pd.text((64, 22), "ABERTO", font=fonte(19, True), fill=(46, 107, 70, 255), anchor="mm")
    placa = placa.rotate(balanco * 4, expand=True, resample=Image.BICUBIC)
    img.paste(placa, (346, 154), placa)
    d = ImageDraw.Draw(img)
    # balcão de madeira com o caixa do dia
    d.rectangle([56, 366, 764, 438], fill=(138, 90, 46))
    d.rectangle([56, 366, 764, 378], fill=(107, 68, 35))
    for x in range(166, 764, 110):
        d.line([x, 378, x, 438], fill=(125, 81, 40), width=3)
    d.text((410, 398), "Hoje: 6 vendas · faturamento R$ 679,00 · ticket médio R$ 113,17",
           font=fonte(18, True), fill=(253, 243, 221), anchor="mm")
    d.text((410, 424), "3 alertas de estoque · 3 clientes recorrentes · 127.0.0.1:5020",
           font=fonte(13), fill=(229, 207, 159), anchor="mm")
    return img


def main():
    os.makedirs(os.path.join(ROOT, "assets"), exist_ok=True)
    cena(0.25).save(os.path.join(ROOT, "assets", "print.png"))
    quadros = [cena(i / 11) for i in range(12)]
    quadros[0].save(os.path.join(ROOT, "assets", "demo.gif"), save_all=True,
                    append_images=quadros[1:], duration=140, loop=0)
    print("assets gerados: print.png, demo.gif (12 quadros)")


if __name__ == "__main__":
    main()
