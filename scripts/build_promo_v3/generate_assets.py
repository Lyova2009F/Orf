#!/usr/bin/env python3
"""Generate bold Acid-Volt brutalist poster PNG assets (1920x1080) for the 25s dynamic v3 Orfografika promo."""
import os
import re
import subprocess

OUT = os.environ.get("PROMO_V3_ASSETS", "/tmp/build_promo_v3/assets")
os.makedirs(OUT, exist_ok=True)

# Completely new typographic voice vs v1/v2
FONT_HERO = "/usr/share/fonts/truetype/noto/NotoSansDisplay-BoldItalic.ttf"
FONT_NARROW = "/usr/share/fonts/truetype/liberation/LiberationSansNarrow-BoldItalic.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
FONT_MONO = "/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-ExtraBold.ttf"

# Acid-Volt Brutalist Poster Palette
OBS = "#0B0B0F"       # Deep obsidian graphite
VOLT = "#D8FF2A"      # Electric acid volt
CORAL = "#FF2E4D"     # Laser coral / danger
PAPER = "#F4F3EE"     # Stark warm poster white
CYAN = "#00E5FF"      # Hyper cyan
MUTED = "#9CA3AF"


def run(cmd):
    subprocess.run(cmd, check=True)


def im_out(path):
    return f"PNG32:{path}"


