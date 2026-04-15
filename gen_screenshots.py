#!/usr/bin/env python3
"""
Gerador de screenshots mockup — FlashCards Saúde
Tema: Dark com cyan (#06B6D4) e roxo (#7C3AED)
Gera 6 smartphone (1080x1920) + 6 tablet (1600x2560)
"""

from PIL import Image, ImageDraw, ImageFont, ImageFilter
import os, math, textwrap

# ─── Tema ───────────────────────────────────────────────────────────────────
BG         = (13, 13, 13)
SURFACE    = (26, 26, 26)
SURFACE2   = (34, 34, 34)
BORDER     = (42, 42, 42)
NEON       = (6, 182, 212)
PURPLE     = (124, 58, 237)
PURPLE_LT  = (167, 139, 250)
CARD_F     = (10, 26, 28)
CARD_B     = (19, 13, 31)
RED        = (255, 68, 68)
GOLD       = (255, 215, 0)
TEXT       = (232, 232, 232)
TEXT_DIM   = (153, 153, 153)
TEXT_MUTED = (85, 85, 85)
WHITE      = (255, 255, 255)
BLACK      = (0, 0, 0)

def alpha_blend(base, color, alpha):
    """Mistura uma cor sobre base usando alpha 0-255."""
    r = int(base[0] * (255 - alpha) / 255 + color[0] * alpha / 255)
    g = int(base[1] * (255 - alpha) / 255 + color[1] * alpha / 255)
    b = int(base[2] * (255 - alpha) / 255 + color[2] * alpha / 255)
    return (r, g, b)

def neon_dim(alpha=31):  return (*NEON,   alpha)
def neon_brd(alpha=77):  return (*NEON,   alpha)
def prpl_dim(alpha=38):  return (*PURPLE, alpha)
def prpl_brd(alpha=89):  return (*PURPLE_LT, alpha)

# ─── Fontes ─────────────────────────────────────────────────────────────────
FONT_DIR = r"C:\Windows\Fonts"
_FONT_CACHE = {}

def F(size, bold=False):
    key = (size, bold)
    if key in _FONT_CACHE:
        return _FONT_CACHE[key]
    candidates = (
        ["segoeuib.ttf", "arialbd.ttf", "verdanab.ttf"] if bold
        else ["segoeui.ttf", "arial.ttf", "verdana.ttf"]
    )
    font = None
    for name in candidates:
        path = os.path.join(FONT_DIR, name)
        if os.path.exists(path):
            try:
                font = ImageFont.truetype(path, size)
                break
            except Exception:
                pass
    if font is None:
        font = ImageFont.load_default()
    _FONT_CACHE[key] = font
    return font

def FE(size):
    """Fonte de emoji (Segoe UI Emoji — monochrome outline)."""
    key = ('emoji', size)
    if key in _FONT_CACHE:
        return _FONT_CACHE[key]
    path = os.path.join(FONT_DIR, 'seguiemj.ttf')
    try:
        font = ImageFont.truetype(path, size)
    except Exception:
        font = F(size)
    _FONT_CACHE[key] = font
    return font

# ─── Helpers ────────────────────────────────────────────────────────────────
def text_w(draw, text, font):
    bb = draw.textbbox((0, 0), text, font=font)
    return bb[2] - bb[0]

def text_h(draw, text, font):
    bb = draw.textbbox((0, 0), text, font=font)
    return bb[3] - bb[1]

def draw_rrect(draw, x1, y1, x2, y2, r, fill=None, outline=None, outline_w=2):
    """Desenha retângulo arredondado (RGBA ou RGB)."""
    draw.rounded_rectangle([x1, y1, x2, y2], radius=r, fill=fill, outline=outline, width=outline_w)

