#!/usr/bin/env python3
"""Generate crisp 32-bit RGBA layers for the 30s 16:9 Orfografika promo video."""
import os
import re
import subprocess

OUT = os.environ.get("PROMO_ASSETS", "/tmp/build_promo/assets")
os.makedirs(OUT, exist_ok=True)

FONT_DISPLAY = "/usr/share/fonts/truetype/noto/NotoSansDisplay-Bold.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"
FONT_MONO = "/usr/share/fonts/truetype/jetbrains-mono/JetBrainsMono-Bold.ttf"


def run(cmd):
    subprocess.run(cmd, check=True)


def im_out(path):
    return f"PNG32:{path}"


def measure_width(text, font, pointsize):
    """Measure exact rendered advance width in pixels via ImageMagick label metrics."""
    if not text:
        return 0
    res = subprocess.run(
        [
            "convert",
            "-font",
            font,
            "-pointsize",
            str(pointsize),
            f"label:{text}",
            "-format",
            "%w",
            "info:",
        ],
        check=True,
        capture_output=True,
        text=True,
    )
    m = re.search(r"\d+", res.stdout)
    return int(m.group(0)) if m else 0


def add_rich_line(cmd, parts, font, pointsize, center_x, top_y, default_color="#F8FAFC"):
    """Draw a centered multi-color single line of text with exact pixel placement.
    Use ('__GAP__:32', '') for a guaranteed explicit gap width in pixels.
    """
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
        if txt.startswith("__GAP__:"):
            cur_x += w
            continue
        cmd += ["-fill", col or default_color, "-annotate", f"+{cur_x}+{int(top_y)}", txt]
        cur_x += w


def make_bg():
    run([
        "convert",
        "-size", "1920x1080", "xc:#060911",
        "-stroke", "rgba(56,189,248,0.045)", "-strokewidth", "1",
        "-draw",
        " ".join([f"line {x},0 {x},1080" for x in range(0, 1921, 96)] +
                 [f"line 0,{y} 1920,{y}" for y in range(0, 1081, 96)]),
        im_out(f"{OUT}/bg.png"),
    ])


def make_orb(filename, size, rgb, alpha):
    run([
        "convert",
        "-size", f"{size}x{size}",
        f"radial-gradient:rgba({rgb},{alpha})-rgba({rgb},0)",
        im_out(f"{OUT}/{filename}"),
    ])