def measure_width(text, font, pointsize):
    if not text:
        return 0
    res = subprocess.run(
        [
            "convert",
            "-font", font,
            "-pointsize", str(pointsize),
            f"label:{text}",
            "-format", "%w",
            "info:",
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    m = re.search(r"\d+", res.stdout)
    return int(m.group(0)) if m else 0


def add_rich_line(cmd, parts, font, pointsize, center_x, top_y, default_color=PAPER):
    """Draw a centered multi-color single line with exact pixel spacing."""
    widths = []
    for txt, _ in parts:
        if txt.startswith("__GAP__:"):
            widths.append(int(txt.split(":")[1]))
        else:
            widths.append(measure_width(txt, font, pointsize))
    total = sum(widths)
    cur_x = int(center_x - total // 2)
    cmd += ["-font", font, "-pointsize", str(pointsize), "-stroke", "none", "-gravity", "NorthWest"]
    for (txt, col), w in zip(parts, widths):
        if not txt.startswith("__GAP__:"):
            cmd += ["-fill", col or default_color, "-annotate", f"+{cur_x}+{top_y}", txt]
        cur_x += w
    return cur_x - int(center_x - total // 2)


def canvas(w, h, color="none"):
    return ["convert", "-size", f"{w}x{h}", f"xc:{color}"]


def add_vector_arrow(cmd, x1, y, x2, color, stroke_w=12, head=28):
    """Draw a razor-sharp vector arrow pointing right."""
    cmd += [
        "-stroke", color,
        "-strokewidth", str(stroke_w),
        "-fill", "none",
        "-draw", f"line {x1},{y} {x2 - head // 2},{y}",
        "-stroke", "none",
        "-fill", color,
        "-draw", f"polygon {x2},{y} {x2 - head},{y - head // 2 - 4} {x2 - head},{y + head // 2 + 4}",
    ]


def make_stripes_bg(path, base_col, stripe_col, stripe_w=64, period=128):
    """Seamless scrolling diagonal kinetic stripe pattern (2176x1080 for horizontal scroll)."""
    w, h = 2304, 1080
    cmd = canvas(w, h, base_col)
    cmd += ["-fill", stripe_col, "-stroke", "none"]
    for x in range(-h, w + h, period):
        cmd += ["-draw", f"polygon {x},0 {x + stripe_w},0 {x + stripe_w - h // 2},{h} {x - h // 2},{h}"]
    cmd.append(im_out(path))
    run(cmd)


def make_marquee_strip(path, text, bg_col, fg_col):
    """Seamless horizontal kinetic ticker bar (3840x52)."""
    full = (text + "   //   ") * 6
    cmd = canvas(3840, 52, bg_col)
    cmd += [
        "-font", FONT_MONO,
        "-pointsize", "24",
        "-fill", fg_col,
        "-stroke", "none",
        "-gravity", "West",
        "-annotate", "+20+0", full,
        im_out(path),
    ]
    run(cmd)


def make_cold_open():
    # Frame 1: "ЕГЭ" on stark obsidian with acid volt impact shadow
    cmd = canvas(1920, 1080, "none")
    cmd += [
        "-font", FONT_HERO, "-pointsize", "360", "-gravity", "Center", "-stroke", "none",
        "-fill", CORAL, "-annotate", "+18+22", "ЕГЭ",
        "-fill", VOLT, "-annotate", "+0+0", "ЕГЭ",
        "-font", FONT_MONO, "-pointsize", "34",
        "-fill", PAPER, "-gravity", "North", "-annotate", "+0+190",
        "РУССКИЙ ЯЗЫК  //  ОРФОГРАФИЯ  //  2026",
        "-fill", OBS, "-stroke", VOLT, "-strokewidth", "4",
        "-draw", "rectangle 610,775 1310,855",
        "-stroke", "none", "-fill", VOLT,
        "-gravity", "North", "-annotate", "+0+796",
        "ГОТОВЬСЯ НА МАКСИМУМ",
        im_out(f"{OUT}/c1_ege.png"),
    ]
    run(cmd)

    # Frame 2: "НЕ УГАДЫВАЙ!" on Laser Coral background
    cmd = canvas(1920, 1080, CORAL)
    cmd += [
        # Hard diagonal dark slab
        "-fill", OBS, "-stroke", "none",
        "-draw", "polygon 0,320 1920,220 1920,820 0,920",
        "-font", FONT_NARROW, "-pointsize", "235", "-gravity", "Center",
        "-fill", VOLT, "-annotate", "+10-16", "НЕ УГАДЫВАЙ!",
        "-fill", PAPER, "-annotate", "+0-26", "НЕ УГАДЫВАЙ!",
        "-font", FONT_MONO, "-pointsize", "36",
        "-fill", VOLT, "-gravity", "Center", "-annotate", "+0+140",
        "ПОНИМАЙ КАЖДОЕ ПРАВИЛО ЗА СЕКУНДЫ",
        im_out(f"{OUT}/c2_stop.png"),
    ]
    run(cmd)

    # Frame 3: "ОРФОГРАФИКА" on stark paper white flash
    cmd = canvas(1920, 1080, PAPER)
    cmd += [
        # Bold top & bottom ink bars
        "-fill", OBS, "-stroke", "none",
        "-draw", "rectangle 0,0 1920,28",
        "-draw", "rectangle 0,1052 1920,1080",
        # Brutalist volt offset box behind headline
        "-fill", VOLT, "-draw", "rectangle 160,310 1790,610",
        "-fill", OBS, "-draw", "rectangle 140,290 1770,590",
        "-font", FONT_HERO, "-pointsize", "188", "-gravity", "Center",
        "-fill", PAPER, "-annotate", "+0-100", "ОРФОГРАФИКА",
        "-fill", CORAL, "-draw", "rectangle 350,655 1570,745",
        "-font", FONT_MONO, "-pointsize", "38",
        "-fill", PAPER, "-gravity", "Center", "-annotate", "+0+160",
        "2 574 СЛОВА   //   ЗАДАНИЯ 4 И 9–15",
        im_out(f"{OUT}/c3_brand.png"),
    ]
    run(cmd)


def make_blitz_cards():
    """6 ultra-fast hard-cut word flash posters (0.40s each)."""
    items = [
        ("09", "КОРНИ", ("г", PAPER), ("О", None), ("ризонт", PAPER), OBS, VOLT, "СЛОВАРНОЕ СЛОВО"),
        ("10", "ПРИСТАВКИ", ("пр", PAPER), ("Е", None), ("красный", PAPER), VOLT, OBS, "ЗНАЧЕНИЕ «ОЧЕНЬ»"),
        ("11", "СУФФИКСЫ", ("одол", PAPER), ("Е", None), ("вать", PAPER), PAPER, CORAL, "ПОД УДАРЕНИЕМ — ОДОЛЕТЬ"),
        ("12", "ПРИЧАСТИЯ", ("бор", PAPER), ("Ю", None), ("щийся", PAPER), CYAN, OBS, "БОРОТЬСЯ — I СПРЯЖЕНИЕ"),
        ("14", "НАРЕЧИЯ", ("н", PAPER), ("А", None), ("отрез", PAPER), CORAL, PAPER, "ПИШЕТСЯ СЛИТНО"),
        ("15", "Н / НН", ("стекля", PAPER), ("НН", None), ("ый", PAPER), OBS, VOLT, "СЛОВО-ИСКЛЮЧЕНИЕ"),
    ]
    for idx, (num, cat, p1, p2, p3, bg, accent, note) in enumerate(items):
        fg = OBS if bg in (VOLT, PAPER, CYAN) else PAPER
        hi = CORAL if bg in (VOLT, PAPER) else (OBS if bg == CORAL else VOLT)
        if bg == CYAN:
            hi = OBS
        cmd = canvas(1920, 1080, bg)
        # Giant background task number watermark
        wm_col = "#16161D" if bg == OBS else ("#C3EB1E" if bg == VOLT else ("#E5E3DC" if bg == PAPER else ("#00C8E0" if bg == CYAN else "#E0203F")))
        cmd += [
            "-font", FONT_NARROW, "-pointsize", "720", "-gravity", "East",
            "-fill", wm_col, "-stroke", "none",
            "-annotate", "+70+20", num,
            # Crisp side bar
            "-fill", accent, "-draw", "rectangle 0,0 44,1080",
            # Top meta strip
            "-fill", fg, "-draw", "rectangle 110,120 690,200",
            "-font", FONT_MONO, "-pointsize", "34", "-gravity", "NorthWest",
            "-fill", bg, "-annotate", "+142+140", f"ЗАДАНИЕ {num}  //  {cat}",
        ]
        # Huge kinetic word
        add_rich_line(
            cmd,
            [(p1[0], fg), (p2[0], hi), (p3[0], fg)],
            FONT_HERO, 200, 960, 410, fg,
        )
        # Solid underline under highlighted letter block
        cmd += [
            "-fill", accent, "-stroke", "none",
            "-draw", "rectangle 290,715 1630,729",
            "-font", FONT_MONO, "-pointsize", "42", "-gravity", "North",
            "-fill", fg, "-annotate", "+0+772", note,
        ]
        # Bottom-right progress pips
        for j in range(6):
            px = 1480 + j * 58
            pcol = accent if j <= idx else fg
            if j > idx:
                cmd += ["-fill", "none", "-stroke", fg, "-strokewidth", "3",
                        "-draw", f"rectangle {px},140 {px + 38},178"]
            else:
                cmd += ["-fill", pcol, "-stroke", "none",
                        "-draw", f"rectangle {px},140 {px + 38},178"]
        cmd.append(im_out(f"{OUT}/blitz_{idx}.png"))
        run(cmd)


def make_task_filter_scene():
    """Brutalist multi-select task picker scene (4.80 - 6.40s)."""
    # Header layer
    cmd = canvas(1920, 320, "none")
    cmd += [
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 90,24 610,82",
        "-font", FONT_MONO, "-pointsize", "28", "-gravity", "NorthWest",
        "-fill", OBS, "-annotate", "+114+38", "ГИБКИЙ ВЫБОР ЗАДАНИЙ",
        "-font", FONT_HERO, "-pointsize", "106",
        "-fill", PAPER, "-annotate", "+90+106", "ТРЕНИРУЙ ТОЛЬКО НУЖНЫЕ",
        im_out(f"{OUT}/flt_head.png"),
    ]
    run(cmd)

    # Individual tile assets (8 tiles: 04, 09, 10, 11, 12, 13, 14, 15)
    tiles = [
        ("04", "УДАРЕНИЯ", True),
        ("09", "КОРНИ", True),
        ("10", "ПРИСТАВКИ", True),
        ("11", "СУФФИКСЫ", True),
        ("12", "ГЛАГОЛЫ", False),
        ("13", "НЕ / НИ", False),
        ("14", "НАРЕЧИЯ", True),
        ("15", "Н И НН", False),
    ]
    for i, (num, label, active) in enumerate(tiles):
        bg = VOLT if active else "#171720"
        fg = OBS if active else "#6B7280"
        border = PAPER if active else "#323244"
        cmd = canvas(390, 210, "none")
        # Brutalist hard shadow
        cmd += [
            "-fill", CORAL if not active else PAPER,
            "-stroke", "none",
            "-draw", "rectangle 14,14 386,206",
            "-fill", bg, "-stroke", border, "-strokewidth", "5",
            "-draw", "rectangle 4,4 374,196",
            "-font", FONT_NARROW, "-pointsize", "108", "-gravity", "NorthWest",
            "-fill", fg, "-stroke", "none",
            "-annotate", "+32+18", num,
            "-font", FONT_MONO, "-pointsize", "24",
            "-fill", fg, "-annotate", "+34+144", label,
        ]
        if active:
            cmd += [
                "-fill", OBS, "-draw", "rectangle 250,24 352,62",
                "-font", FONT_MONO, "-pointsize", "18", "-gravity", "NorthWest",
                "-fill", VOLT, "-annotate", "+264+34", "В СЕТ",
            ]
        else:
            # Diagonal skip slash (vector, no missing glyph!)
            cmd += [
                "-stroke", CORAL, "-strokewidth", "8",
                "-draw", "line 250,32 342,102",
                "-draw", "line 342,32 250,102",
            ]
        cmd.append(im_out(f"{OUT}/flt_tile_{i}.png"))
        run(cmd)


def make_hero_drill():
    """Hero drill with missing-letter word расст_лать -> mistake расстЕлать -> zoom spotlight расстИлать."""
    # Setup card (6.40 - 7.60s)
    cmd = canvas(1620, 740, "none")
    cmd += [
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 18,18 1612,732",
        "-fill", "#101018", "-stroke", PAPER, "-strokewidth", "6",
        "-draw", "rectangle 6,6 1598,718",
        # Top meta
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 56,50 610,112",
        "-font", FONT_MONO, "-pointsize", "28", "-gravity", "NorthWest",
        "-fill", OBS, "-annotate", "+82+66", "ЗАДАНИЕ 09  //  ЧЕРЕДОВАНИЕ",
        "-font", FONT_MONO, "-pointsize", "28",
        "-fill", MUTED, "-gravity", "NorthEast", "-annotate", "+68+66", "КОРНИ -СТЕЛ- / -СТИЛ-",
    ]
    add_rich_line(cmd, [("расст", PAPER), ("_", VOLT), ("лать", PAPER)], FONT_HERO, 198, 800, 185, PAPER)
    # Two brutalist answer buttons [ Е ] and [ И ]
    cmd += [
        "-fill", PAPER, "-stroke", "none", "-draw", "rectangle 420,495 750,645",
        "-fill", "#1B1B28", "-stroke", PAPER, "-strokewidth", "5", "-draw", "rectangle 410,485 740,635",
        "-font", FONT_HERO, "-pointsize", "98", "-gravity", "Center",
        "-fill", PAPER, "-stroke", "none", "-annotate", "-235+190", "Е",
        "-fill", VOLT, "-draw", "rectangle 880,495 1210,645",
        "-fill", "#1B1B28", "-stroke", VOLT, "-strokewidth", "5", "-draw", "rectangle 870,485 1200,635",
        "-font", FONT_HERO, "-pointsize", "98", "-gravity", "Center",
        "-fill", VOLT, "-stroke", "none", "-annotate", "+225+190", "И",
        im_out(f"{OUT}/h_setup.png"),
    ]
    run(cmd)

    # Mistake card (7.60 - 8.60s, gets RGB-glitch + shake!)
    cmd = canvas(1620, 740, "none")
    cmd += [
        "-fill", CORAL, "-stroke", "none", "-draw", "rectangle 18,18 1612,732",
        "-fill", "#24080E", "-stroke", CORAL, "-strokewidth", "8",
        "-draw", "rectangle 6,6 1598,718",
        "-fill", CORAL, "-stroke", "none", "-draw", "rectangle 56,50 470,118",
        "-font", FONT_MONO, "-pointsize", "34", "-gravity", "NorthWest",
        "-fill", PAPER, "-annotate", "+88+66", "ОШИБКА!",
        "-font", FONT_MONO, "-pointsize", "28", "-gravity", "NorthEast",
        "-fill", CORAL, "-annotate", "+68+68", "СЛОВО УХОДИТ В ПОВТОР",
    ]
    add_rich_line(cmd, [("расст", PAPER), ("Е", CORAL), ("лать", PAPER)], FONT_HERO, 198, 800, 185, PAPER)
    # Thick vector red strike-through line across the wrong word
    cmd += [
        "-stroke", CORAL, "-strokewidth", "18",
        "-draw", "line 250,355 1350,285",
        # Pressed button highlight on [ E ]
        "-fill", CORAL, "-stroke", PAPER, "-strokewidth", "5", "-draw", "rectangle 410,485 740,635",
        "-font", FONT_HERO, "-pointsize", "98", "-gravity", "Center",
        "-fill", PAPER, "-stroke", "none", "-annotate", "-235+190", "Е",
        "-fill", "#1B1B28", "-stroke", "#52526B", "-strokewidth", "4", "-draw", "rectangle 870,485 1200,635",
        "-fill", "#52526B", "-stroke", "none", "-annotate", "+225+190", "И",
        im_out(f"{OUT}/h_wrong.png"),
    ]
    run(cmd)

    # Dark angled scrim for spotlight contrast
    cmd = canvas(1920, 1080, "rgba(11,11,15,0.88)")
    cmd.append(im_out(f"{OUT}/h_dim.png"))
    run(cmd)

    # Zoom-slam rule spotlight card (8.60 - 12.80s)
    cmd = canvas(1680, 820, "none")
    cmd += [
        # Electric volt hard brutalist shadow
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 22,22 1672,812",
        "-fill", PAPER, "-stroke", OBS, "-strokewidth", "8",
        "-draw", "rectangle 6,6 1656,796",
        # Top black bar
        "-fill", OBS, "-stroke", "none", "-draw", "rectangle 6,6 1656,112",
        "-fill", CORAL, "-draw", "rectangle 36,28 530,90",
        "-font", FONT_MONO, "-pointsize", "28", "-gravity", "NorthWest",
        "-fill", PAPER, "-annotate", "+64+44", "РАЗБОР ПРАВИЛА  //  09",
        "-font", FONT_MONO, "-pointsize", "28", "-gravity", "NorthEast",
        "-fill", VOLT, "-annotate", "+44+44", "-СТЕЛ- / -СТИЛ-",
    ]
    # Wrong -> Right contrast on crisp paper white
    parts_w = [("расст", "#6B7280"), ("Е", CORAL), ("лать", "#6B7280")]
    parts_r = [("расст", OBS), ("И", "#0A8754"), ("л", OBS), ("А", "#0A8754"), ("ть", OBS)]
    w1 = add_rich_line(cmd, parts_w, FONT_HERO, 92, 410, 198, OBS)
    # Vector strike through wrong word
    lx1 = int(410 - w1 // 2 - 12)
    lx2 = int(410 + w1 // 2 + 12)
    cmd += ["-stroke", CORAL, "-strokewidth", "10", "-draw", f"line {lx1},272 {lx2},244"]
    add_vector_arrow(cmd, 745, 258, 915, OBS, stroke_w=12, head=34)
    add_rich_line(cmd, parts_r, FONT_HERO, 94, 1255, 196, OBS)

    # Rule divider
    cmd += ["-fill", OBS, "-stroke", "none", "-draw", "rectangle 76,368 1586,376"]

    # Crisp huge explanation
    add_rich_line(
        cmd,
        [("После корня есть суффикс ", OBS), ("«-А-»", CORAL), ("__GAP__:16", ""), ("— пишем ", OBS), ("И", "#0A8754"), ("!", OBS)],
        FONT_BOLD, 54, 830, 412, OBS,
    )
    # Memory badge strip
    cmd += [
        "-fill", OBS, "-stroke", "none", "-draw", "rectangle 170,520 1490,625",
        "-fill", VOLT, "-draw", "rectangle 170,520 390,625",
        "-font", FONT_MONO, "-pointsize", "30", "-gravity", "NorthWest",
        "-fill", OBS, "-annotate", "+208+554", "ЗАПОМНИ:",
    ]
    add_rich_line(
        cmd,
        [
            ("расст", PAPER), ("И", VOLT), ("л", PAPER), ("А", VOLT), ("ть", PAPER),
            ("__GAP__:44", ""),
            ("НО", CORAL),
            ("__GAP__:44", ""),
            ("расст", PAPER), ("Е", CYAN), ("лить", PAPER),
        ],
        FONT_BOLD, 50, 940, 540, PAPER,
    )
    # Bottom kicker
    cmd += [
        "-fill", CORAL, "-stroke", "none", "-draw", "rectangle 170,664 1490,746",
        "-font", FONT_MONO, "-pointsize", "30", "-gravity", "Center",
        "-fill", PAPER, "-annotate", "+0+300",
        "ВЕРНЁТСЯ В ОТРАБОТКУ  //  ЗАКРЕПИ 3 РАЗА ПОДРЯД",
        im_out(f"{OUT}/h_spotlight.png"),
    ]
    run(cmd)


def make_smart_repeat_scene():
    """12.80 - 15.20s: Smart rule-peek logic on Cyan/Obsidian diagonal split."""
    cmd = canvas(1920, 1080, OBS)
    cmd += [
        # Diagonal hyper-cyan wedge
        "-fill", CYAN, "-stroke", "none",
        "-draw", "polygon 0,0 1160,0 880,1080 0,1080",
        # Left side: Question
        "-fill", OBS, "-draw", "rectangle 88,160 660,236",
        "-font", FONT_MONO, "-pointsize", "30", "-gravity", "NorthWest",
        "-fill", CYAN, "-annotate", "+118+182", "УМНЫЙ АЛГОРИТМ",
        "-font", FONT_NARROW, "-pointsize", "118",
        "-fill", OBS, "-annotate", "+88+285", "ОТВЕТИЛ ВЕРНО,",
        "-annotate", "+88+415", "НО ПОДГЛЯДЕЛ",
        "-annotate", "+88+545", "ПРАВИЛО?",
        # Vector arrow bridging the diagonal split
    ]
    add_vector_arrow(cmd, 905, 540, 1055, VOLT, stroke_w=18, head=46)
    # Right side: 3 brutalist outcome blocks
    cards = [
        (1080, 185, VOLT, OBS, "20 СЛОВ", "ПОДГЛЯДЕЛ — ОБЯЗАТЕЛЬНО ВЕРНЁТСЯ"),
        (1080, 445, CORAL, PAPER, "3× ПОДРЯД", "ОШИБСЯ — ЗАКРЕПИМ БЕЗ ПРОБЕЛОВ"),
        (1080, 705, PAPER, OBS, "БЕЗ СКУКИ", "ЖИВОЕ ЧЕРЕДОВАНИЕ ВСЕХ СЛОВ"),
    ]
    for x, y, bg, fg, title, sub in cards:
        cmd += [
            "-fill", "#262636", "-stroke", "none",
            "-draw", f"rectangle {x + 14},{y + 14} {x + 760},{y + 206}",
            "-fill", bg, "-draw", f"rectangle {x},{y} {x + 746},{y + 192}",
            "-font", FONT_HERO, "-pointsize", "82", "-gravity", "NorthWest",
            "-fill", fg, "-annotate", f"+{x + 38}+{y + 24}", title,
            "-font", FONT_MONO, "-pointsize", "24",
            "-fill", fg, "-annotate", f"+{x + 40}+{y + 132}", sub,
        ]
    cmd.append(im_out(f"{OUT}/sr_full.png"))
    run(cmd)


def make_community_scene():
    """15.20 - 17.60s: Stark white brutalist community scene."""
    cmd = canvas(1920, 320, "none")
    cmd += [
        "-fill", OBS, "-stroke", "none", "-draw", "rectangle 90,26 670,86",
        "-font", FONT_MONO, "-pointsize", "28", "-gravity", "NorthWest",
        "-fill", VOLT, "-annotate", "+118+40", "ОТКРЫТАЯ БАЗА ДЛЯ ВСЕХ",
        "-font", FONT_HERO, "-pointsize", "108",
        "-fill", OBS, "-annotate", "+90+112", "ОБНОВЛЯЕМ БАЗУ ВМЕСТЕ",
        im_out(f"{OUT}/cm_head.png"),
    ]
    run(cmd)

    steps = [
        ("01", "ДОБАВЬ", "СВОИ СЛОВА", VOLT, OBS),
        ("02", "ОБНОВИ", "ОБЩУЮ БАЗУ", CYAN, OBS),
        ("03", "УЧАТСЯ", "ВСЕ ВМЕСТЕ", CORAL, PAPER),
    ]
    for i, (num, t1, t2, bg, fg) in enumerate(steps):
        cmd = canvas(540, 360, "none")
        cmd += [
            "-fill", OBS, "-stroke", "none", "-draw", "rectangle 16,16 534,354",
            "-fill", bg, "-stroke", OBS, "-strokewidth", "6", "-draw", "rectangle 4,4 522,342",
            "-font", FONT_MONO, "-pointsize", "34", "-gravity", "NorthWest",
            "-fill", fg, "-stroke", "none", "-annotate", "+36+28", f"ШАГ {num}",
            "-font", FONT_NARROW, "-pointsize", "72",
            "-annotate", "+36+122", t1,
            "-annotate", "+36+214", t2,
            im_out(f"{OUT}/cm_step_{i}.png"),
        ]
        run(cmd)

    cmd = canvas(1740, 108, "none")
    cmd += [
        "-fill", OBS, "-stroke", "none", "-draw", "rectangle 0,0 1740,108",
        "-font", FONT_MONO, "-pointsize", "34", "-gravity", "Center",
        "-fill", VOLT, "-annotate", "+0+0",
        "КАЖДЫЙ МОЖЕТ ДОПОЛНИТЬ ОРФОГРАФИКУ — ДЕЛАЕМ ЕДИНЫМ ЦЕЛЫМ",
        im_out(f"{OUT}/cm_bar.png"),
    ]
    run(cmd)


def make_countdown_stabs():
    """17.60 - 20.00s: Three massive kinetic beat-stabs."""
    stabs = [
        ("cd_1.png", OBS, VOLT, PAPER, "2 574+", "СЛОВ В ЕДИНОЙ БАЗЕ ЕГЭ"),
        ("cd_2.png", CORAL, PAPER, OBS, "0 ОШИБОК", "РАЗБОР КАЖДОЙ ЛОВУШКИ"),
        ("cd_3.png", VOLT, OBS, CORAL, "100 БАЛЛОВ", "РЕАЛЬНАЯ ЦЕЛЬ — НА МАКСИМУМ"),
    ]
    for fname, bg, main_c, sub_c, big, sub in stabs:
        cmd = canvas(1920, 1080, bg)
        cmd += [
            "-fill", sub_c, "-stroke", "none",
            "-draw", "rectangle 0,0 1920,34",
            "-draw", "rectangle 0,1046 1920,1080",
            "-font", FONT_HERO, "-pointsize", "270", "-gravity", "Center",
            "-fill", OBS if bg != OBS else CORAL, "-annotate", "+16-18", big,
            "-fill", main_c, "-annotate", "+0-34", big,
            "-fill", sub_c, "-draw", "rectangle 360,730 1560,822",
            "-font", FONT_MONO, "-pointsize", "40", "-gravity", "Center",
            "-fill", OBS if sub_c in (VOLT, PAPER) else PAPER, "-annotate", "+0+236", sub,
            im_out(f"{OUT}/{fname}"),
        ]
        run(cmd)


def make_finale():
    """20.00 - 25.00s: Epic brutalist brand card + creator credit + post-credit climax."""
    # Expanding sharp square shockwave frame
    cmd = canvas(1080, 1080, "none")
    cmd += [
        "-fill", "none", "-stroke", VOLT, "-strokewidth", "26",
        "-draw", "rectangle 40,40 1040,1040",
        "-stroke", CORAL, "-strokewidth", "10",
        "-draw", "rectangle 100,100 980,980",
        im_out(f"{OUT}/fin_shock.png"),
    ]
    run(cmd)

    # Main brand card (20.00 - 22.80s)
    cmd = canvas(1920, 1080, "none")
    cmd += [
        # Top badge
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 540,152 1380,218",
        "-font", FONT_MONO, "-pointsize", "30", "-gravity", "North",
        "-fill", OBS, "-annotate", "+0+168", "ТРЕНАЖЁР ЕГЭ ПО РУССКОМУ ЯЗЫКУ",
        # Wordmark with sharp brutalist drop shadow
        "-font", FONT_HERO, "-pointsize", "192", "-gravity", "Center",
        "-fill", CORAL, "-annotate", "+18-100", "ОРФОГРАФИКА",
        "-fill", VOLT, "-annotate", "+9-109", "ОРФОГРАФИКА",
        "-fill", PAPER, "-annotate", "+0-118", "ОРФОГРАФИКА",
        # Tagline
        "-font", FONT_MONO, "-pointsize", "34", "-gravity", "Center",
        "-fill", CYAN, "-annotate", "+0+62", "2 574 СЛОВА  //  ЗАДАНИЯ 4 & 9–15  //  ОБЩАЯ БАЗА",
        # High-energy CTA block
        "-fill", CORAL, "-draw", "rectangle 650,680 1290,792",
        "-fill", VOLT, "-draw", "rectangle 638,668 1278,780",
        "-font", FONT_HERO, "-pointsize", "52", "-gravity", "Center",
        "-fill", OBS, "-annotate", "+0+182", "НАЧНИ СЕЙЧАС",
        im_out(f"{OUT}/fin_brand.png"),
    ]
    run(cmd)

    # Creator credit plate (persistent 20.30 - 25.00s so it's unmistakable!)
    cmd = canvas(1040, 92, "none")
    cmd += [
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 8,8 1036,88",
        "-fill", OBS, "-stroke", VOLT, "-strokewidth", "4", "-draw", "rectangle 2,2 1026,80",
        "-stroke", "none",
    ]
    add_rich_line(
        cmd,
        [("СОЗДАНО", MUTED), ("__GAP__:22", ""), ("ЗОРОГЛЯНОМ ЛЁВОЙ", VOLT)],
        FONT_MONO, 34, 514, 21, PAPER,
    )
    cmd.append(im_out(f"{OUT}/fin_credit.png"))
    run(cmd)

    # Post-credit epic stinger (22.80 - 25.00s)
    cmd = canvas(1920, 1080, "none")
    cmd += [
        # Horizontal razor beam behind text
        "-fill", VOLT, "-stroke", "none", "-draw", "rectangle 0,340 1920,660",
        "-fill", OBS, "-draw", "rectangle 0,356 1920,644",
        "-font", FONT_HERO, "-pointsize", "164", "-gravity", "Center",
        "-fill", CORAL, "-annotate", "+12-30", "ВМЕСТЕ — К 100!",
        "-fill", VOLT, "-annotate", "+0-42", "ВМЕСТЕ — К 100!",
        "-font", FONT_MONO, "-pointsize", "34", "-gravity", "Center",
        "-fill", PAPER, "-annotate", "+0+196", "ОРФОГРАФИКА  //  УЛУЧШАЕМ ПРИЛОЖЕНИЕ ВМЕСТЕ",
        im_out(f"{OUT}/fin_stinger.png"),
    ]
    run(cmd)


def main():
    make_stripes_bg(f"{OUT}/bg_stripes_dark.png", OBS, "#13131B", 56, 128)
    make_marquee_strip(f"{OUT}/marquee_volt.png", "ОРФОГРАФИКА  •  ЕГЭ 2026  •  2 574 СЛОВА  •  УМНЫЙ ПОВТОР", VOLT, OBS)
    make_marquee_strip(f"{OUT}/marquee_dark.png", "ВМЕСТЕ К 100 БАЛЛАМ  •  ОБЩАЯ БАЗА  •  ЗАДАНИЯ 4 И 9–15", OBS, VOLT)
    make_cold_open()
    make_blitz_cards()
    make_task_filter_scene()
    make_hero_drill()
    make_smart_repeat_scene()
    make_community_scene()
    make_countdown_stabs()
    make_finale()
    print(f"Generated v3 assets in {OUT}")


if __name__ == "__main__":
    main()
