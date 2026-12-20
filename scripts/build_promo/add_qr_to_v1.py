#!/usr/bin/env python3
"""Update the first 25s Orfografika promo video (v1) with a dynamic, readable QR ending."""
import os
import re
import shutil
import subprocess
import sys

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", ".."))
VIDEOS_DIR = os.path.join(ROOT, "scripts", "build_promo", "videos")
V1_VIDEO = os.path.join(VIDEOS_DIR, "orfografika-v1-25s.mp4")
BACKUP_VIDEO = "/tmp/v1_qr_build/v1_orig_backup.mp4"
QR_SOURCE = os.path.join(ROOT, "public", "assets", "aistudio", "Orf_app_QR_08aaf87c.png")
WORK = "/tmp/v1_qr_build"
ASSETS = os.path.join(WORK, "assets")

FONT_DISPLAY = "/usr/share/fonts/truetype/noto/NotoSansDisplay-Bold.ttf"
FONT_BOLD = "/usr/share/fonts/truetype/noto/NotoSans-Bold.ttf"
FONT_REG = "/usr/share/fonts/truetype/noto/NotoSans-Regular.ttf"

FPS = 30
CUT_TIME = 20.8333333  # frame 625 at 30fps (exact fade-out trough after Scene 4)
TOTAL_TIME = 25.0
OUTRO_DUR = TOTAL_TIME - CUT_TIME  # 4.1666667s (125 frames)

# Layout geometry (1920x1080)
# Left column: center_x = 610 (fits cleanly in x=110..1110)
LEFT_CX = 610
# Right column: QR card (568 x 684) centered at x = 1484 (x=1200..1768, y=198..882)
QR_CARD_W = 568
QR_CARD_H = 684
QR_CARD_X = 1200
QR_CARD_Y = 198
QR_SIZE = 492  # Exact 41 x 12 px lossless integer scaling of the QR matrix!
QR_OFF_X = (QR_CARD_W - QR_SIZE) // 2  # 38
QR_OFF_Y = 34


def run(cmd):
    subprocess.run(cmd, check=True)


def im_out(path):
    return f"PNG32:{path}"


def measure_width(text, font, pointsize):
    res = subprocess.run(
        [
            "convert", "-font", font, "-pointsize", str(pointsize),
            f"label:{text}", "-format", "%w", "info:",
        ],
        check=True, capture_output=True, text=True,
    )
    m = re.search(r"\d+", res.stdout)
    return int(m.group(0)) if m else 0