def make_chip(filename, text, border_col, under_col, w, h):
    if "_" in text:
        a, b = text.split("_", 1)
        parts = [(a, "#F8FAFC"), ("_", under_col), (b, "#F8FAFC")]
    else:
        parts = [(text, "#F8FAFC")]
    cmd = [
        "convert", "-size", f"{w}x{h}", "xc:none",
        "-fill", "rgba(15,22,36,0.92)",
        "-stroke", border_col, "-strokewidth", "2",
        "-draw", f"roundrectangle 2,2 {w-3},{h-3} 22,22",
    ]
    add_rich_line(cmd, parts, FONT_BOLD, 34, w // 2, (h - 46) // 2)
    cmd.append(im_out(f"{OUT}/{filename}"))
    run(cmd)


def make_scene1():
    run([
        "convert", "-size", "1500x200", "xc:none",
        "-font", FONT_DISPLAY, "-pointsize", "124", "-fill", "#F8FAFC",
        "-gravity", "Center", "-annotate", "+0+0", "ЕГЭ по русскому?",
        im_out(f"{OUT}/s1_headline.png"),
    ])
    run([
        "convert", "-size", "1500x150", "xc:none",
        "-font", FONT_BOLD, "-pointsize", "52", "-fill", "#38BDF8",
        "-gravity", "North", "-annotate", "+0+14", "Перестань терять баллы на ловушках",
        "-fill", "#38BDF8",
        "-draw", "roundrectangle 280,104 750,112 4,4",
        "-fill", "#10B981",
        "-draw", "roundrectangle 750,104 1220,112 4,4",
        im_out(f"{OUT}/s1_sub.png"),
    ])
    make_chip("s1_chip_0.png", "прик_сновение", "rgba(56,189,248,0.42)", "#38BDF8", 380, 88)
    make_chip("s1_chip_1.png", "пр_пятствие", "rgba(244,63,94,0.40)", "#FB7185", 340, 88)
    make_chip("s1_chip_2.png", "стел_щийся", "rgba(56,189,248,0.42)", "#38BDF8", 340, 88)
    make_chip("s1_chip_3.png", "позвонит", "rgba(251,191,36,0.42)", "#FBBF24", 290, 88)
    make_chip("s1_chip_4.png", "разве_нный", "rgba(16,185,129,0.42)", "#34D399", 350, 88)
    make_chip("s1_chip_5.png", "застр_вать", "rgba(244,63,94,0.40)", "#FB7185", 330, 88)


def make_scene2():
    run([
        "convert", "-size", "1400x320", "xc:none",
        "-fill", "rgba(56,189,248,0.18)",
        "-draw", "roundrectangle 410,20 990,62 21,21",
        "-stroke", "rgba(56,189,248,0.45)", "-strokewidth", "2",
        "-fill", "none",
        "-draw", "roundrectangle 410,20 990,62 21,21",
        "-stroke", "none",
        "-font", FONT_MONO, "-pointsize", "21", "-fill", "#7DD3FC",
        "-gravity", "North", "-annotate", "+0+28", "ЕГЭ · ОРФОГРАФИЯ И УДАРЕНИЯ",
        "-font", FONT_DISPLAY, "-pointsize", "132", "-fill", "#F8FAFC",
        "-gravity", "Center", "-annotate", "+0+32", "Орфографика",
        "-fill", "#38BDF8",
        "-draw", "roundrectangle 460,292 940,300 4,4",
        im_out(f"{OUT}/s2_logo.png"),
    ])
    run([
        "convert", "-size", "1300x90", "xc:none",
        "-font", FONT_REG, "-pointsize", "40", "-fill", "#CBD5E1",
        "-gravity", "Center", "-annotate", "+0+0", "Фокусный тренажёр, который реально запоминает",
        im_out(f"{OUT}/s2_sub.png"),
    ])
    stats = [
        ("s2_stat_1.png", "2 574", "слова из базы ФИПИ", "#38BDF8"),
        ("s2_stat_2.png", "№ 4, 9–15", "все ключевые задания", "#34D399"),
        ("s2_stat_3.png", "100%", "с правилом и проверкой", "#A5B4FC"),
    ]
    for fn, big, small, col in stats:
        run([
            "convert", "-size", "410x168", "xc:none",
            "-fill", "rgba(16,22,34,0.92)",
            "-stroke", "rgba(51,65,85,0.85)", "-strokewidth", "2",
            "-draw", "roundrectangle 2,2 407,165 24,24",
            "-stroke", "none", "-fill", col,
            "-font", FONT_MONO, "-pointsize", "54",
            "-gravity", "North", "-annotate", "+0+32", big,
            "-fill", "#94A3B8",
            "-font", FONT_REG, "-pointsize", "25",
            "-gravity", "South", "-annotate", "+0+30", small,
            im_out(f"{OUT}/{fn}"),
        ])


def make_section_label(filename, text, color="#7DD3FC", w=960):
    run([
        "convert", "-size", f"{w}x56", "xc:none",
        "-font", FONT_MONO, "-pointsize", "24", "-fill", color,
        "-gravity", "Center", "-annotate", "+0+0", text,
        im_out(f"{OUT}/{filename}"),
    ])


def base_card(w, h, border="rgba(51,65,85,0.9)"):
    return [
        "convert", "-size", f"{w}x{h}", "xc:none",
        "-fill", "rgba(16,22,34,0.96)",
        "-stroke", border, "-strokewidth", "2",
        "-draw", f"roundrectangle 2,2 {w-3},{h-3} 32,32",
        "-stroke", "rgba(255,255,255,0.06)", "-strokewidth", "1",
        "-fill", "none",
        "-draw", f"line 36,3 {w-36},3",
    ]


def draw_option_button(cmd, x, y, w, h, key_num, label, state="idle", fontsize=56):
    if state == "correct":
        bg, br, fg = "rgba(16,185,129,0.22)", "rgba(16,185,129,0.92)", "#A7F3D0"
    elif state == "wrong":
        bg, br, fg = "rgba(244,63,94,0.22)", "rgba(244,63,94,0.92)", "#FECDD3"
    elif state == "dim":
        bg, br, fg = "rgba(13,18,27,0.85)", "rgba(30,41,59,0.8)", "#475569"
    else:
        bg, br, fg = "#0F141F", "rgba(71,85,105,0.85)", "#F1F5F9"
    cmd += [
        "-fill", bg, "-stroke", br, "-strokewidth", "2.5",
        "-draw", f"roundrectangle {x},{y} {x+w},{y+h} 20,20",
        "-stroke", "none", "-fill", "rgba(100,116,139,0.85)",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", f"+{x+24}+{y+h//2-14}", str(key_num),
        "-fill", fg, "-font", FONT_DISPLAY, "-pointsize", str(fontsize),
        "-gravity", "NorthWest",
    ]
    tw = measure_width(label, FONT_DISPLAY, fontsize)
    cmd += ["-annotate", f"+{x + (w - tw)//2 + 8}+{y + h//2 - int(fontsize * 0.7)}", label]


def make_scene3():
    make_section_label("s3_label.png", "●   ПРАКТИКА В ОДИН КЛИК   ·   ЗАДАНИЕ 9", "#38BDF8", 980)
    W, H = 1360, 720
    cmd = base_card(W, H)
    cmd += [
        "-stroke", "none", "-fill", "#94A3B8",
        "-font", FONT_MONO, "-pointsize", "24",
        "-gravity", "NorthWest", "-annotate", "+56+44", "#1  ·  Задание 9 (Корни)  ·  В базе: 465",
        "-gravity", "NorthEast", "-annotate", "+56+44", "Верно 0   ·   Серия 0",
        "-stroke", "rgba(30,41,59,0.75)", "-strokewidth", "1",
        "-draw", f"line 56,98 {W-56},98",
    ]
    add_rich_line(cmd, [("прик", "#F8FAFC"), ("_", "#38BDF8"), ("сновение", "#F8FAFC")], FONT_DISPLAY, 98, W // 2, 168)
    cmd += [
        "-stroke", "none", "-fill", "#94A3B8",
        "-font", FONT_REG, "-pointsize", "28",
        "-gravity", "North", "-annotate", "+0+305", "Выберите правильную букву (или нажмите 1 / 2)",
    ]
    draw_option_button(cmd, 290, 385, 360, 118, 1, "а", "idle", fontsize=58)
    draw_option_button(cmd, 710, 385, 360, 118, 2, "о", "idle", fontsize=58)
    cmd.append(im_out(f"{OUT}/s3_card_before.png"))
    run(cmd)

    cmd = base_card(W, H, "rgba(16,185,129,0.55)")
    cmd += [
        "-stroke", "none", "-fill", "#94A3B8",
        "-font", FONT_MONO, "-pointsize", "24",
        "-gravity", "NorthWest", "-annotate", "+56+44", "#1  ·  Задание 9 (Корни)  ·  В базе: 465",
        "-fill", "#34D399",
        "-gravity", "NorthEast", "-annotate", "+56+44", "Верно 1   ·   Серия 1",
        "-stroke", "rgba(30,41,59,0.75)", "-strokewidth", "1",
        "-draw", f"line 56,98 {W-56},98",
    ]
    add_rich_line(cmd, [("прик", "#F8FAFC"), ("о", "#34D399"), ("сновение", "#F8FAFC")], FONT_DISPLAY, 98, W // 2, 152)
    cmd += [
        "-stroke", "none", "-fill", "#34D399",
        "-font", FONT_BOLD, "-pointsize", "28",
        "-gravity", "North", "-annotate", "+0+286", "Верно! Разбор правила сразу под карточкой",
    ]
    draw_option_button(cmd, 290, 355, 360, 110, 1, "а", "dim", fontsize=54)
    draw_option_button(cmd, 710, 355, 360, 110, 2, "о", "correct", fontsize=54)
    cmd += [
        "-fill", "rgba(10,14,23,0.92)",
        "-stroke", "rgba(51,65,85,0.8)", "-strokewidth", "2",
        "-draw", f"roundrectangle 70,502 {W-70},668 22,22",
        "-stroke", "none", "-fill", "#38BDF8",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+108+534", "ПРАВИЛО И ОБЪЯСНЕНИЕ",
        "-fill", "#E2E8F0", "-font", FONT_REG, "-pointsize", "29",
        "-gravity", "NorthWest", "-annotate", "+108+578",
        "Чередующийся корень -КАС-/-КОС-: за корнем нет суффикса -А-,",
        "-annotate", "+108+616",
        "поэтому пишется буква О.",
    ]
    cmd.append(im_out(f"{OUT}/s3_card_after.png"))
    run(cmd)


def make_scene4():
    """Task 11 real missing-letter word: застр_вать -> застревать (wrong pick: и)."""
    make_section_label("s4_label.png", "●   УМНЫЙ ПОВТОР ПОСЛЕ ОШИБОК   ·   ЗАДАНИЕ 11", "#FB7185", 1080)
    W, H = 1360, 740

    # BEFORE (missing letter clearly highlighted with '_')
    cmd = base_card(W, H)
    cmd += [
        "-stroke", "none", "-fill", "#94A3B8",
        "-font", FONT_MONO, "-pointsize", "24",
        "-gravity", "NorthWest", "-annotate", "+56+44", "#2  ·  Задание 11 (Суффиксы)  ·  В базе: 354",
        "-gravity", "NorthEast", "-annotate", "+56+44", "Ловушка ЕГЭ",
        "-stroke", "rgba(30,41,59,0.75)", "-strokewidth", "1",
        "-draw", f"line 56,98 {W-56},98",
    ]
    add_rich_line(cmd, [("застр", "#F8FAFC"), ("_", "#38BDF8"), ("вать", "#F8FAFC")], FONT_DISPLAY, 102, W // 2, 168)
    cmd += [
        "-stroke", "none", "-fill", "#94A3B8",
        "-font", FONT_REG, "-pointsize", "28",
        "-gravity", "North", "-annotate", "+0+308", "Выберите правильную букву (или нажмите 1 / 2 / 3)",
    ]
    draw_option_button(cmd, 150, 385, 320, 118, 1, "е", "idle", fontsize=56)
    draw_option_button(cmd, 520, 385, 320, 118, 2, "и", "idle", fontsize=56)
    draw_option_button(cmd, 890, 385, 320, 118, 3, "я", "idle", fontsize=56)
    cmd.append(im_out(f"{OUT}/s4_card_before.png"))
    run(cmd)

    # WRONG flash (picked 'и', correct is 'е')
    cmd = base_card(W, H, "rgba(244,63,94,0.68)")
    cmd += [
        "-stroke", "none", "-fill", "#94A3B8",
        "-font", FONT_MONO, "-pointsize", "24",
        "-gravity", "NorthWest", "-annotate", "+56+44", "#2  ·  Задание 11 (Суффиксы)  ·  В базе: 354",
        "-fill", "#FB7185",
        "-gravity", "NorthEast", "-annotate", "+56+44", "Ошибка — слово в отработку",
        "-stroke", "rgba(30,41,59,0.75)", "-strokewidth", "1",
        "-draw", f"line 56,98 {W-56},98",
    ]
    add_rich_line(cmd, [("застр", "#F8FAFC"), ("е", "#34D399"), ("вать", "#F8FAFC")], FONT_DISPLAY, 102, W // 2, 152)
    cmd += [
        "-stroke", "none", "-fill", "#FDA4AF",
        "-font", FONT_BOLD, "-pointsize", "30",
        "-gravity", "North", "-annotate", "+0+286", "Неверно — запомните глагол-исключение",
    ]
    draw_option_button(cmd, 150, 358, 320, 112, 1, "е", "correct", fontsize=54)
    draw_option_button(cmd, 520, 358, 320, 112, 2, "и", "wrong", fontsize=54)
    draw_option_button(cmd, 890, 358, 320, 112, 3, "я", "dim", fontsize=54)
    cmd += [
        "-fill", "rgba(10,14,23,0.92)",
        "-stroke", "rgba(244,63,94,0.45)", "-strokewidth", "2",
        "-draw", f"roundrectangle 70,504 {W-70},678 22,22",
        "-stroke", "none", "-fill", "#FDA4AF",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+108+536", "ПРАВИЛО",
        "-fill", "#E2E8F0", "-font", FONT_REG, "-pointsize", "29",
        "-gravity", "NorthWest", "-annotate", "+108+576",
        "Глагол-исключение на -ВА-: перед суффиксом -ВА-",
        "-annotate", "+108+614",
        "после Р пишется буква Е — застрЕвать.",
    ]
    cmd.append(im_out(f"{OUT}/s4_card_wrong.png"))
    run(cmd)

    # Smart recovery pill banner
    run([
        "convert", "-size", "960x88", "xc:none",
        "-fill", "rgba(14,165,233,0.18)",
        "-stroke", "rgba(56,189,248,0.85)", "-strokewidth", "2.5",
        "-draw", "roundrectangle 2,2 957,85 44,44",
        "-stroke", "none", "-fill", "#BAE6FD",
        "-font", FONT_BOLD, "-pointsize", "31",
        "-gravity", "Center", "-annotate", "+0+0",
        "Вернётся 3 раза подряд  +  проверка завтра",
        im_out(f"{OUT}/s4_recovery_pill.png"),
    ])

    # Dimmer veil
    run([
        "convert", "-size", "1920x1080", "xc:rgba(4,7,14,0.78)",
        im_out(f"{OUT}/s4_dim.png"),
    ])

    # Enlarged center spotlight explanation card (zoom-in moment)
    SW, SH = 1520, 620
    cmd = [
        "convert", "-size", f"{SW}x{SH}", "xc:none",
        "-fill", "rgba(244,63,94,0.08)",
        "-stroke", "rgba(251,113,133,0.30)", "-strokewidth", "10",
        "-draw", f"roundrectangle 10,10 {SW-11},{SH-11} 44,44",
        "-fill", "rgba(11,16,28,0.98)",
        "-stroke", "rgba(251,113,133,0.92)", "-strokewidth", "3.5",
        "-draw", f"roundrectangle 18,18 {SW-19},{SH-19} 38,38",
        "-stroke", "rgba(255,255,255,0.10)", "-strokewidth", "1.5",
        "-fill", "none",
        "-draw", f"line 64,21 {SW-64},21",
        "-fill", "rgba(244,63,94,0.18)",
        "-stroke", "rgba(251,113,133,0.65)", "-strokewidth", "2",
        "-draw", f"roundrectangle {SW//2 - 295},52 {SW//2 + 295},106 27,27",
        "-stroke", "none", "-fill", "#FDA4AF",
        "-font", FONT_MONO, "-pointsize", "24",
        "-gravity", "North", "-annotate", "+0+65", "РАЗБОР ОШИБКИ   ·   ЗАДАНИЕ 11",
    ]
    left_w = (
        measure_width("застр", FONT_DISPLAY, 78)
        + measure_width("и", FONT_DISPLAY, 78)
        + measure_width("вать", FONT_DISPLAY, 78)
    )
    right_w = (
        measure_width("застр", FONT_DISPLAY, 78)
        + measure_width("е", FONT_DISPLAY, 78)
        + measure_width("вать", FONT_DISPLAY, 78)
    )
    gap_w = 120
    row_total = left_w + gap_w + right_w
    row_start = SW // 2 - row_total // 2
    add_rich_line(
        cmd,
        [
            ("застр", "#94A3B8"), ("и", "#FB7185"), ("вать", "#94A3B8"),
            (f"__GAP__:{gap_w}", ""),
            ("застр", "#F8FAFC"), ("е", "#34D399"), ("вать", "#F8FAFC"),
        ],
        FONT_DISPLAY, 78, SW // 2, 134,
    )
    wrong_x1 = row_start - 10
    wrong_x2 = row_start + left_w + 10
    arrow_cx = row_start + left_w + gap_w // 2
    arrow_x1 = arrow_cx - 28
    arrow_x2 = arrow_cx + 28
    cmd += [
        "-stroke", "#FB7185", "-strokewidth", "6",
        "-draw", f"line {wrong_x1},200 {wrong_x2},200",
        "-stroke", "#38BDF8", "-strokewidth", "6", "-fill", "none",
        "-draw", f"line {arrow_x1},200 {arrow_x2},200 line {arrow_x2-18},182 {arrow_x2},200 line {arrow_x2-18},218 {arrow_x2},200",
        "-stroke", "rgba(51,65,85,0.75)", "-strokewidth", "1.5",
        "-draw", f"line 92,258 {SW-92},258",
        "-stroke", "none", "-fill", "#F1F5F9",
        "-font", FONT_BOLD, "-pointsize", "44",
        "-gravity", "North", "-annotate", "+0+296",
        "Глагол-исключение с ударным суффиксом -ВА-:",
    ]
    add_rich_line(
        cmd,
        [
            ("перед -ВА- сохраняется буква", "#F1F5F9"),
            ("__GAP__:14", ""),
            ("Е", "#34D399"),
            ("__GAP__:14", ""),
            ("— застр", "#F1F5F9"),
            ("Е", "#34D399"),
            ("вать.", "#F1F5F9"),
        ],
        FONT_BOLD, 44, SW // 2, 358,
    )
    cmd += [
        "-stroke", "none", "-fill", "#7DD3FC",
        "-font", FONT_REG, "-pointsize", "27",
        "-gravity", "North", "-annotate", "+0+544",
        "Каждое правило открывается сразу — и слово вернётся в отработку 3 раза подряд",
    ]
    cmd.append(im_out(f"{OUT}/s4_spotlight.png"))
    run(cmd)

    # Takeaway triad pill
    PW, PH = 1180, 82
    cmd = [
        "convert", "-size", f"{PW}x{PH}", "xc:none",
        "-fill", "rgba(16,185,129,0.20)",
        "-stroke", "rgba(52,211,153,0.92)", "-strokewidth", "2.5",
        "-draw", f"roundrectangle 2,2 {PW-3},{PH-3} 22,22",
    ]
    add_rich_line(
        cmd,
        [
            ("ЗАПОМНИ:", "#6EE7B7"),
            ("__GAP__:30", ""),
            ("застр", "#ECFDF5"), ("Е", "#34D399"), ("вать", "#ECFDF5"),
            ("__GAP__:26", ""),
            ("·", "#6EE7B7"),
            ("__GAP__:26", ""),
            ("затм", "#ECFDF5"), ("Е", "#34D399"), ("вать", "#ECFDF5"),
            ("__GAP__:26", ""),
            ("·", "#6EE7B7"),
            ("__GAP__:26", ""),
            ("продл", "#ECFDF5"), ("Е", "#34D399"), ("вать", "#ECFDF5"),
        ],
        FONT_MONO, 31, PW // 2, 21,
    )
    cmd.append(im_out(f"{OUT}/s4_spotlight_pill.png"))
    run(cmd)


def make_montage_card(filename, task_label, parts, context, answer_badge, streak_txt, accent="#38BDF8"):
    W, H = 1320, 440
    cmd = base_card(W, H, accent)
    cmd += [
        "-stroke", "none", "-fill", accent,
        "-font", FONT_MONO, "-pointsize", "26",
        "-gravity", "NorthWest", "-annotate", "+56+44", task_label,
        "-fill", "#34D399",
        "-gravity", "NorthEast", "-annotate", "+56+44", streak_txt,
        "-stroke", "rgba(30,41,59,0.75)", "-strokewidth", "1",
        "-draw", f"line 56,98 {W-56},98",
    ]
    add_rich_line(cmd, parts, FONT_DISPLAY, 90, W // 2, 148)
    if context:
        cmd += [
            "-stroke", "none", "-fill", "#94A3B8",
            "-font", FONT_REG, "-pointsize", "32",
            "-gravity", "North", "-annotate", "+0+270", context,
        ]
    cmd += [
        "-fill", "rgba(16,185,129,0.20)",
        "-stroke", "rgba(16,185,129,0.85)", "-strokewidth", "2",
        "-draw", f"roundrectangle {W//2 - 220},330 {W//2 + 220},402 18,18",
        "-stroke", "none", "-fill", "#A7F3D0",
        "-font", FONT_BOLD, "-pointsize", "34",
        "-gravity", "North", "-annotate", "+0+342", answer_badge,
    ]
    cmd.append(im_out(f"{OUT}/{filename}"))
    run(cmd)


def make_scene5():
    make_section_label("s5_label.png", "●   ВСЕ ЗАДАНИЯ ОРФОГРАФИИ   ·   ОДИН ТРЕНАЖЁР", "#34D399", 1020)
    make_montage_card(
        "s5_card_1.png", "ЗАДАНИЕ 10  ·  ПРИСТАВКИ ПРЕ-/ПРИ-",
        [("пр", "#F8FAFC"), ("е", "#34D399"), ("пятствие", "#F8FAFC")],
        "значение близко к «пере-» (перегораживает дорогу)",
        "буква е", "Серия 7", "#38BDF8",
    )
    make_montage_card(
        "s5_card_2.png", "ЗАДАНИЕ 12  ·  ГЛАСНАЯ ПЕРЕД Н / НН",
        [("разве", "#F8FAFC"), ("я", "#34D399"), ("нный", "#F8FAFC")],
        "(по ветру) · от глагола «развеять»",
        "буква я", "Серия 8", "#818CF8",
    )
    make_montage_card(
        "s5_card_3.png", "ЗАДАНИЕ 14  ·  СЛИТНО / РАЗДЕЛЬНО",
        [("вдалеке", "#34D399"), ("__GAP__:28", ""), ("виднеются горы", "#F8FAFC")],
        "наречие — нет зависимых слов",
        "слитно", "Серия 9", "#FBBF24",
    )
    make_montage_card(
        "s5_card_4.png", "ЗАДАНИЕ 15  ·  Н И НН",
        [("разрежё", "#F8FAFC"), ("нн", "#34D399"), ("ость", "#F8FAFC")],
        "(воздуха) · от причастия «разрежённый»",
        "пишем нн", "Серия 10!", "#34D399",
    )


def make_scene6():
    run([
        "convert", "-size", "1500x96", "xc:none",
        "-font", FONT_DISPLAY, "-pointsize", "62", "-fill", "#F8FAFC",
        "-gravity", "Center", "-annotate", "+0+0", "Учись именно тому, что нужно",
        im_out(f"{OUT}/s6_title.png"),
    ])

    W, H = 900, 326
    cmd = base_card(W, H, "rgba(56,189,248,0.45)")
    cmd += [
        "-stroke", "none", "-fill", "#38BDF8",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+42+34", "МУЛЬТИВЫБОР ЗАДАНИЙ",
        "-fill", "#F8FAFC", "-font", FONT_BOLD, "-pointsize", "36",
        "-annotate", "+42+70", "Выбирай сразу несколько номеров",
        "-fill", "rgba(7,10,17,0.9)", "-stroke", "rgba(30,41,59,0.9)", "-strokewidth", "2",
        "-draw", "roundrectangle 42,138 858,214 16,16",
    ]
    btns = [("Все", False), ("№ 9", True), ("№ 10", True), ("№ 11", True), ("№ 12", False), ("№ 13", False), ("№ 14", False), ("№ 15", False)]
    bx = 54
    for lbl, active in btns:
        bw = 94
        if active:
            cmd += [
                "-fill", "rgba(14,165,233,0.24)", "-stroke", "rgba(56,189,248,0.75)", "-strokewidth", "2",
                "-draw", f"roundrectangle {bx},149 {bx+bw},203 11,11",
                "-stroke", "none", "-fill", "#BAE6FD",
            ]
        else:
            cmd += ["-fill", "none", "-stroke", "none", "-fill", "#64748B"]
        cmd += ["-font", FONT_BOLD, "-pointsize", "23", "-gravity", "NorthWest"]
        tw = measure_width(lbl, FONT_BOLD, 23)
        cmd += ["-annotate", f"+{bx + (bw - tw)//2}+161", lbl]
        bx += bw + 6
    sub_x = 42
    for slbl in ["Словарные слова", "Только пре-/при-", "Гласная перед Н/НН"]:
        sw = measure_width(slbl, FONT_REG, 22) + 38
        cmd += [
            "-fill", "rgba(14,165,233,0.12)", "-stroke", "rgba(56,189,248,0.38)", "-strokewidth", "1.5",
            "-draw", f"roundrectangle {sub_x},242 {sub_x+sw},290 12,12",
            "-stroke", "none", "-fill", "#7DD3FC",
            "-font", FONT_REG, "-pointsize", "22",
            "-gravity", "NorthWest", "-annotate", f"+{sub_x+19}+251", slbl,
        ]
        sub_x += sw + 14
    cmd.append(im_out(f"{OUT}/s6_bento_1.png"))
    run(cmd)

    W2, H2 = 900, 270
    cmd = base_card(W2, H2, "rgba(165,180,252,0.42)")
    cmd += [
        "-stroke", "none", "-fill", "#A5B4FC",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+42+36", "ПОВТОР ПОСЛЕ ПРОСМОТРА ПРАВИЛА",
        "-fill", "#F8FAFC", "-font", FONT_BOLD, "-pointsize", "36",
        "-annotate", "+42+76", "Ни одно сомнение не пропадёт",
        "-fill", "#CBD5E1", "-font", FONT_REG, "-pointsize", "27",
        "-annotate", "+42+138", "Ответил верно, но открыл объяснение снизу?",
        "-annotate", "+42+176", "Слово обязательно вернётся в течение 20 слов.",
        "-fill", "rgba(99,102,241,0.22)", "-stroke", "rgba(129,140,248,0.65)", "-strokewidth", "2",
        "-draw", "roundrectangle 650,36 858,86 14,14",
        "-stroke", "none", "-fill", "#C7D2FE",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+688+47", "≤ 20 слов",
    ]
    cmd.append(im_out(f"{OUT}/s6_bento_2.png"))
    run(cmd)

    W3, H3 = 660, 444
    cmd = base_card(W3, H3, "rgba(51,65,85,0.85)")
    cmd += [
        "-stroke", "none", "-fill", "#34D399",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+42+36", "ВСЁ ДЛЯ РЕЗУЛЬТАТА",
        "-fill", "#F8FAFC", "-font", FONT_BOLD, "-pointsize", "36",
        "-annotate", "+42+76", "В своём ритме",
    ]
    bullets = [
        "2 574 проверенных слова ЕГЭ",
        "Разнообразные примеры без повторов",
        "Словарь, поиск и скрытые слова",
        "Свои карточки + модерация общих",
        "Быстрые клавиши 1–4 и Enter",
    ]
    by = 152
    for b in bullets:
        cmd += [
            "-fill", "#38BDF8", "-draw", f"circle 54,{by+15} 54,{by+21}",
            "-fill", "#E2E8F0", "-font", FONT_REG, "-pointsize", "27",
            "-gravity", "NorthWest", "-annotate", f"+78+{by}", b,
        ]
        by += 54
    cmd.append(im_out(f"{OUT}/s6_bento_3.png"))
    run(cmd)

    run([
        "convert", "-size", "660x148", "xc:none",
        "-fill", "rgba(16,185,129,0.22)",
        "-stroke", "rgba(16,185,129,0.85)", "-strokewidth", "2.5",
        "-draw", "roundrectangle 2,2 657,145 26,26",
        "-stroke", "none", "-fill", "#6EE7B7",
        "-font", FONT_MONO, "-pointsize", "22",
        "-gravity", "NorthWest", "-annotate", "+38+30", "НОВАЯ СЕРИЯ",
        "-fill", "#ECFDF5", "-font", FONT_DISPLAY, "-pointsize", "44",
        "-annotate", "+38+64", "10 верных ответов подряд!",
        im_out(f"{OUT}/s6_toast.png"),
    ])


def make_scene7_community():
    """NEW: Community power scene — anyone can add words and improve the app together."""
    make_section_label("s7_comm_label.png", "●   ОБНОВЛЯЕМ БАЗУ ВМЕСТЕ   ·   ОТКРЫТО ДЛЯ КАЖДОГО", "#34D399", 1180)
    run([
        "convert", "-size", "1600x200", "xc:none",
        "-font", FONT_DISPLAY, "-pointsize", "72", "-fill", "#F8FAFC",
        "-gravity", "North", "-annotate", "+0+10", "Базу может обновить каждый",
        "-font", FONT_REG, "-pointsize", "36", "-fill", "#94A3B8",
        "-gravity", "North", "-annotate", "+0+118",
        "Добавляй свои слова и улучшай тренажёр — сделаем его единым целым",
        im_out(f"{OUT}/s7_comm_header.png"),
    ])

    steps = [
        ("s7_comm_1.png", "01", "Своё слово", "Пиши пример с пропуском", "и объяснением правила", "#38BDF8", "rgba(56,189,248,0.52)"),
        ("s7_comm_2.png", "02", "Проверка", "Карточка попадает в очередь", "и быстро проходит модерацию", "#818CF8", "rgba(129,140,248,0.52)"),
        ("s7_comm_3.png", "03", "Для всех", "Слово видят все участники —", "база растёт каждый день", "#34D399", "rgba(52,211,153,0.62)"),
    ]
    for fn, num, title, line1, line2, accent, border in steps:
        W, H = 460, 290
        cmd = base_card(W, H, border)
        cmd += [
            "-stroke", "none", "-fill", accent,
            "-font", FONT_MONO, "-pointsize", "26",
            "-gravity", "NorthWest", "-annotate", "+40+38", num,
            "-fill", "#F8FAFC", "-font", FONT_DISPLAY, "-pointsize", "42",
            "-annotate", "+40+86", title,
            "-fill", "#CBD5E1", "-font", FONT_REG, "-pointsize", "25",
            "-annotate", "+40+162", line1,
            "-annotate", "+40+198", line2,
            "-fill", accent,
            "-draw", f"roundrectangle 40,{H-24} 130,{H-18} 3,3",
        ]
        cmd.append(im_out(f"{OUT}/{fn}"))
        run(cmd)

    # Vector arrows between step cards
    for fn, col in [("s7_comm_arrow.png", "#38BDF8")]:
        run([
            "convert", "-size", "64x64", "xc:none",
            "-stroke", col, "-strokewidth", "5", "-fill", "none",
            "-draw", "line 8,32 54,32 line 38,16 54,32 line 38,48 54,32",
            im_out(f"{OUT}/{fn}"),
        ])

    # Bottom unity pill
    PW, PH = 940, 82
    cmd = [
        "convert", "-size", f"{PW}x{PH}", "xc:none",
        "-fill", "rgba(16,185,129,0.16)",
        "-stroke", "rgba(52,211,153,0.78)", "-strokewidth", "2",
        "-draw", f"roundrectangle 2,2 {PW-3},{PH-3} 41,41",
    ]
    add_rich_line(
        cmd,
        [
            ("Один тренажёр", "#ECFDF5"),
            ("__GAP__:26", ""),
            ("·", "#34D399"),
            ("__GAP__:26", ""),
            ("Общая база", "#ECFDF5"),
            ("__GAP__:26", ""),
            ("·", "#34D399"),
            ("__GAP__:26", ""),
            ("Общий результат", "#34D399"),
        ],
        FONT_BOLD, 30, PW // 2, 21,
    )
    cmd.append(im_out(f"{OUT}/s7_comm_pill.png"))
    run(cmd)


def make_scene7_finale():
    run([
        "convert", "-size", "1500x660", "xc:none",
        "-fill", "rgba(56,189,248,0.16)",
        "-stroke", "rgba(56,189,248,0.45)", "-strokewidth", "2",
        "-draw", "roundrectangle 470,36 1030,86 25,25",
        "-stroke", "none", "-fill", "#7DD3FC",
        "-font", FONT_MONO, "-pointsize", "23",
        "-gravity", "North", "-annotate", "+0+47", "ТРЕНАЖЁР ЕГЭ ПО РУССКОМУ ЯЗЫКУ",
        "-fill", "#F8FAFC", "-font", FONT_DISPLAY, "-pointsize", "144",
        "-gravity", "North", "-annotate", "+0+128", "Орфографика",
        "-fill", "#7DD3FC", "-font", FONT_BOLD, "-pointsize", "52",
        "-gravity", "North", "-annotate", "+0+314", "Готовься к ЕГЭ на максимум",
        "-fill", "#94A3B8", "-font", FONT_REG, "-pointsize", "32",
        "-gravity", "North", "-annotate", "+0+400", "2 574 слова   ·   Задания 4 и 9–15   ·   Разбор каждого правила",
        "-fill", "#38BDF8",
        "-draw", "roundrectangle 440,484 1060,582 28,28",
        "-fill", "#020617", "-font", FONT_DISPLAY, "-pointsize", "36",
        "-gravity", "North", "-annotate", "+0+510", "Начни тренировку сейчас",
        im_out(f"{OUT}/s7_content.png"),
    ])

    cmd = [
        "convert", "-size", "900x84", "xc:none",
        "-fill", "rgba(15,23,42,0.82)",
        "-stroke", "rgba(56,189,248,0.38)", "-strokewidth", "1.5",
        "-draw", "roundrectangle 170,12 730,72 30,30",
    ]
    add_rich_line(
        cmd,
        [
            ("Создано", "#94A3B8"),
            ("__GAP__:14", ""),
            ("Зорогляном Лёвой", "#F1F5F9"),
        ],
        FONT_BOLD, 28, 450, 23,
    )
    cmd.append(im_out(f"{OUT}/s7_credit.png"))
    run(cmd)


def make_scene7_epic():
    """NEW: Epic post-credits climax — expanding shockwave ring, light beam, monumental headline."""
    # Shockwave glowing ring (1000x1000 transparent canvas)
    run([
        "convert", "-size", "1000x1000", "xc:none",
        "-fill", "none",
        "-stroke", "rgba(56,189,248,0.52)", "-strokewidth", "18",
        "-draw", "circle 500,500 500,120",
        "-stroke", "rgba(52,211,153,0.45)", "-strokewidth", "6",
        "-draw", "circle 500,500 500,150",
        "-blur", "0x8",
        im_out(f"{OUT}/s7_shockwave.png"),
    ])

    # Horizontal bright sky-emerald horizon light beam
    run([
        "convert", "-size", "1920x120", "xc:none",
        "-fill", "rgba(56,189,248,0.22)",
        "-draw", "rectangle 0,52 960,68",
        "-fill", "rgba(52,211,153,0.22)",
        "-draw", "rectangle 960,52 1920,68",
        "-blur", "0x18",
        "-fill", "rgba(224,242,254,0.85)",
        "-draw", "roundrectangle 260,58 1660,62 2,2",
        im_out(f"{OUT}/s7_beam.png"),
    ])

    # Monumental headline + subtitle + signature
    cmd = [
        "convert", "-size", "1680x560", "xc:none",
        "-stroke", "none", "-fill", "#34D399",
        "-font", FONT_MONO, "-pointsize", "26",
        "-gravity", "North", "-annotate", "+0+42", "ЕДИНОЕ СООБЩЕСТВО   ·   ЕДИНАЯ ЦЕЛЬ",
    ]
    add_rich_line(
        cmd,
        [
            ("ВМЕСТЕ", "#F8FAFC"),
            ("__GAP__:34", ""),
            ("—", "#38BDF8"),
            ("__GAP__:34", ""),
            ("К", "#F8FAFC"),
            ("__GAP__:34", ""),
            ("100 БАЛЛАМ", "#34D399"),
        ],
        FONT_DISPLAY, 118, 840, 112,
    )
    cmd += [
        "-stroke", "none", "-fill", "#BAE6FD",
        "-font", FONT_BOLD, "-pointsize", "38",
        "-gravity", "North", "-annotate", "+0+326",
        "Добавляй слова   ·   Улучшай базу   ·   Побеждай ЕГЭ",
        # Bottom signature pill
        "-fill", "rgba(15,23,42,0.88)",
        "-stroke", "rgba(52,211,153,0.50)", "-strokewidth", "2",
        "-draw", "roundrectangle 410,428 1270,496 34,34",
        "-stroke", "none", "-fill", "#E2E8F0",
        "-font", FONT_MONO, "-pointsize", "24",
        "-gravity", "North", "-annotate", "+0+448",
        "ОРФОГРАФИКА   ·   СОЗДАНО ЗОРОГЛЯНОМ ЛЁВОЙ",
    ]
    cmd.append(im_out(f"{OUT}/s7_epic.png"))
    run(cmd)


if __name__ == "__main__":
    make_bg()
    make_orb("orb_sky.png", 1000, "56,189,248", "0.26")
    make_orb("orb_indigo.png", 950, "99,102,241", "0.24")
    make_orb("orb_emerald.png", 860, "16,185,129", "0.20")
    make_scene1()
    make_scene2()
    make_scene3()
    make_scene4()
    make_scene5()
    make_scene6()
    make_scene7_community()
    make_scene7_finale()
    make_scene7_epic()
    print("Generated assets:", sorted(os.listdir(OUT)))