def draw_rrect_img(img, x1, y1, x2, y2, r, fill_rgba, outline_rgba=None, outline_w=2):
    """
    Desenha retângulo arredondado com suporte a RGBA (alpha) sobre img RGB.
    Usa layer RGBA separada + paste com máscara.
    """
    layer = Image.new('RGBA', img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    d.rounded_rectangle([x1, y1, x2, y2], radius=r, fill=fill_rgba)
    if outline_rgba:
        d.rounded_rectangle([x1, y1, x2, y2], radius=r, outline=outline_rgba, width=outline_w)
    img_rgba = img.convert('RGBA')
    img_rgba = Image.alpha_composite(img_rgba, layer)
    return img_rgba.convert('RGB')

def center_text(draw, text, y, W, font, color):
    w = text_w(draw, text, font)
    draw.text(((W - w) / 2, y), text, font=font, fill=color)

def draw_status_bar(draw, W, scale=1.0):
    """Barra de status: 9:41 esquerda, bateria/wifi direita."""
    bar_h = int(52 * scale)
    # Fundo
    draw.rectangle([0, 0, W, bar_h], fill=BG)
    # Hora
    font_time = F(int(22 * scale), bold=True)
    draw.text((int(36 * scale), int(14 * scale)), "9:41", font=font_time, fill=TEXT)
    # Direita: bateria simples
    bx = W - int(36 * scale)
    by = int(18 * scale)
    bw = int(36 * scale)
    bh = int(18 * scale)
    # Body da bateria
    draw.rounded_rectangle([bx - bw, by, bx, by + bh], radius=3, outline=TEXT_DIM, width=2)
    # Terminal da bateria
    draw.rectangle([bx, by + int(bh * 0.3), bx + 4, by + int(bh * 0.7)], fill=TEXT_DIM)
    # Fill da bateria (80%)
    fill_w = int(bw * 0.78)
    draw.rounded_rectangle([bx - bw + 3, by + 3, bx - bw + 3 + fill_w, by + bh - 3], radius=2, fill=NEON)
    # Wifi (3 arcos simples)
    wx = bx - bw - int(44 * scale)
    wy = int(14 * scale)
    for i in range(3):
        r = int((4 + i * 5) * scale)
        draw.arc([wx - r, wy + int(15 * scale) - r, wx + r, wy + int(15 * scale) + r], 220, 320,
                 fill=TEXT_DIM if i < 2 else TEXT, width=int(2 * scale))
    return bar_h

def draw_module_card(img, draw, x, y, w, label, desc, count, accent, is_active=False, scale=1.0):
    """Desenha card de módulo."""
    pad = int(28 * scale)
    card_h = int(190 * scale)
    r = int(24 * scale)
    
    # Fundo + borda
    if is_active:
        img = draw_rrect_img(img, x, y, x + w, y + card_h, r,
                             (*accent, 28), (*accent, 70), int(2 * scale))
        draw = ImageDraw.Draw(img)
    else:
        draw_rrect(draw, x, y, x + w, y + card_h, r, fill=SURFACE, outline=BORDER, outline_w=int(2 * scale))
    
    # Pílula "MÓDULO"
    pill_y = y + int(24 * scale)
    pill_h = int(28 * scale)
    pill_text = "MÓDULO"
    font_pill = F(int(13 * scale), bold=True)
    tw = text_w(draw, pill_text, font_pill) + int(20 * scale)
    img = draw_rrect_img(img, x + pad, pill_y, x + pad + tw, pill_y + pill_h,
                         int(7 * scale), (*accent, 40), (*accent, 90), int(1 * scale))
    draw = ImageDraw.Draw(img)
    draw.text((x + pad + int(10 * scale), pill_y + int(6 * scale)), pill_text,
              font=font_pill, fill=accent)
    
    # Título
    font_title = F(int(26 * scale), bold=True)
    draw.text((x + pad, pill_y + pill_h + int(14 * scale)), label, font=font_title, fill=TEXT)
    
    # Descrição
    font_desc = F(int(16 * scale))
    draw.text((x + pad, pill_y + pill_h + int(48 * scale)), desc, font=font_desc, fill=TEXT_DIM)
    
    # Rodapé: contagem + botão
    btn_y = y + card_h - int(52 * scale)
    font_count = F(int(15 * scale))
    draw.text((x + pad, btn_y + int(10 * scale)), count, font=font_count, fill=TEXT_MUTED)
    
    # Botão "Estudar →"
    btn_text = "Estudar  →"
    font_btn = F(int(15 * scale), bold=True)
    btw = text_w(draw, btn_text, font_btn) + int(28 * scale)
    btn_x = x + w - pad - btw
    img = draw_rrect_img(img, btn_x, btn_y + int(3 * scale), btn_x + btw, btn_y + int(38 * scale),
                         int(8 * scale), (*accent, 40), (*accent, 90), int(1 * scale))
    draw = ImageDraw.Draw(img)
    draw.text((btn_x + int(14 * scale), btn_y + int(10 * scale)), btn_text,
              font=font_btn, fill=accent)
    
    return img, draw, y + card_h

def draw_header(draw, W, module_name, streak_n, scale=1.0):
    """Cabeçalho: chama_streak | nome_modulo | ícone filtro."""
    header_h = int(72 * scale)
    pad = int(24 * scale)

    # Streak: fogo + número (emoji font + texto normal)
    font_emoji = FE(int(22 * scale))
    font_streak = F(int(20 * scale), bold=True)
    draw.text((pad, int(12 * scale)), "🔥", font=font_emoji, fill=GOLD)
    draw.text((pad + int(32 * scale), int(14 * scale)), str(streak_n), font=font_streak, fill=GOLD)

    # Nome do módulo (centro)
    font_mod = F(int(18 * scale), bold=True)
    mw = text_w(draw, module_name, font_mod)
    max_w = W - int(200 * scale)
    if mw > max_w:
        module_name = module_name[:20] + "…"
        mw = text_w(draw, module_name, font_mod)
    cx = (W - mw) / 2
    draw.text((cx, int(14 * scale)), module_name, font=font_mod, fill=TEXT)
    draw.text((cx + mw + int(6 * scale), int(16 * scale)), "▾", font=font_mod, fill=TEXT_DIM)

    # Ícone de filtro (direita) — apenas texto legível
    font_filter = F(int(16 * scale))
    filter_lbl = "Filtrar"
    flw = text_w(draw, filter_lbl, font_filter)
    draw.text((W - pad - flw, int(16 * scale)), filter_lbl, font=font_filter, fill=TEXT_DIM)

    return header_h

def draw_progress_bar(draw, W, remaining, total, scale=1.0):
    """Barra de progresso do deck."""
    done    = total - remaining
    pct     = done / total if total > 0 else 0
    pad     = int(24 * scale)
    bar_y   = 0
    row_h   = int(84 * scale)
    bar_h   = int(6 * scale)
    track_y = row_h - int(20 * scale)

    font_big  = F(int(40 * scale), bold=True)
    font_sm   = F(int(14 * scale))
    font_pct  = F(int(22 * scale), bold=True)

    # Número grande: restantes
    draw.text((pad, bar_y + int(4 * scale)), str(remaining), font=font_big, fill=TEXT)
    draw.text((pad, bar_y + int(50 * scale)), "cards restantes", font=font_sm, fill=TEXT_MUTED)
    
    # Direita: concluídos + %
    pct_text = f"{round(pct * 100)}%"
    pwt = text_w(draw, pct_text, font_pct)
    draw.text((W - pad - pwt, bar_y + int(4 * scale)), pct_text, font=font_pct, fill=NEON)
    done_text = f"{done} concluídos"
    dwt = text_w(draw, done_text, font_sm)
    draw.text((W - pad - dwt, bar_y + int(42 * scale)), done_text, font=font_sm, fill=TEXT_DIM)
    
    # Track / fill
    track_x1 = pad
    track_x2 = W - pad
    draw.rounded_rectangle([track_x1, track_y, track_x2, track_y + bar_h],
                            radius=int(bar_h / 2), fill=SURFACE2)
    fill_x2 = int(track_x1 + (track_x2 - track_x1) * pct)
    if fill_x2 > track_x1:
        draw.rounded_rectangle([track_x1, track_y, fill_x2, track_y + bar_h],
                                radius=int(bar_h / 2), fill=NEON)
    return row_h

def draw_flashcard(img, draw, cx, cy, card_w, card_h, card, side='front', scale=1.0):
    """
    Desenha card de flashcard (frente ou verso).
    cx, cy = centro do card.
    Retorna img, draw
    """
    x1 = cx - card_w // 2
    y1 = cy - card_h // 2
    x2 = x1 + card_w
    y2 = y1 + card_h
    r  = int(28 * scale)

    diff = card.get('dificuldade', 'Fácil')
    diff_colors = {'Fácil': NEON, 'Médio': GOLD, 'Difícil': RED}
    diff_color = diff_colors.get(diff, NEON)

    if side == 'front':
        bg    = CARD_F
        border_color = (*NEON, 90)
        icon_bg = (*NEON, 31)
        icon_c  = NEON
        label   = "TERMO"
        label_c = NEON
        content = card['frente']
        hint    = "Toque para revelar  ↑"
        card_num = f"{card.get('num', 4)} / {card.get('total', 50)}"
    else:
        bg    = CARD_B
        border_color = (*PURPLE_LT, 100)
        icon_bg = (*PURPLE, 50)
        icon_c  = PURPLE_LT
        label   = "DEFINIÇÃO"
        label_c = PURPLE_LT
        content = card['verso']
        hint    = "←  Revisar    ·    Já sei  →"
        card_num = f"{card.get('num', 4)} / {card.get('total', 50)}"

    # Fundo do card
    img = draw_rrect_img(img, x1, y1, x2, y2, r, (*bg, 255), border_color, int(2 * scale))
    draw = ImageDraw.Draw(img)

    pad = int(28 * scale)

    # Badge de dificuldade (top-left)
    font_badge = F(int(13 * scale), bold=True)
    badge_text = diff
    bw = text_w(draw, badge_text, font_badge) + int(20 * scale)
    bh = int(28 * scale)
    b_x1 = x1 + pad
    b_y1 = y1 + pad
    img = draw_rrect_img(img, b_x1, b_y1, b_x1 + bw, b_y1 + bh,
                         int(6 * scale), (*diff_color, 28), (*diff_color, 90), int(1 * scale))
    draw = ImageDraw.Draw(img)
    draw.text((b_x1 + int(10 * scale), b_y1 + int(7 * scale)), badge_text, font=font_badge, fill=diff_color)

    # ── Centralizar conteúdo verticalmente na área útil do card ──────────────
    content_top    = b_y1 + bh + int(18 * scale)
    footer_reserve = int(48 * scale)
    content_bottom = y2 - footer_reserve
    usable_h = content_bottom - content_top

    icon_r       = int(44 * scale)
    icon_cx      = (x1 + x2) // 2
    font_label_s = F(int(13 * scale), bold=True)
    font_content = F(int(22 * scale) if side == 'front' else int(17 * scale))
    max_chars    = max(25, int(38 * (1080 / max(card_w, 1))))
    lines        = textwrap.wrap(content, width=max_chars)[:5]
    line_h       = font_content.size + int(10 * scale)
    content_block_h = (
        icon_r * 2 +
        int(16 * scale) +
        int(20 * scale) +
        int(16 * scale) +
        len(lines) * line_h +
        (int(30 * scale) if side == 'front' else 0)
    )
    icon_cy = content_top + max(0, (usable_h - content_block_h) // 2) + icon_r

    # Ícone círculo
    img = draw_rrect_img(img, icon_cx - icon_r, icon_cy - icon_r,
                         icon_cx + icon_r, icon_cy + icon_r,
                         icon_r, (*icon_c, 28))
    draw = ImageDraw.Draw(img)
    sym      = "📖" if side == 'front' else "🧠"
    font_sym = FE(int(32 * scale))
    sw       = text_w(draw, sym, font_sym)
    sh       = text_h(draw, sym, font_sym)
    draw.text((icon_cx - sw // 2, icon_cy - sh // 2), sym, font=font_sym, fill=icon_c)

    # Label (TERMO / DEFINIÇÃO)
    label_y = icon_cy + icon_r + int(16 * scale)
    lw = text_w(draw, label, font_label_s)
    draw.text(((x1 + x2 - lw) / 2, label_y), label, font=font_label_s, fill=label_c)

    # Linhas de conteúdo
    content_y = label_y + int(20 * scale) + int(16 * scale)
    for line in lines:
        lw2    = text_w(draw, line, font_content)
        x_line = (x1 + x2 - lw2) / 2
        draw.text((x_line, content_y), line, font=font_content,
                  fill=TEXT if side == 'front' else TEXT_DIM)
        content_y += line_h

    # Matéria (só frente)
    if side == 'front':
        mat_text = card.get('materia', '')
        if mat_text:
            font_mat = F(int(13 * scale))
            mw       = text_w(draw, mat_text, font_mat)
            draw.text(((x1 + x2 - mw) / 2, content_y + int(12 * scale)),
                      mat_text, font=font_mat, fill=TEXT_MUTED)

    # Rodapé: hint + contador
    font_hint = F(int(13 * scale))
    font_cnt  = F(int(13 * scale), bold=True)
    hint_y    = y2 - int(36 * scale)
    draw.text((x1 + pad, hint_y), hint, font=font_hint, fill=TEXT_MUTED)
    cnw = text_w(draw, card_num, font_cnt)
    draw.text((x2 - pad - cnw, hint_y), card_num, font=font_cnt, fill=TEXT_DIM)

    return img, draw

def draw_action_bar(draw, W, y, scale=1.0):
    """Barra de ações: [Revisar] [Já Sei]."""
    bar_h = int(110 * scale)
    pad   = int(24 * scale)
    gap   = int(16 * scale)
    btn_h = int(58 * scale)
    btn_y = y + int(26 * scale)
    btn_w = (W - pad * 2 - gap) // 2

    # Handle drag
    pill_w = int(50 * scale)
    pill_h = int(5 * scale)
    cx = W // 2
    draw.rounded_rectangle([cx - pill_w // 2, y + int(10 * scale),
                             cx + pill_w // 2, y + int(10 * scale) + pill_h],
                            radius=2, fill=SURFACE2)
    
    font_label = F(int(18 * scale), bold=True)
    font_hint_sm = F(int(12 * scale))
    
    hint = "← deslize o card →  ou toque aqui"
    hw = text_w(draw, hint, font_hint_sm)
    draw.text(((W - hw) / 2, y + int(18 * scale)), hint, font=font_hint_sm, fill=TEXT_MUTED)

    # Botão Revisar
    bx1 = pad
    draw.rounded_rectangle([bx1, btn_y, bx1 + btn_w, btn_y + btn_h],
                            radius=int(16 * scale), fill=SURFACE, outline=(*RED, 160), width=int(2 * scale))
    txt = "✗  Revisar"
    tw = text_w(draw, txt, font_label)
    draw.text((bx1 + (btn_w - tw) / 2, btn_y + (btn_h - font_label.size) / 2),
              txt, font=font_label, fill=RED)

    # Botão Já Sei
    bx2 = W - pad - btn_w
    draw.rounded_rectangle([bx2, btn_y, bx2 + btn_w, btn_y + btn_h],
                            radius=int(16 * scale), fill=SURFACE, outline=(*NEON, 160), width=int(2 * scale))
    txt2 = "✓  Já Sei"
    tw2 = text_w(draw, txt2, font_label)
    draw.text((bx2 + (btn_w - tw2) / 2, btn_y + (btn_h - font_label.size) / 2),
              txt2, font=font_label, fill=NEON)

    return bar_h

def draw_filter_stats(draw, W, total, done, scale=1.0):
    """Barra de chips de stats: total | concluídos | revisar."""
    pad  = int(24 * scale)
    h    = int(52 * scale)
    font = F(int(13 * scale), bold=True)

    chips = [
        (f"  {total} cards  ",   TEXT_DIM, SURFACE2, BORDER),
        (f"  ✓ {done} sabia  ",  NEON,     alpha_blend(SURFACE2, NEON, 20),  alpha_blend(BORDER, NEON, 80)),
        (f"  ↺ {total-done} revisar  ", RED, alpha_blend(SURFACE2, RED, 20), alpha_blend(BORDER, RED, 80)),
    ]
    cx = pad
    for text, tc, bg, brd in chips:
        tw = text_w(draw, text, font)
        bx1 = cx
        bx2 = cx + tw + int(4 * scale)
        draw.rounded_rectangle([bx1, int(10 * scale), bx2, int(10 * scale) + int(32 * scale)],
                                radius=int(8 * scale), fill=bg, outline=brd, width=1)
        draw.text((bx1, int(19 * scale)), text, font=font, fill=tc)
        cx = bx2 + int(10 * scale)
    return h

# ──────────────────────────────────────────────────────────────────────────────
#  TELA 1 — Seletor de Módulo
# ──────────────────────────────────────────────────────────────────────────────
def screen_module_selector(W, H, scale=1.0):
    img  = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(img)

    y = draw_status_bar(draw, W, scale)

    # Glow cyan no canto superior-direito
    glow_layer = Image.new('RGBA', (W, H), (0,0,0,0))
    gd = ImageDraw.Draw(glow_layer)
    for i in range(7):
        a = max(0, 22 - i * 3)
        r = int((180 + i * 70) * scale)
        gd.ellipse([W - r, y - r // 2, W + r, y + r], fill=(*NEON, a))
    img = Image.alpha_composite(img.convert('RGBA'), glow_layer).convert('RGB')
    draw = ImageDraw.Draw(img)

    pad = int(24 * scale)
    y  += int(40 * scale)

    # ── Logo FLASHCARDS ──────────────────────────────────────────────────────
    font_flash = F(int(44 * scale), bold=True)
    flash_text = "FLASH"
    cards_text = "CARDS"
    fw = text_w(draw, flash_text, font_flash)
    draw.text((pad, y), flash_text, font=font_flash, fill=NEON)
    draw.text((pad + fw, y), cards_text, font=font_flash, fill=TEXT)

    # Tagline
    y += int(62 * scale)
    font_sub = F(int(16 * scale))
    draw.text((pad, y), "Escolha o módulo para estudar", font=font_sub, fill=TEXT_MUTED)

    # ── Stats row: 1000 cards, 2 módulos, 40 matérias ────────────────────────
    y += int(38 * scale)
    stat_items = [("1000", "flashcards"), ("2", "módulos"), ("40+", "matérias")]
    font_stat_n = F(int(22 * scale), bold=True)
    font_stat_l = F(int(13 * scale))
    col_w = (W - pad * 2) // 3
    for i, (n, l) in enumerate(stat_items):
        cx_col = pad + i * col_w + col_w // 2
        nw = text_w(draw, n, font_stat_n)
        lw = text_w(draw, l, font_stat_l)
        draw.text((cx_col - nw // 2, y), n, font=font_stat_n, fill=NEON if i == 0 else PURPLE_LT if i == 2 else TEXT)
        draw.text((cx_col - lw // 2, y + int(30 * scale)), l, font=font_stat_l, fill=TEXT_MUTED)
        if i < 2:  # divisor
            lx = pad + (i + 1) * col_w
            draw.line([lx, y, lx, y + int(50 * scale)], fill=BORDER, width=1)

    y += int(68 * scale)
    draw.line([pad, y, W - pad, y], fill=BORDER, width=1)
    y += int(28 * scale)

    # ── Cards de módulo ──────────────────────────────────────────────────────
    modules = [
        dict(label="Enfermagem", desc="Concursos PSF, EBSERH, HU e hospitais",
             count="500 cards", accent=NEON,
             chips=["Cardiologia", "UTI", "Pediatria", "Urgência", "Farmacologia"]),
        dict(label="Medicina",   desc="Residência médica e concursos de saúde",
             count="500 cards", accent=PURPLE_LT,
             chips=["Clínica Médica", "Cirurgia", "Pediatria", "Gineco", "Psiquiatria"]),
    ]

    for mod in modules:
        card_h_mod = int(220 * scale)
        r = int(20 * scale)
        accent = mod['accent']

        # Fundo do card
        img = draw_rrect_img(img, pad, y, W - pad, y + card_h_mod,
                             r, (*SURFACE, 255), (*BORDER, 255), int(2 * scale))
        draw = ImageDraw.Draw(img)

        # Borda colorida esquerda
        draw.rounded_rectangle([pad, y, pad + int(4 * scale), y + card_h_mod],
                                radius=r, fill=accent)

        inner_x = pad + int(22 * scale)
        inner_y = y + int(20 * scale)

        # Pílula MÓDULO
        font_pill2 = F(int(12 * scale), bold=True)
        pill_txt = "MÓDULO"
        pw = text_w(draw, pill_txt, font_pill2) + int(16 * scale)
        ph = int(24 * scale)
        img = draw_rrect_img(img, inner_x, inner_y, inner_x + pw, inner_y + ph,
                             int(6 * scale), (*accent, 35), (*accent, 100), 1)
        draw = ImageDraw.Draw(img)
        draw.text((inner_x + int(8 * scale), inner_y + int(5 * scale)), pill_txt,
                  font=font_pill2, fill=accent)

        # Título
        font_t2 = F(int(24 * scale), bold=True)
        draw.text((inner_x, inner_y + ph + int(10 * scale)), mod['label'],
                  font=font_t2, fill=TEXT)

        # Descrição
        font_d2 = F(int(14 * scale))
        draw.text((inner_x, inner_y + ph + int(44 * scale)), mod['desc'],
                  font=font_d2, fill=TEXT_DIM)

        # Chips de sub-matérias
        cy_chip = inner_y + ph + int(80 * scale)
        font_chip3 = F(int(12 * scale))
        cx_chip2 = inner_x
        for chip in mod['chips']:
            cw3 = text_w(draw, chip, font_chip3) + int(16 * scale)
            ch3 = int(24 * scale)
            if cx_chip2 + cw3 > W - pad - int(20 * scale):
                break
            img = draw_rrect_img(img, cx_chip2, cy_chip, cx_chip2 + cw3, cy_chip + ch3,
                                 int(6 * scale), (*accent, 18), (*accent, 60), 1)
            draw = ImageDraw.Draw(img)
            draw.text((cx_chip2 + int(8 * scale), cy_chip + int(5 * scale)), chip,
                      font=font_chip3, fill=accent)
            cx_chip2 += cw3 + int(8 * scale)

        # Botão Estudar →
        btn_txt = "Estudar  →"
        font_btn3 = F(int(15 * scale), bold=True)
        btw3 = text_w(draw, btn_txt, font_btn3) + int(24 * scale)
        bx = W - pad - int(20 * scale) - btw3
        by2 = y + card_h_mod - int(48 * scale)
        img = draw_rrect_img(img, bx, by2, bx + btw3, by2 + int(36 * scale),
                             int(8 * scale), (*accent, 35), (*accent, 100), 1)
        draw = ImageDraw.Draw(img)
        draw.text((bx + int(12 * scale), by2 + int(8 * scale)), btn_txt,
                  font=font_btn3, fill=accent)

        # Contagem
        font_cnt2 = F(int(13 * scale))
        draw.text((inner_x, by2 + int(10 * scale)), mod['count'],
                  font=font_cnt2, fill=TEXT_MUTED)

        y += card_h_mod + int(16 * scale)

    # ── Separador + seção Recursos ────────────────────────────────────────────
    y += int(24 * scale)
    draw.line([pad, y, W - pad, y], fill=BORDER, width=1)
    y += int(22 * scale)
    font_sec = F(int(13 * scale), bold=True)
    draw.text((pad, y), "RECURSOS", font=font_sec, fill=TEXT_MUTED)
    y += int(28 * scale)

    benefits = [
        ("📖", "Flashcard flip interativo com animação"),
        ("📊", "Progresso salvo automaticamente"),
        ("🔍", "Filtre por matéria e dificuldade"),
        ("🏆", "Modo simulado cronometrado"),
        ("✏",  "Cards personalizados"),
        ("🔥", "Streak diário para manter foco"),
    ]
    font_bfen  = FE(int(20 * scale))
    font_bftxt = F(int(16 * scale))
    row_bh = int(46 * scale)
    for emoji_c, btext in benefits:
        if y + row_bh > H - int(24 * scale):
            break
        img = draw_rrect_img(img, pad, y, W - pad, y + row_bh - int(4 * scale),
                             int(8 * scale), (*SURFACE, 255), (*BORDER, 120), 1)
        draw = ImageDraw.Draw(img)
        draw.text((pad + int(12 * scale), y + int(8 * scale)), emoji_c, font=font_bfen, fill=NEON)
        draw.text((pad + int(46 * scale), y + int(11 * scale)), btext, font=font_bftxt, fill=TEXT_DIM)
        y += row_bh

    return img

# ──────────────────────────────────────────────────────────────────────────────
#  TELA 2 — Flashcard (Frente)
# ──────────────────────────────────────────────────────────────────────────────
def screen_card_front(W, H, scale=1.0):
    img  = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(img)

    y = draw_status_bar(draw, W, scale)

    # Header
    h = draw_header(draw, W, "Enfermagem — Cardiologia", 7, scale)
    y_h = y + h
    draw = ImageDraw.Draw(img)

    # Separador
    draw.line([0, y_h, W, y_h], fill=BORDER, width=1)
    y_h += 1

    # Stats chips
    y_chips = y_h
    draw2_area = img.crop((0, y_chips, W, y_chips + int(52 * scale)))
    draw_tmp = ImageDraw.Draw(draw2_area)
    draw_filter_stats(draw_tmp, W, 50, 3, scale)
    img.paste(draw2_area, (0, y_chips))
    draw = ImageDraw.Draw(img)

    y_progress = y_chips + int(52 * scale)
    draw.line([0, y_progress, W, y_progress], fill=BORDER, width=1)
    y_progress += 1

    # Barra de progresso
    prog_area = img.crop((0, y_progress, W, y_progress + int(84 * scale)))
    prog_draw = ImageDraw.Draw(prog_area)
    draw_progress_bar(prog_draw, W, 47, 50, scale)
    img.paste(prog_area, (0, y_progress))
    draw = ImageDraw.Draw(img)
    y_after_prog = y_progress + int(84 * scale)

    draw.line([0, y_after_prog, W, y_after_prog], fill=BORDER, width=1)

    # Card — centralizado entre o header e a action bar
    card_w  = W - int(48 * scale)
    ab_y    = H - int(120 * scale)
    zone_h  = ab_y - y_after_prog - int(16 * scale)
    card_h  = int(zone_h - int(32 * scale))
    card_cy = y_after_prog + int(16 * scale) + card_h // 2
    card_cx = W // 2

    card = {
        'frente': 'Quais os principais sinais de Insuficiência Cardíaca Congestiva (ICC)?',
        'verso':  'Dispneia em repouso/esforço, ortopneia, DPN, edema MMII, turgor jugular elevado,\nestertoração pulmonar, B3 (galope), fadiga, ganho de peso rápido.',
        'dificuldade': 'Fácil',
        'materia': 'Enfermagem em Cardiologia',
        'num': 4, 'total': 50,
    }
    img, draw = draw_flashcard(img, draw, card_cx, card_cy, card_w, card_h, card, 'front', scale)

    # Action bar
    draw.rectangle([0, ab_y, W, H], fill=BG)
    draw_action_bar(draw, W, ab_y, scale)

    return img

# ──────────────────────────────────────────────────────────────────────────────
#  TELA 3 — Flashcard (Verso / Resposta)
# ──────────────────────────────────────────────────────────────────────────────
def screen_card_back(W, H, scale=1.0):
    img  = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(img)

    y = draw_status_bar(draw, W, scale)

    h = draw_header(draw, W, "Enfermagem — Farmacologia", 12, scale)
    y_h = y + h
    draw.line([0, y_h, W, y_h], fill=BORDER, width=1)
    y_h += 1

    y_chips = y_h
    draw2_area = img.crop((0, y_chips, W, y_chips + int(52 * scale)))
    draw_tmp = ImageDraw.Draw(draw2_area)
    draw_filter_stats(draw_tmp, W, 50, 18, scale)
    img.paste(draw2_area, (0, y_chips))
    draw = ImageDraw.Draw(img)

    y_progress = y_chips + int(52 * scale)
    draw.line([0, y_progress, W, y_progress], fill=BORDER, width=1)
    y_progress += 1

    prog_area = img.crop((0, y_progress, W, y_progress + int(84 * scale)))
    prog_draw = ImageDraw.Draw(prog_area)
    draw_progress_bar(prog_draw, W, 32, 50, scale)
    img.paste(prog_area, (0, y_progress))
    draw = ImageDraw.Draw(img)
    y_after_prog = y_progress + int(84 * scale)
    draw.line([0, y_after_prog, W, y_after_prog], fill=BORDER, width=1)

    card_w  = W - int(48 * scale)
    ab_y    = H - int(120 * scale)
    zone_h  = ab_y - y_after_prog - int(16 * scale)
    card_h  = int(zone_h - int(32 * scale))
    card_cy = y_after_prog + int(16 * scale) + card_h // 2
    card_cx = W // 2

    card = {
        'frente': 'Qual a classificação dos antibióticos beta-lactâmicos?',
        'verso':  'Penicilinas (amoxicilina, ampicilina), Cefalosporinas (1ª a 5ª geração), Carbapenêmicos (imipenem, meropenem) e Monobactâmicos (aztreonam). Mecanismo: inibem a síntese da parede celular bacteriana.',
        'dificuldade': 'Médio',
        'materia': 'Farmacologia — Antibióticos',
        'num': 19, 'total': 50,
    }
    img, draw = draw_flashcard(img, draw, card_cx, card_cy, card_w, card_h, card, 'back', scale)

    draw.rectangle([0, ab_y, W, H], fill=BG)
    draw_action_bar(draw, W, ab_y, scale)

    return img

# ──────────────────────────────────────────────────────────────────────────────
#  TELA 4 — Modal de Filtros
# ──────────────────────────────────────────────────────────────────────────────
def screen_filter_modal(W, H, scale=1.0):
    # Fundo (tela de cards embaçada)
    base = screen_card_front(W, H, scale)
    overlay = Image.new('RGBA', (W, H), (0, 0, 0, 170))
    img = Image.alpha_composite(base.convert('RGBA'), overlay).convert('RGB')

    # Bottom sheet height
    sheet_h = int(H * 0.72)
    sheet_y = H - sheet_h
    r = int(28 * scale)

    draw = ImageDraw.Draw(img)
    draw.rounded_rectangle([0, sheet_y, W, H], radius=r, fill=SURFACE)
    draw.line([0, sheet_y, W, sheet_y], fill=BORDER, width=1)

    pad = int(24 * scale)

    # Drag handle
    pill_w = int(50 * scale)
    pill_h = int(5 * scale)
    cx = W // 2
    draw.rounded_rectangle([cx - pill_w // 2, sheet_y + int(12 * scale),
                             cx + pill_w // 2, sheet_y + int(12 * scale) + pill_h],
                            radius=2, fill=BORDER)

    # Título + Limpar + X
    y = sheet_y + int(30 * scale)
    font_title = F(int(22 * scale), bold=True)
    draw.text((pad, y), "Filtros", font=font_title, fill=TEXT)

    font_clear = F(int(17 * scale))
    cw = text_w(draw, "Limpar", font_clear)
    draw.text((W - pad - int(40 * scale) - cw - int(16 * scale), y + int(4 * scale)),
              "Limpar", font=font_clear, fill=NEON)

    # X button
    font_x = F(int(20 * scale), bold=True)
    draw.text((W - pad - int(26 * scale), y + int(2 * scale)), "✕", font=font_x, fill=TEXT_DIM)

    y += int(52 * scale)

    # Módulo ativo (chip especial no topo)
    font_group = F(int(12 * scale), bold=True)
    draw.text((pad, y), "MÓDULO", font=font_group, fill=TEXT_MUTED)
    y += int(26 * scale)

    mod_chips = ["↔ Todos", "Enfermagem", "Medicina"]
    for i, mc in enumerate(mod_chips):
        is_active = (i == 1)
        font_chip = F(int(15 * scale), bold=is_active)
        cw2 = text_w(draw, mc, font_chip) + int(28 * scale)
        ch  = int(36 * scale)
        bg  = alpha_blend(SURFACE, NEON, 25) if is_active else SURFACE2
        brd = (*NEON, 140) if is_active else BORDER
        img = draw_rrect_img(img, int(pad + i * (cw2 + int(10*scale))), y,
                             int(pad + i * (cw2 + int(10*scale)) + cw2), y + ch,
                             int(8 * scale), (*bg, 255), brd, 2)
        draw = ImageDraw.Draw(img)
        fc = NEON if is_active else TEXT_DIM
        draw.text((int(pad + i * (cw2 + int(10*scale)) + int(14*scale)), y + int(9*scale)),
                  mc, font=font_chip, fill=fc)

    y += int(54 * scale)

    # MATÉRIA chips
    font_group2 = F(int(12 * scale), bold=True)
    draw.text((pad, y), "MATÉRIA", font=font_group2, fill=TEXT_MUTED)
    y += int(26 * scale)

    materias = [
        ("Cardiologia",     True, NEON),
        ("Farmacologia",    False, None),
        ("UTI",             True, NEON),
        ("Urgência",        False, None),
        ("Pediatria",       False, None),
        ("Neurologia",      False, None),
        ("Saúde Mental",    False, None),
        ("Saúde Pública",   False, None),
        ("Geriatria",       False, None),
        ("Infectologia",    True, NEON),
        ("Oncologia",       False, None),
        ("Saúde da Mulher", False, None),
    ]

    font_chip2 = F(int(14 * scale))
    font_chip2b = F(int(14 * scale), bold=True)
    cx_chip = pad
    cy_chip = y
    row_h   = int(44 * scale)
    chip_h  = int(34 * scale)

    for mat, active, accent in materias:
        ac = accent if accent else NEON
        fc2 = F(int(14 * scale), bold=active)
        tw2 = text_w(draw, mat, fc2) + int(24 * scale)
        if cx_chip + tw2 > W - pad:
            cx_chip  = pad
            cy_chip += row_h
        bg2  = alpha_blend(SURFACE2, ac, 28) if active else SURFACE2
        brd2 = (*ac, 130) if active else BORDER
        img  = draw_rrect_img(img, cx_chip, cy_chip, cx_chip + tw2, cy_chip + chip_h,
                              int(8 * scale), (*bg2, 255), brd2, 1)
        draw = ImageDraw.Draw(img)
        draw.text((cx_chip + int(12 * scale), cy_chip + int(9 * scale)),
                  mat, font=fc2, fill=ac if active else TEXT_DIM)
        cx_chip += tw2 + int(10 * scale)

    # Botão Aplicar
    btn_y = H - int(88 * scale)
    btn_x1  = pad
    btn_x2  = W - pad
    btn_h2  = int(58 * scale)
    img = draw_rrect_img(img, btn_x1, btn_y, btn_x2, btn_y + btn_h2,
                         int(16 * scale), (*NEON, 255))
    draw = ImageDraw.Draw(img)
    font_btn = F(int(20 * scale), bold=True)
    btxt = "Aplicar Filtros"
    btw = text_w(draw, btxt, font_btn)
    draw.text(((W - btw) / 2, btn_y + int(16 * scale)), btxt, font=font_btn, fill=BG)

    return img

# ──────────────────────────────────────────────────────────────────────────────
#  TELA 5 — Bottom Sheet: Trocar Módulo
# ──────────────────────────────────────────────────────────────────────────────
def screen_module_picker(W, H, scale=1.0):
    base = screen_card_front(W, H, scale)
    overlay = Image.new('RGBA', (W, H), (0, 0, 0, 160))
    img = Image.alpha_composite(base.convert('RGBA'), overlay).convert('RGB')
    draw = ImageDraw.Draw(img)

    sheet_h = int(H * 0.52)
    sheet_y = H - sheet_h

    draw.rounded_rectangle([0, sheet_y, W, H], radius=int(28 * scale), fill=SURFACE)

    pad = int(24 * scale)
    cx = W // 2

    # Handle
    pill_w = int(50 * scale)
    pill_h = int(5 * scale)
    draw.rounded_rectangle([cx - pill_w // 2, sheet_y + int(12 * scale),
                             cx + pill_w // 2, sheet_y + int(12 * scale) + pill_h],
                            radius=2, fill=BORDER)

    # Título
    y = sheet_y + int(32 * scale)
    font_title = F(int(22 * scale), bold=True)
    draw.text((pad, y), "Trocar Módulo", font=font_title, fill=TEXT)
    font_x = F(int(20 * scale), bold=True)
    draw.text((W - pad - int(26 * scale), y + int(2 * scale)), "✕", font=font_x, fill=TEXT_DIM)

    y += int(52 * scale)

    mods = [
        dict(label="Enfermagem", desc="500 cards • Cardiologia, UTI, Pediatria…",
             accent=NEON, active=True),
        dict(label="Medicina",   desc="500 cards • Residência e Concursos",
             accent=PURPLE_LT, active=False),
    ]

    for mod in mods:
        accent = mod['accent']
        active = mod['active']
        row_h  = int(90 * scale)
        bg     = alpha_blend(SURFACE, accent, 18) if active else SURFACE
        brd    = (*accent, 90) if active else BORDER

        img = draw_rrect_img(img, pad, y, W - pad, y + row_h,
                             int(14 * scale), (*bg, 255), brd, int(2 * scale))
        draw = ImageDraw.Draw(img)

        # Dot colorido
        dot_r = int(6 * scale)
        dot_x = pad + int(20 * scale)
        dot_y = y + row_h // 2
        draw.ellipse([dot_x - dot_r, dot_y - dot_r, dot_x + dot_r, dot_y + dot_r], fill=accent)

        # Texto
        font_name = F(int(19 * scale), bold=True)
        font_desc2 = F(int(14 * scale))
        tx = dot_x + int(24 * scale)
        draw.text((tx, y + int(17 * scale)), mod['label'], font=font_name, fill=TEXT)
        draw.text((tx, y + int(46 * scale)), mod['desc'], font=font_desc2, fill=TEXT_DIM)

        # Badge direita
        badge_txt = "ATIVO" if active else "→"
        font_badge2 = F(int(13 * scale), bold=True)
        btw = text_w(draw, badge_txt, font_badge2)
        bx = W - pad - int(20 * scale) - btw
        draw.text((bx, y + (row_h - font_badge2.size) // 2), badge_txt,
                  font=font_badge2, fill=accent if active else TEXT_MUTED)

        y += row_h + int(12 * scale)

    return img

# ──────────────────────────────────────────────────────────────────────────────
#  TELA 6 — Deck Concluído / Estatísticas
# ──────────────────────────────────────────────────────────────────────────────
def screen_deck_complete(W, H, scale=1.0):
    img  = Image.new('RGB', (W, H), BG)
    draw = ImageDraw.Draw(img)

    y = draw_status_bar(draw, W, scale)

    h = draw_header(draw, W, "Enfermagem — Urgência e Emerg.", 25, scale)
    y_h = y + h
    draw.line([0, y_h, W, y_h], fill=BORDER, width=1)

    # Glow central
    glow = Image.new('RGBA', (W, H), (0,0,0,0))
    gd = ImageDraw.Draw(glow)
    for i in range(8):
        a = max(0, 22 - i * 3)
        r = int((100 + i * 80) * scale)
        gd.ellipse([W//2 - r, H//2 - r, W//2 + r, H//2 + r], fill=(*NEON, a))
    img = Image.alpha_composite(img.convert('RGBA'), glow).convert('RGB')
    draw = ImageDraw.Draw(img)

    cy = H // 2 - int(120 * scale)

    # Ícone (stack de cards estilizado)
    icon_y = cy
    icon_size = int(80 * scale)
    # Pilha de 3 cards
    for i in range(3):
        offset = (2 - i) * int(8 * scale)
        ix1 = W // 2 - icon_size // 2 + offset
        iy1 = icon_y - icon_size // 2 - offset
        ix2 = W // 2 + icon_size // 2 + offset
        iy2 = icon_y + icon_size // 2 - offset
        alpha_val = [40, 80, 200][i]
        img = draw_rrect_img(img, ix1, iy1, ix2, iy2, int(10 * scale),
                             (*NEON, alpha_val), (*NEON, 90), int(2 * scale))
    draw = ImageDraw.Draw(img)

    # Checkmark na frente
    font_check = F(int(44 * scale), bold=True)
    check = "✓"
    cw2 = text_w(draw, check, font_check)
    draw.text(((W - cw2) / 2, icon_y - int(36 * scale)), check, font=font_check, fill=NEON)

    # Textos
    y_text = icon_y + icon_size // 2 + int(42 * scale)
    font_big2 = F(int(26 * scale), bold=True)
    title = "Deck Concluído! 🎉"
    tw = text_w(draw, title, font_big2)
    draw.text(((W - tw) / 2, y_text), title, font=font_big2, fill=TEXT)

    y_text += int(44 * scale)
    font_sub2 = F(int(16 * scale))
    sub = "Você revisou todos os 50 cards deste módulo"
    sw = text_w(draw, sub, font_sub2)
    draw.text(((W - sw) / 2, y_text), sub, font=font_sub2, fill=TEXT_DIM)

    # Stats chips
    y_text += int(50 * scale)
    stats = [
        ("50 / 50", NEON),
        ("45  ✓ Sabia", NEON),
        ("5  ↺ Revisar", GOLD),
    ]
    font_stat = F(int(15 * scale), bold=True)
    chip_h2  = int(38 * scale)
    total_w  = sum(text_w(draw, t, font_stat) + int(32 * scale) + int(12 * scale) for t, _ in stats) - int(12 * scale)
    cx_s = (W - total_w) // 2
    for txt, color in stats:
        tw2 = text_w(draw, txt, font_stat) + int(32 * scale)
        img = draw_rrect_img(img, cx_s, y_text, cx_s + tw2, y_text + chip_h2,
                             int(10 * scale),
                             (*alpha_blend(SURFACE2, color, 28), 255), (*color, 100), 1)
        draw = ImageDraw.Draw(img)
        draw.text((cx_s + int(16 * scale), y_text + int(9 * scale)), txt, font=font_stat, fill=color)
        cx_s += tw2 + int(12 * scale)

    # Botão Reiniciar
    y_btn = y_text + chip_h2 + int(50 * scale)
    btn_x1 = int(W * 0.15)
    btn_x2 = int(W * 0.85)
    btn_bh  = int(62 * scale)
    img = draw_rrect_img(img, btn_x1, y_btn, btn_x2, y_btn + btn_bh,
                         int(18 * scale), (*NEON, 255))
    draw = ImageDraw.Draw(img)
    font_btn2 = F(int(20 * scale), bold=True)
    btxt = "Reiniciar Deck"
    btw2 = text_w(draw, btxt, font_btn2)
    draw.text(((W - btw2) / 2, y_btn + int(18 * scale)), btxt, font=font_btn2, fill=BG)

    return img

# ──────────────────────────────────────────────────────────────────────────────
#  VERSÃO TABLET — adapta layout para 1600x2560 (portrait) ou landscape
# ──────────────────────────────────────────────────────────────────────────────
def scale_for_tablet(W, H):
    """Calcula scale para telas de tablet (2560x1600 → portrait 1600x2560)."""
    base_phone_w = 1080
    return W / base_phone_w

# ──────────────────────────────────────────────────────────────────────────────
#  GERAÇÃO PRINCIPAL
# ──────────────────────────────────────────────────────────────────────────────
def generate_all(out_dir_phone, out_dir_tablet):
    os.makedirs(out_dir_phone,  exist_ok=True)
    os.makedirs(out_dir_tablet, exist_ok=True)

    screens = [
        ("screenshot-1.png", screen_module_selector, "Seletor de Módulo"),
        ("screenshot-2.png", screen_card_front,      "Flashcard — Frente"),
        ("screenshot-3.png", screen_card_back,       "Flashcard — Verso"),
        ("screenshot-4.png", screen_filter_modal,    "Modal de Filtros"),
        ("screenshot-5.png", screen_module_picker,   "Trocar Módulo"),
        ("screenshot-6.png", screen_deck_complete,   "Deck Concluído"),
    ]

    # — Smartphone 1080x1920 ——————————————————————————————————————————————
    W_phone, H_phone = 1080, 1920
    scale_phone = 1.0
    print("=== Gerando screenshots SMARTPHONE (1080x1920) ===")
    for filename, fn, desc in screens:
        print(f"  • {desc}…", end=" ", flush=True)
        img = fn(W_phone, H_phone, scale_phone)
        path = os.path.join(out_dir_phone, filename)
        img.save(path, "PNG", optimize=True)
        size_kb = os.path.getsize(path) // 1024
        print(f"OK ({size_kb} KB)")

    # — Tablet portrait 1600x2560 ——————————————————————————————————————————
    W_tab, H_tab = 1600, 2560
    scale_tab = scale_for_tablet(W_tab, H_tab)
    print(f"\n=== Gerando screenshots TABLET ({W_tab}x{H_tab}) ===")
    for filename, fn, desc in screens:
        print(f"  • {desc}…", end=" ", flush=True)
        img = fn(W_tab, H_tab, scale_tab)
        path = os.path.join(out_dir_tablet, filename)
        img.save(path, "PNG", optimize=True)
        size_kb = os.path.getsize(path) // 1024
        print(f"OK ({size_kb} KB)")

    print("\n✓ Geração concluída!")
    print(f"  Smartphone: {out_dir_phone}")
    print(f"  Tablet:     {out_dir_tablet}")

if __name__ == "__main__":
    base   = r"c:\Users\Pichau\app_tech\apps\flashcards-saude\assets\store"
    out_ph = os.path.join(base, "screenshots")
    out_tb = os.path.join(base, "screenshots-tablet")
    generate_all(out_ph, out_tb)