def add_rich_line(cmd, parts, font, pointsize, center_x, top_y, default_color="#F8FAFC"):
    widths = [measure_width(txt, font, pointsize) for txt, _ in parts]
    cur_x = int(center_x - sum(widths) // 2)
    cmd += ["-font", font, "-pointsize", str(pointsize), "-stroke", "none", "-gravity", "NorthWest"]
    for (txt, col), w in zip(parts, widths):
        cmd += ["-fill", col or default_color, "-annotate", f"+{cur_x}+{int(top_y)}", txt]
        cur_x += w


def build_assets():
    os.makedirs(ASSETS, exist_ok=True)

    # 1. Background matching original v1 dark blue grid
    run([
        "convert", "-size", "1920x1080", "xc:#060911",
        "-stroke", "rgba(56,189,248,0.045)", "-strokewidth", "1",
        "-draw",
        " ".join(
            [f"line {x},0 {x},1080" for x in range(0, 1921, 96)]
            + [f"line 0,{y} 1920,{y}" for y in range(0, 1081, 96)]
        ),
        im_out(f"{ASSETS}/bg.png"),
    ])

    # 2. Ambient glowing orbs
    run([
        "convert", "-size", "920x920",
        "radial-gradient:rgba(56,189,248,0.20)-rgba(56,189,248,0)",
        im_out(f"{ASSETS}/orb_blue.png"),
    ])
    run([
        "convert", "-size", "860x860",
        "radial-gradient:rgba(16,185,129,0.16)-rgba(16,185,129,0)",
        im_out(f"{ASSETS}/orb_emerald.png"),
    ])
    run([
        "convert", "-size", "780x780",
        "radial-gradient:rgba(99,102,241,0.14)-rgba(99,102,241,0)",
        im_out(f"{ASSETS}/orb_indigo.png"),
    ])

    # 3. Subtle floating bokeh particles (kept away from QR plate center)
    pts_a = [
        (160, 260, 4, "rgba(56,189,248,0.45)"),
        (310, 820, 5, "rgba(56,189,248,0.35)"),
        (520, 175, 3, "rgba(16,185,129,0.45)"),
        (980, 230, 4, "rgba(56,189,248,0.38)"),
        (1090, 910, 3, "rgba(99,102,241,0.50)"),
        (1820, 310, 4, "rgba(16,185,129,0.42)"),
        (1845, 760, 5, "rgba(56,189,248,0.34)"),
    ]
    draw_a = " ".join(f"circle {x},{y} {x+r},{y}" for x, y, r, _ in pts_a)
    cmd_pa = ["convert", "-size", "1920x1080", "xc:none", "-stroke", "none"]
    for x, y, r, col in pts_a:
        cmd_pa += ["-fill", col, "-draw", f"circle {x},{y} {x+r},{y}"]
    cmd_pa += ["-blur", "0x1.4", im_out(f"{ASSETS}/particles_a.png")]
    run(cmd_pa)

    pts_b = [
        (120, 610, 3, "rgba(16,185,129,0.36)"),
        (430, 955, 4, "rgba(56,189,248,0.32)"),
        (820, 120, 3, "rgba(56,189,248,0.38)"),
        (1140, 430, 2, "rgba(148,163,184,0.42)"),
        (1790, 165, 3, "rgba(56,189,248,0.40)"),
        (1870, 520, 4, "rgba(99,102,241,0.38)"),
    ]
    cmd_pb = ["convert", "-size", "1920x1080", "xc:none", "-stroke", "none"]
    for x, y, r, col in pts_b:
        cmd_pb += ["-fill", col, "-draw", f"circle {x},{y} {x+r},{y}"]
    cmd_pb += ["-blur", "0x1.1", im_out(f"{ASSETS}/particles_b.png")]
    run(cmd_pb)

    # 4. Left column elements (exact v1 aesthetic)
    # 4a. Top badge pill (width=620, height=58)
    run([
        "convert", "-size", "620x58", "xc:none",
        "-fill", "rgba(15,22,36,0.90)",
        "-stroke", "rgba(56,189,248,0.45)", "-strokewidth", "2",
        "-draw", "roundrectangle 2,2 617,55 28,28",
        "-font", FONT_BOLD, "-pointsize", "22", "-fill", "#38BDF8",
        "-stroke", "none", "-gravity", "Center",
        "-annotate", "+0+0", "ТРЕНАЖЁР  ЕГЭ  ПО  РУССКОМУ  ЯЗЫКУ",
        im_out(f"{ASSETS}/left_badge.png"),
    ])

    # 4b. Main brand title «Орфографика»
    run([
        "convert", "-size", "960x165", "xc:none",
        "-font", FONT_DISPLAY, "-pointsize", "118", "-fill", "#F8FAFC",
        "-gravity", "Center", "-annotate", "+0+0", "Орфографика",
        im_out(f"{ASSETS}/left_title.png"),
    ])

    # 4c. Subtitle «Готовься к ЕГЭ на максимум»
    run([
        "convert", "-size", "960x78", "xc:none",
        "-font", FONT_BOLD, "-pointsize", "46", "-fill", "#38BDF8",
        "-gravity", "Center", "-annotate", "+0+0", "Готовься к ЕГЭ на максимум",
        im_out(f"{ASSETS}/left_tagline.png"),
    ])

    # 4d. Meta features line
    run([
        "convert", "-size", "960x50", "xc:none",
        "-font", FONT_REG, "-pointsize", "27", "-fill", "#94A3B8",
        "-gravity", "Center",
        "-annotate", "+0+0", "2 574 слова  ·  Задания 4 и 9–15  ·  Разбор правил",
        im_out(f"{ASSETS}/left_meta.png"),
    ])

    # 4e. CTA button + soft glow + sheen mask
    run([
        "convert", "-size", "570x92", "xc:none",
        "-fill", "#38BDF8", "-stroke", "none",
        "-draw", "roundrectangle 4,4 565,87 30,30",
        "-font", FONT_BOLD, "-pointsize", "33", "-fill", "#060911",
        "-gravity", "Center", "-annotate", "+0+0", "Начни тренировку сейчас",
        im_out(f"{ASSETS}/left_cta.png"),
    ])
    run([
        "convert", "-size", "670x180", "xc:none",
        "-fill", "rgba(56,189,248,0.42)", "-stroke", "none",
        "-draw", "roundrectangle 54,48 615,131 38,38",
        "-blur", "0x22",
        im_out(f"{ASSETS}/cta_glow.png"),
    ])
    run([
        "convert", "-size", "570x92", "xc:black",
        "-fill", "white", "-stroke", "none",
        "-draw", "roundrectangle 4,4 565,87 30,30",
        im_out(f"{ASSETS}/cta_mask.png"),
    ])
    # Diagonal sheen bar that sweeps horizontally across the button
    run([
        "convert", "-size", "160x92", "xc:none",
        "-fill", "rgba(255,255,255,0.42)", "-stroke", "none",
        "-draw", "polygon 52,0 132,0 80,92 0,92",
        "-blur", "0x5",
        im_out(f"{ASSETS}/cta_sheen.png"),
    ])

    # 4f. Creator pill «Создано Зорогляном Лёвой»
    cmd_cr = [
        "convert", "-size", "540x68", "xc:none",
        "-fill", "rgba(15,22,36,0.92)",
        "-stroke", "rgba(56,189,248,0.42)", "-strokewidth", "2",
        "-draw", "roundrectangle 2,2 537,65 32,32",
    ]
    add_rich_line(
        cmd_cr,
        [("Создано  ", "#94A3B8"), ("Зорогляном Лёвой", "#F8FAFC")],
        FONT_BOLD, 27, 270, 14,
    )
    cmd_cr.append(im_out(f"{ASSETS}/left_creator.png"))
    run(cmd_cr)

    # 5. Pulsing chevron arrow pointing from CTA toward QR card
    run([
        "convert", "-size", "72x64", "xc:none",
        "-draw",
        "fill none stroke #38BDF8 stroke-width 6 stroke-linecap round stroke-linejoin round "
        "polyline 12,12 34,32 12,52 "
        "stroke rgba(16,185,129,0.92) stroke-width 6 stroke-linecap round stroke-linejoin round "
        "polyline 36,12 58,32 36,52",
        im_out(f"{ASSETS}/arrow_hint.png"),
    ])

    # 6. Soft pulsing halo behind QR card
    run([
        "convert", "-size", "760x860", "xc:none",
        "-fill", "rgba(56,189,248,0.28)", "-stroke", "none",
        "-draw", "roundrectangle 96,88 664,772 52,52",
        "-blur", "0x36",
        im_out(f"{ASSETS}/qr_halo.png"),
    ])

    # 7. Lossless integer-scaled QR code (41 x 12 = 492x492, pure #000000 on #FFFFFF!)
    run([
        "convert", QR_SOURCE,
        "-sample", "41x41!",
        "-sample", f"{QR_SIZE}x{QR_SIZE}!",
        "-colorspace", "sRGB",
        im_out(f"{ASSETS}/qr_sharp.png"),
    ])

    # Slightly rounded crisp white plate mask (keeps full 4-module quiet zone untouched)
    run([
        "convert", "-size", f"{QR_SIZE}x{QR_SIZE}", "xc:none",
        "-fill", "white", "-stroke", "none",
        "-draw", f"roundrectangle 0,0 {QR_SIZE-1},{QR_SIZE-1} 24,24",
        im_out(f"{ASSETS}/qr_round_mask.png"),
    ])
    run([
        "convert", f"{ASSETS}/qr_sharp.png",
        f"{ASSETS}/qr_round_mask.png",
        "-alpha", "off", "-compose", "CopyOpacity", "-composite",
        im_out(f"{ASSETS}/qr_plate.png"),
    ])

    # 8. Sleek dark glass QR card with crisp border + Russian caption below QR
    cmd_card = [
        "convert", "-size", f"{QR_CARD_W}x{QR_CARD_H}", "xc:none",
        "-fill", "rgba(11,17,30,0.95)",
        "-stroke", "rgba(56,189,248,0.68)", "-strokewidth", "3",
        "-draw", f"roundrectangle 2,2 {QR_CARD_W-3},{QR_CARD_H-3} 36,36",
        # Subtle inner top accent bar
        "-fill", "rgba(56,189,248,0.18)", "-stroke", "none",
        "-draw", f"roundrectangle 44,14 {QR_CARD_W-45},18 2,2",
        # Composite crisp white QR plate
        f"{ASSETS}/qr_plate.png", "-geometry", f"+{QR_OFF_X}+{QR_OFF_Y}", "-composite",
    ]
    # Subtle outer frame line around QR plate
    cmd_card += [
        "-fill", "none", "-stroke", "rgba(255,255,255,0.22)", "-strokewidth", "2",
        "-draw",
        f"roundrectangle {QR_OFF_X-2},{QR_OFF_Y-2} {QR_OFF_X+QR_SIZE+1},{QR_OFF_Y+QR_SIZE+1} 26,26",
    ]
    # Caption lines under the QR plate
    add_rich_line(
        cmd_card,
        [("Наведи камеру", "#F8FAFC")],
        FONT_BOLD, 34, QR_CARD_W // 2, QR_OFF_Y + QR_SIZE + 28,
    )
    add_rich_line(
        cmd_card,
        [("и начни тренировку", "#38BDF8")],
        FONT_BOLD, 25, QR_CARD_W // 2, QR_OFF_Y + QR_SIZE + 78,
    )
    cmd_card.append(im_out(f"{ASSETS}/qr_card.png"))
    run(cmd_card)

    # 9. Four animated viewfinder L-brackets framing the QR card corners (zero QR overlap!)
    br_specs = [
        ("br_tl.png", "polyline 46,6 14,6 6,14 6,46"),
        ("br_tr.png", "polyline 6,6 38,6 46,14 46,46"),
        ("br_bl.png", "polyline 6,6 6,38 14,46 46,46"),
        ("br_br.png", "polyline 46,6 46,38 38,46 6,46"),
    ]
    for fname, poly in br_specs:
        run([
            "convert", "-size", "52x52", "xc:none",
            "-draw",
            f"fill none stroke #10B981 stroke-width 5 stroke-linecap round stroke-linejoin round {poly}",
            im_out(f"{ASSETS}/{fname}"),
        ])


def build_cta_animated_mov():
    """Render the CTA button with a clipped diagonal light sheen sweeping twice across it."""
    out = os.path.join(WORK, "cta_anim.mov")
    # Slide sheen at u=1.35..1.95s and u=2.80..3.40s
    sheen_x = (
        "if(between(t,1.30,1.95),-170+((t-1.30)/0.65)*760,"
        "if(between(t,2.75,3.40),-170+((t-2.75)/0.65)*760,-300))"
    )
    fc = (
        f"[0:v]format=rgba[btn];"
        f"[1:v]format=rgba[sh];"
        f"[2:v]format=gray[msk];"
        f"[btn][sh]overlay=x='{sheen_x}':y=0:eval=frame[lit];"
        f"[lit][msk]alphamerge,format=rgba[out]"
    )
    run([
        "ffmpeg", "-y", "-v", "error",
        "-loop", "1", "-t", f"{OUTRO_DUR:.6f}", "-framerate", str(FPS), "-i", f"{ASSETS}/left_cta.png",
        "-loop", "1", "-t", f"{OUTRO_DUR:.6f}", "-framerate", str(FPS), "-i", f"{ASSETS}/cta_sheen.png",
        "-loop", "1", "-t", f"{OUTRO_DUR:.6f}", "-framerate", str(FPS), "-i", f"{ASSETS}/cta_mask.png",
        "-filter_complex", fc,
        "-map", "[out]",
        "-c:v", "qtrle",
        "-pix_fmt", "argb",
        "-t", f"{OUTRO_DUR:.6f}",
        out,
    ])
    return out


def render_outro_segment(cta_mov):
    """Render the 4.17s dynamic QR ending scene at 1920x1080@30fps."""
    out = os.path.join(WORK, "seg_outro.mp4")

    # Cubic ease-out helper in FFmpeg expr for entrance over [t0, t0+dur]
    def ease_out(t0, dur):
        p = f"clip((t-{t0})/{dur},0,1)"
        return f"(1-pow(1-{p},3))"

    # Gentle vertical float for QR card after entrance settles
    qr_float = "if(gt(t,0.58),5.5*sin(2*PI*(t-0.58)/2.4),0)"
    qr_x_expr = f"{QR_CARD_X}+62*(1-{ease_out(0.14, 0.44)})"
    qr_y_expr = f"{QR_CARD_Y}+({qr_float})"

    # Breathing offset for the 4 viewfinder L-brackets around the QR card
    br_pad = "16+5*sin(2*PI*t/1.8)"

    # Progress bar continues seamlessly from x=1600 to x=1920 over OUTRO_DUR
    prog_expr = f"1600+320*clip(t/{OUTRO_DUR:.4f},0,1)"

    inputs = [
        ("bg.png", False),            # 0
        ("orb_blue.png", False),      # 1
        ("orb_emerald.png", False),   # 2
        ("orb_indigo.png", False),    # 3
        ("particles_a.png", False),   # 4
        ("particles_b.png", False),   # 5
        ("left_badge.png", False),    # 6
        ("left_title.png", False),    # 7
        ("left_tagline.png", False),  # 8
        ("left_meta.png", False),     # 9
        ("cta_glow.png", False),      # 10
        (cta_mov, True),              # 11 (animated MOV)
        ("left_creator.png", False),  # 12
        ("arrow_hint.png", False),    # 13
        ("qr_halo.png", False),       # 14
        ("qr_card.png", False),       # 15
        ("br_tl.png", False),         # 16
        ("br_tr.png", False),         # 17
        ("br_bl.png", False),         # 18
        ("br_br.png", False),         # 19
    ]

    cmd = ["ffmpeg", "-y", "-v", "error"]
    for path, is_mov in inputs:
        if is_mov:
            cmd += ["-i", path]
        else:
            cmd += ["-loop", "1", "-t", f"{OUTRO_DUR:.6f}", "-framerate", str(FPS), "-i", f"{ASSETS}/{path}"]

    # Subtle fades for staggered entrance
    fc_parts = [
        # Pre-fade foreground elements cleanly
        "[6:v]format=rgba,fade=t=in:st=0.06:d=0.32:alpha=1[v_badge]",
        "[7:v]format=rgba,fade=t=in:st=0.10:d=0.36:alpha=1[v_title]",
        "[8:v]format=rgba,fade=t=in:st=0.22:d=0.34:alpha=1[v_tag]",
        "[9:v]format=rgba,fade=t=in:st=0.30:d=0.34:alpha=1[v_meta]",
        "[10:v]format=rgba,fade=t=in:st=0.36:d=0.40:alpha=1,colorchannelmixer=aa=0.85[v_ctaglow]",
        "[11:v]format=rgba,fade=t=in:st=0.34:d=0.32:alpha=1[v_cta]",
        "[12:v]format=rgba,fade=t=in:st=0.46:d=0.34:alpha=1[v_creator]",
        "[13:v]format=rgba,fade=t=in:st=0.65:d=0.35:alpha=1[v_arrow]",
        "[14:v]format=rgba,fade=t=in:st=0.18:d=0.45:alpha=1[v_qrhalo]",
        "[15:v]format=rgba,fade=t=in:st=0.14:d=0.36:alpha=1[v_qrcard]",
        "[16:v]format=rgba,fade=t=in:st=0.52:d=0.30:alpha=1[v_btl]",
        "[17:v]format=rgba,fade=t=in:st=0.52:d=0.30:alpha=1[v_btr]",
        "[18:v]format=rgba,fade=t=in:st=0.52:d=0.30:alpha=1[v_bbl]",
        "[19:v]format=rgba,fade=t=in:st=0.52:d=0.30:alpha=1[v_bbr]",
        "[4:v]format=rgba,fade=t=in:st=0.05:d=0.45:alpha=1[v_pa]",
        "[5:v]format=rgba,fade=t=in:st=0.10:d=0.45:alpha=1[v_pb]",

        # Background + gently drifting ambient orbs
        "[0:v][1:v]overlay=x='110+46*sin(2*PI*t/3.8)':y='50+34*cos(2*PI*t/4.4)':eval=frame[b1]",
        "[b1][2:v]overlay=x='1060+38*cos(2*PI*t/3.4)':y='120+40*sin(2*PI*t/3.9)':eval=frame[b2]",
        "[b2][3:v]overlay=x='540+60*sin(2*PI*t/4.2)':y='460-28*sin(2*PI*t/3.6)':eval=frame[b3]",

        # Floating bokeh particles (2 gentle upward parallax speeds)
        "[b3][v_pa]overlay=x='14*sin(2*PI*t/4.0)':y='-26*t':eval=frame[b4]",
        "[b4][v_pb]overlay=x='-12*cos(2*PI*t/3.6)':y='-40*t':eval=frame[b5]",

        # Left column elements (center_x = 610)
        f"[b5][v_badge]overlay=x={LEFT_CX-310}:y='226-22*(1-{ease_out(0.06, 0.36)})':eval=frame[l1]",
        f"[l1][v_title]overlay=x='{LEFT_CX-480}-38*(1-{ease_out(0.10, 0.40)})':y=316:eval=frame[l2]",
        f"[l2][v_tag]overlay=x={LEFT_CX-480}:y='480+18*(1-{ease_out(0.22, 0.36)})':eval=frame[l3]",
        f"[l3][v_meta]overlay=x={LEFT_CX-480}:y='560+14*(1-{ease_out(0.30, 0.36)})':eval=frame[l4]",
        f"[l4][v_ctaglow]overlay=x={LEFT_CX-335}:y='596+18*(1-{ease_out(0.34, 0.36)})':eval=frame[l5]",
        f"[l5][v_cta]overlay=x={LEFT_CX-285}:y='640+18*(1-{ease_out(0.34, 0.36)})':eval=frame[l6]",
        f"[l6][v_creator]overlay=x={LEFT_CX-270}:y='774+16*(1-{ease_out(0.46, 0.36)})':eval=frame[l7]",

        # Pulsing chevron arrow pointing from CTA button right edge -> QR card
        "[l7][v_arrow]overlay=x='1098+8*sin(2*PI*t/1.15)':y=654:eval=frame[l8]",

        # Right column QR halo + card (smooth slide-in + gentle living float)
        f"[l8][v_qrhalo]overlay=x='{qr_x_expr}-96':y='{qr_y_expr}-88':eval=frame[r1]",
        f"[r1][v_qrcard]overlay=x='{qr_x_expr}':y='{qr_y_expr}':eval=frame[r2]",

        # 4 breathing viewfinder L-brackets framing the QR card corners
        f"[r2][v_btl]overlay=x='{qr_x_expr}-({br_pad})':y='{qr_y_expr}-({br_pad})':eval=frame[r3]",
        f"[r3][v_btr]overlay=x='{qr_x_expr}+{QR_CARD_W}-52+({br_pad})':y='{qr_y_expr}-({br_pad})':eval=frame[r4]",
        f"[r4][v_bbl]overlay=x='{qr_x_expr}-({br_pad})':y='{qr_y_expr}+{QR_CARD_H}-52+({br_pad})':eval=frame[r5]",
        f"[r5][v_bbr]overlay=x='{qr_x_expr}+{QR_CARD_W}-52+({br_pad})':y='{qr_y_expr}+{QR_CARD_H}-52+({br_pad})':eval=frame[r6]",

        # Seamless bottom sky-blue progress bar finishing the 25s video
        f"[r6]drawbox=x=0:y=1072:w=1920:h=8:color=0x0B111E@0.85:t=fill,"
        f"drawbox=x=0:y=1072:w=1920:h=8:color=0x38BDF8@1:t=fill:replace=0:"
        f"enable='lt(t,0)',"
        f"crop=1920:1080:0:0[pbase]",
    ]

    # Dynamic progress bar via moving blue bar crop/overlay (zero drawbox w-expr limits)
    # Build a clean 1920x8 blue bar input by adding it inline with color source
    fc_parts[-1] = (
        f"[r6]drawbox=x=0:y=1072:w=1920:h=8:color=0x0B111E@0.9:t=fill[pbase];"
        f"color=c=0x38BDF8:s=1920x8:r={FPS}:d={OUTRO_DUR:.6f}[pbar];"
        f"[pbase][pbar]overlay=x='-1920+({prog_expr})':y=1072:eval=frame[pfin];"
        # Clean subtle fade-in at cut point + crisp short fade-out at very end
        f"[pfin]fade=t=in:st=0:d=0.18,fade=t=out:st={OUTRO_DUR-0.38:.4f}:d=0.38,"
        f"format=yuv420p[out]"
    )

    cmd += [
        "-filter_complex", ";".join(fc_parts),
        "-map", "[out]",
        "-c:v", "libx264",
        "-profile:v", "main",
        "-level:v", "4.0",
        "-preset", "medium",
        "-crf", "16",
        "-pix_fmt", "yuv420p",
        "-r", str(FPS),
        "-t", f"{OUTRO_DUR:.6f}",
        out,
    ]
    run(cmd)
    return out


def assemble_final_video(outro_mp4):
    if not os.path.exists(BACKUP_VIDEO):
        print(f"ERROR: Backup original video not found at {BACKUP_VIDEO}", file=sys.stderr)
        sys.exit(1)

    head_mp4 = os.path.join(WORK, "seg_head.mp4")
    audio_aac = os.path.join(WORK, "orig_audio.aac")
    concat_txt = os.path.join(WORK, "concat.txt")
    final_tmp = os.path.join(WORK, "v1_with_qr_final.mp4")

    # 1. Extract exact original Scenes 1-4 (0.00 -> 20.833333s)
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", BACKUP_VIDEO,
        "-t", f"{CUT_TIME:.6f}",
        "-an",
        "-c:v", "libx264", "-profile:v", "main", "-level:v", "4.0",
        "-preset", "medium", "-crf", "16", "-pix_fmt", "yuv420p", "-r", str(FPS),
        head_mp4,
    ])

    # 2. Extract exact original 25s audio track (re-encode clean AAC-LC 48kHz stereo for universal mux)
    run([
        "ffmpeg", "-y", "-v", "error",
        "-i", BACKUP_VIDEO,
        "-vn",
        "-c:a", "aac", "-profile:a", "aac_low", "-b:a", "192k", "-ar", "48000", "-ac", "2",
        audio_aac,
    ])

    with open(concat_txt, "w", encoding="utf-8") as f:
        f.write(f"file '{head_mp4}'\n")
        f.write(f"file '{outro_mp4}'\n")

    # 3. Concat + mux with universal compatibility flags (Windows, macOS QuickTime, mobile, web)
    run([
        "ffmpeg", "-y", "-v", "error",
        "-f", "concat", "-safe", "0", "-i", concat_txt,
        "-i", audio_aac,
        "-map", "0:v:0", "-map", "1:a:0",
        "-c:v", "libx264", "-profile:v", "main", "-level:v", "4.0",
        "-preset", "medium", "-crf", "18", "-pix_fmt", "yuv420p",
        "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709",
        "-c:a", "copy",
        "-brand", "mp42",
        "-movflags", "+faststart",
        "-t", f"{TOTAL_TIME:.6f}",
        final_tmp,
    ])

    shutil.copy2(final_tmp, V1_VIDEO)
    print(f"SUCCESS: Updated {V1_VIDEO}")


def main():
    build_assets()
    print("Assets built.")
    cta_mov = build_cta_animated_mov()
    print("CTA animation built.")
    outro_mp4 = render_outro_segment(cta_mov)
    print("Outro segment rendered.")
    assemble_final_video(outro_mp4)


if __name__ == "__main__":
    main()
