#!/usr/bin/env python3
"""Generate a high-energy 150 BPM Phrygian breakbeat + metallic synth soundtrack (25.0s stereo WAV)."""
import math
import os
import random
import struct
import wave

OUT = os.environ.get("PROMO_V3_AUDIO", "/tmp/build_promo_v3/soundtrack.wav")
os.makedirs(os.path.dirname(OUT), exist_ok=True)

SR = 48000
DUR = 25.0
N = int(SR * DUR)
BPM = 150.0
BEAT = 60.0 / BPM  # 0.40 s per beat

L = [0.0] * N
R = [0.0] * N


def midi_hz(m):
    return 440.0 * (2.0 ** ((m - 69.0) / 12.0))


def clamp(x, lo=-1.0, hi=1.0):
    return lo if x < lo else (hi if x > hi else x)


def tanh_sat(x, drive=1.0):
    y = x * drive
    if y > 4.0:
        return 1.0
    if y < -4.0:
        return -1.0
    return math.tanh(y)


def add_stereo(start_s, l_buf, r_buf, gain=1.0):
    i0 = int(start_s * SR)
    length = len(l_buf)
    if i0 >= N:
        return
    end = min(N, i0 + length)
    for idx in range(end - i0):
        L[i0 + idx] += l_buf[idx] * gain
        R[i0 + idx] += r_buf[idx] * gain


def add_mono(start_s, buf, gain=1.0, pan=0.0):
    # constant-power pan in [-1, 1]
    gl = gain * math.cos((pan + 1.0) * math.pi * 0.25)
    gr = gain * math.sin((pan + 1.0) * math.pi * 0.25)
    i0 = int(start_s * SR)
    if i0 >= N:
        return
    end = min(N, i0 + len(buf))
    for idx in range(end - i0):
        s = buf[idx]
        L[i0 + idx] += s * gl
        R[i0 + idx] += s * gr


# ---------- Drum & FX generators ----------
def make_kick(dur=0.28, sub_end=44.0, click=0.45):
    n = int(SR * dur)
    out = [0.0] * n
    ph = 0.0
    rng = random.Random(101)
    for i in range(n):
        t = i / SR
        freq = sub_end + 175.0 * math.exp(-t * 36.0)
        ph += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 11.5)
        body = math.sin(ph) * env
        tr = (rng.random() * 2.0 - 1.0) * math.exp(-t * 180.0) * click
        out[i] = tanh_sat(body * 1.4 + tr, 1.55)
    return out


def make_snare(dur=0.21, bright=1.0, tone_hz=205.0):
    n = int(SR * dur)
    out = [0.0] * n
    rng = random.Random(202)
    ph = 0.0
    prev = 0.0
    for i in range(n):
        t = i / SR
        f = tone_hz + 95.0 * math.exp(-t * 45.0)
        ph += 2.0 * math.pi * f / SR
        body = math.sin(ph) * math.exp(-t * 28.0) * 0.65
        noise = rng.random() * 2.0 - 1.0
        hp = noise - 0.68 * prev
        prev = noise
        snap = hp * math.exp(-t * (17.0 / bright)) * 0.90
        out[i] = tanh_sat(body + snap, 1.35)
    return out


def make_hat(dur=0.055, decay=52.0, seed=303):
    n = int(SR * dur)
    out = [0.0] * n
    rng = random.Random(seed)
    prev1 = 0.0
    prev2 = 0.0
    # metallic square cluster + crisp noise
    freqs = (3180.0, 4420.0, 5810.0, 7290.0)
    for i in range(n):
        t = i / SR
        metal = 0.0
        for fq in freqs:
            metal += 1.0 if math.sin(2.0 * math.pi * fq * t) > 0.0 else -1.0
        metal *= 0.14
        ns = rng.random() * 2.0 - 1.0
        hp = ns - 0.85 * prev1 + 0.20 * prev2
        prev2 = prev1
        prev1 = ns
        env = math.exp(-t * decay)
        out[i] = (hp * 0.72 + metal) * env
    return out


def make_impact(dur=1.25, base_hz=42.0):
    n = int(SR * dur)
    l_out = [0.0] * n
    r_out = [0.0] * n
    rng = random.Random(404)
    ph = 0.0
    lp = 0.0
    for i in range(n):
        t = i / SR
        f = base_hz + 140.0 * math.exp(-t * 14.0)
        ph += 2.0 * math.pi * f / SR
        sub = math.sin(ph) * math.exp(-t * 3.1)
        ns = rng.random() * 2.0 - 1.0
        lp = lp * 0.82 + ns * 0.18
        boom = tanh_sat(sub * 1.45 + lp * math.exp(-t * 7.5) * 0.85, 1.4)
        l_out[i] = boom
        r_out[i] = boom * 0.96 + (lp * math.exp(-t * 9.0) * 0.18)
    return l_out, r_out


def make_whoosh(dur=0.45, rise=True, seed=505):
    n = int(SR * dur)
    l_out = [0.0] * n
    r_out = [0.0] * n
    rng = random.Random(seed)
    lp_l = 0.0
    lp_r = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        env = (p ** 2.2) if rise else ((1.0 - p) ** 2.0)
        cut = 0.04 + (0.65 * (p ** 1.7) if rise else 0.65 * ((1.0 - p) ** 1.5))
        n1 = rng.random() * 2.0 - 1.0
        n2 = rng.random() * 2.0 - 1.0
        lp_l += cut * (n1 - lp_l)
        lp_r += cut * (n2 - lp_r)
        l_out[i] = lp_l * env
        r_out[i] = lp_r * env
    return l_out, r_out


def make_cowbell(midi_note, dur=0.19):
    """Aggressive phonk-style metallic cowbell / FM stab."""
    n = int(SR * dur)
    out = [0.0] * n
    f1 = midi_hz(midi_note)
    f2 = f1 * 1.488  # classic TR-808 cowbell metallic ratio
    for i in range(n):
        t = i / SR
        s1 = 1.0 if math.sin(2.0 * math.pi * f1 * t) >= 0.0 else -1.0
        s2 = 1.0 if math.sin(2.0 * math.pi * f2 * t) >= 0.0 else -1.0
        body = (0.58 * s1 + 0.42 * s2)
        tone = math.sin(2.0 * math.pi * f1 * t) * 0.35
        env = math.exp(-t * 16.5) * (1.0 - math.exp(-t * 500.0))
        out[i] = tanh_sat((body * 0.65 + tone) * env, 1.5)
    return out


def make_acid_bass(midi_note, dur=0.22, cutoff_start=0.52, cutoff_end=0.10):
    """Punchy distorted D-Phrygian saw/square bass."""
    n = int(SR * dur)
    out = [0.0] * n
    f = midi_hz(midi_note)
    ph1 = 0.0
    ph2 = 0.25
    lp = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        ph1 = (ph1 + f / SR) % 1.0
        ph2 = (ph2 + (f * 1.006) / SR) % 1.0
        saw = (2.0 * ph1 - 1.0) * 0.55 + (2.0 * ph2 - 1.0) * 0.30
        sub = math.sin(2.0 * math.pi * f * 0.5 * t) * 0.42
        cut = cutoff_end + (cutoff_start - cutoff_end) * math.exp(-t * 16.0)
        lp += cut * (saw - lp)
        env = (1.0 - math.exp(-t * 320.0)) * math.exp(-p * 3.8)
        out[i] = tanh_sat((lp * 1.35 + sub) * env, 1.55)
    return out


def make_supersaw_chord(midi_notes, dur=2.2, gain=0.22):
    n = int(SR * dur)
    l_out = [0.0] * n
    r_out = [0.0] * n
    detunes = (-0.011, -0.004, 0.0, 0.005, 0.012)
    phases = [[(k * 0.17 + j * 0.29) % 1.0 for k in range(len(detunes))] for j in range(len(midi_notes))]
    lp_l = 0.0
    lp_r = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        attack = 1.0 - math.exp(-t * 45.0)
        release = math.exp(-max(0.0, p - 0.55) * 6.0)
        env = attack * release
        sl = 0.0
        sr = 0.0
        for j, m in enumerate(midi_notes):
            base_f = midi_hz(m)
            for k, dt in enumerate(detunes):
                phases[j][k] = (phases[j][k] + base_f * (1.0 + dt) / SR) % 1.0
                v = 2.0 * phases[j][k] - 1.0
                if k % 2 == 0:
                    sl += v
                    sr += v * 0.65
                else:
                    sr += v
                    sl += v * 0.65
        norm = 1.0 / max(1, len(midi_notes) * len(detunes))
        cut = 0.18 + 0.30 * math.exp(-t * 2.2)
        lp_l += cut * (sl * norm - lp_l)
        lp_r += cut * (sr * norm - lp_r)
        l_out[i] = tanh_sat(lp_l * 1.4, 1.2) * env * gain
        r_out[i] = tanh_sat(lp_r * 1.4, 1.2) * env * gain
    return l_out, r_out


def make_glitch_error(dur=0.68):
    """Sharp descending dissonant buzzer + digital stutter crackle."""
    n = int(SR * dur)
    l_out = [0.0] * n
    r_out = [0.0] * n
    rng = random.Random(777)
    ph1 = 0.0
    ph2 = 0.0
    held = 0.0
    for i in range(n):
        t = i / SR
        p = t / dur
        # harsh tritone drop
        f1 = 290.0 * (0.45 ** p)
        f2 = f1 * 1.414
        ph1 += 2.0 * math.pi * f1 / SR
        ph2 += 2.0 * math.pi * f2 / SR
        raw = ((1.0 if math.sin(ph1) > 0 else -1.0) * 0.55 + math.sin(ph2) * 0.45)
        # sample-and-hold bitcrush stutter
        if i % (14 if t < 0.30 else 28) == 0:
            held = raw + (rng.random() * 2.0 - 1.0) * 0.18
        # rhythmic stutter gate
        gate = 1.0 if (t < 0.20 or int(t * 24.0) % 2 == 0) else 0.25
        env = math.exp(-t * 3.0) * gate
        val = tanh_sat(held * env, 1.6)
        pan = math.sin(t * 50.0) * 0.45
        l_out[i] = val * (0.75 - 0.35 * pan)
        r_out[i] = val * (0.75 + 0.35 * pan)
    return l_out, r_out


def make_chime_ping(midi_note, dur=0.55, pan=0.0):
    n = int(SR * dur)
    out = [0.0] * n
    f = midi_hz(midi_note)
    for i in range(n):
        t = i / SR
        s = math.sin(2.0 * math.pi * f * t) + 0.35 * math.sin(2.0 * math.pi * f * 2.0 * t)
        s += 0.14 * math.sin(2.0 * math.pi * f * 3.0 * t)
        env = (1.0 - math.exp(-t * 260.0)) * math.exp(-t * 6.5)
        out[i] = s * env * 0.52
    return out


# Pre-build core drum hits
KICK = make_kick(0.28, 42.0, 0.50)
KICK_HEAVY = make_kick(0.38, 36.0, 0.65)
SNARE = make_snare(0.20, 1.0, 210.0)
SNARE_TIGHT = make_snare(0.11, 0.62, 260.0)
HAT_C = make_hat(0.050, 62.0, 303)
HAT_A = make_hat(0.060, 48.0, 309)
HAT_O = make_hat(0.16, 15.5, 315)
IMPACT_BIG = make_impact(1.45, 38.0)
IMPACT_MID = make_impact(0.75, 48.0)


def schedule_breakbeat(t_start, bars, intensity=1.0, cowbell_on=True):
    """Schedule 4-beat bars of driving 150 BPM syncopated breakbeat (1 bar = 1.60s)."""
    # Syncopated bass riff (D Phrygian: D2=38, Eb2=39, F2=41, G2=43, C2=36, A1=33)
    bass_pattern = [
        (0.0, 38, 0.24),
        (0.75, 38, 0.16),
        (1.25, 39, 0.20),
        (1.5, 38, 0.18),
        (2.0, 41, 0.22),
        (2.5, 39, 0.18),
        (3.0, 36, 0.22),
        (3.5, 33, 0.20),
    ]
    # Catchy metallic phonk cowbell riff (D5=74, Eb5=75, F5=77, G5=79, Ab5=80, A5=81)
    cow_pattern = [
        (0.0, 74),
        (0.5, 77),
        (0.75, 79),
        (1.0, 74),
        (1.5, 80),
        (2.0, 79),
        (2.5, 77),
        (3.0, 75),
        (3.5, 74),
    ]
    for b in range(bars):
        bt = t_start + b * 4.0 * BEAT
        # Kick (syncopated breakbeat: 0, 1.5, 2.5 — huge bounce!)
        for k_pos in (0.0, 1.5, 2.5):
            add_mono(bt + k_pos * BEAT, KICK, 0.72 * intensity, 0.0)
        if b % 2 == 1:
            add_mono(bt + 3.25 * BEAT, KICK, 0.45 * intensity, 0.0)
        # Main snare backbeat on 1 & 3
        add_mono(bt + 1.0 * BEAT, SNARE, 0.56 * intensity, 0.04)
        add_mono(bt + 3.0 * BEAT, SNARE, 0.60 * intensity, -0.04)
        # Ghost snares for frantic groove
        add_mono(bt + 1.75 * BEAT, SNARE_TIGHT, 0.20 * intensity, -0.18)
        add_mono(bt + 2.25 * BEAT, SNARE_TIGHT, 0.17 * intensity, 0.18)
        add_mono(bt + 3.75 * BEAT, SNARE_TIGHT, 0.24 * intensity, 0.12)
        # Racing 16th-note hi-hats
        for s16 in range(16):
            ht = bt + s16 * 0.25 * BEAT
            if s16 % 4 == 2:
                add_mono(ht, HAT_O if (s16 == 14 and b % 2 == 1) else HAT_A, 0.20 * intensity, -0.25 if s16 % 8 < 4 else 0.25)
            else:
                acc = 0.16 if s16 % 2 == 0 else 0.095
                add_mono(ht, HAT_C, acc * intensity, 0.22 if s16 % 2 else -0.22)
        # Driving bass
        for pos, note, d in bass_pattern:
            add_mono(bt + pos * BEAT, make_acid_bass(note, d, 0.62, 0.12), 0.34 * intensity, 0.0)
        # Metallic cowbell hook
        if cowbell_on:
            for pos, note in cow_pattern:
                shift = 0 if b % 2 == 0 else (3 if pos >= 3.0 else 0)
                pan = 0.28 * math.sin(pos * 1.9 + b)
                add_mono(bt + pos * BEAT, make_cowbell(note + shift, 0.17), 0.21 * intensity, pan)


# ---------- 0.00 - 2.40s: COLD OPEN STROBE HOOK ----------
add_stereo(0.00, *IMPACT_BIG, 0.58)
add_mono(0.00, make_cowbell(62, 0.35), 0.26, -0.2)
add_stereo(0.80, *IMPACT_MID, 0.54)
add_mono(0.80, make_cowbell(65, 0.35), 0.28, 0.2)
add_stereo(1.60, *IMPACT_BIG, 0.62)
add_mono(1.60, make_cowbell(74, 0.42), 0.32, 0.0)
# Rising noise sweep + rapid snare build 1.60 -> 2.40
add_stereo(1.45, *make_whoosh(0.95, rise=True, seed=511), 0.34)
for k in range(8):
    t = 1.60 + k * 0.10
    add_mono(t, SNARE_TIGHT, 0.16 + 0.05 * k, (-1 if k % 2 else 1) * 0.15)
    add_mono(t, make_acid_bass(38 + (k // 2), 0.09, 0.45, 0.15), 0.20, 0.0)

# ---------- 2.40 - 6.40s: SPEED BLITZ + TASK FILTER (2.5 bars) ----------
schedule_breakbeat(2.40, bars=2, intensity=1.0, cowbell_on=True)
# Extra snappy clicks synced to each blitz word swap (2.40, 2.80, 3.20, 3.60, 4.00, 4.40)
blitz_notes = (74, 77, 79, 81, 82, 86)
for idx, nt in enumerate(blitz_notes):
    add_mono(2.40 + idx * 0.40, make_chime_ping(nt, 0.22), 0.18, (-1 if idx % 2 else 1) * 0.35)
# 5.60 -> 6.40 rapid fill into Hero Drill
add_stereo(5.60, *make_whoosh(0.80, rise=True, seed=522), 0.28)
for k in range(8):
    t = 5.60 + k * 0.10
    add_mono(t, SNARE_TIGHT, 0.18 + 0.045 * k, (-1 if k % 2 else 1) * 0.2)
add_mono(5.60, KICK_HEAVY, 0.65, 0.0)
add_mono(6.00, KICK_HEAVY, 0.70, 0.0)

# ---------- 6.40 - 7.60s: HERO WORD SETUP (tense minimal pulse) ----------
add_stereo(6.40, *IMPACT_MID, 0.46)
for pos in (6.40, 6.80, 7.20):
    add_mono(pos, make_acid_bass(38, 0.28, 0.28, 0.08), 0.30, 0.0)
    add_mono(pos + 0.20, HAT_C, 0.14, 0.2)

# ---------- 7.60 - 8.60s: MISTAKE GLITCH HIT! ----------
add_stereo(7.60, *make_glitch_error(0.76), 0.66)
add_stereo(7.60, *IMPACT_MID, 0.38)
add_stereo(8.18, *make_whoosh(0.42, rise=True, seed=533), 0.34)

# ---------- 8.60 - 12.80s: RULE SPOTLIGHT (half-time power + crystal reveal) ----------
add_stereo(8.60, *IMPACT_BIG, 0.56)
add_stereo(8.60, *make_supersaw_chord((50, 57, 62, 65), 3.6, 0.19))
# Sparkling rule chime cascade (D minor)
for idx, nt in enumerate((74, 77, 81, 86, 89)):
    add_mono(8.62 + idx * 0.09, make_chime_ping(nt, 0.62), 0.18, -0.45 + idx * 0.22)
# Half-time stomp keeping groove alive
for bt in (8.60, 9.40, 10.20, 11.00, 11.80):
    add_mono(bt, KICK_HEAVY, 0.58, 0.0)
    add_mono(bt + 0.40, HAT_A, 0.16, 0.25)
    add_mono(bt + 0.60, HAT_C, 0.12, -0.25)
add_mono(9.80, SNARE, 0.44, 0.0)
add_mono(11.40, SNARE, 0.48, 0.0)
# Riser into Drop 2
add_stereo(12.00, *make_whoosh(0.80, rise=True, seed=544), 0.34)
for k in range(8):
    add_mono(12.00 + k * 0.10, SNARE_TIGHT, 0.15 + 0.05 * k, (-1 if k % 2 else 1) * 0.2)

# ---------- 12.80 - 17.60s: DROP 2 — SMART REPEAT + COMMUNITY (3 full bars) ----------
schedule_breakbeat(12.80, bars=3, intensity=1.08, cowbell_on=True)
# Extra high octave shimmer arpeggio over Community scene (15.20 - 17.60)
arp_notes = (74, 81, 86, 81, 77, 81, 86, 89)
for i in range(12):
    t = 15.20 + i * 0.20
    add_mono(t, make_chime_ping(arp_notes[i % len(arp_notes)], 0.22), 0.14, 0.4 * math.sin(i * 0.9))

# ---------- 17.60 - 20.00s: HYPER-SPEED TRIPLE STAB COUNTDOWN ----------
countdown_specs = [
    (17.60, 50, (62, 69, 74)),   # 2 574+
    (18.40, 53, (65, 72, 77)),   # 0 ОШИБОК
    (19.20, 55, (67, 74, 79)),   # 100 БАЛЛОВ
]
for t, bass_m, ch in countdown_specs:
    add_stereo(t, *IMPACT_BIG, 0.56)
    add_stereo(t, *make_supersaw_chord(ch, 0.78, 0.26))
    add_mono(t, make_acid_bass(bass_m - 12, 0.55, 0.75, 0.18), 0.42, 0.0)
    # Double-hit snare roll accelerating inside each 0.80s block
    for j in range(4):
        add_mono(t + j * 0.20, SNARE_TIGHT if j < 3 else SNARE, 0.24 + j * 0.08, (-1 if j % 2 else 1) * 0.18)
add_stereo(19.20, *make_whoosh(0.80, rise=True, seed=555), 0.40)

# ---------- 20.00 - 22.80s: MASSIVE HALF-TIME FINALE DROP ----------
add_stereo(20.00, *IMPACT_BIG, 0.78)
add_stereo(20.00, *make_supersaw_chord((50, 57, 62, 69, 74), 2.75, 0.30))
add_mono(20.00, make_acid_bass(26, 1.35, 0.65, 0.12), 0.48, 0.0)
add_mono(20.00, KICK_HEAVY, 0.82, 0.0)
for t in (20.80, 21.60, 22.40):
    add_mono(t, KICK_HEAVY, 0.70, 0.0)
add_mono(21.20, SNARE, 0.58, 0.0)
add_mono(22.00, SNARE, 0.62, 0.0)
for i in range(14):
    add_mono(20.00 + i * 0.20, HAT_A if i % 2 == 0 else HAT_C, 0.14, 0.3 if i % 2 else -0.3)

# ---------- 22.80 - 25.00s: POST-CREDIT EPIC STINGER ----------
add_stereo(22.80, *IMPACT_BIG, 0.82)
add_stereo(22.80, *make_supersaw_chord((50, 62, 65, 69, 74, 81), 2.1, 0.32))
add_mono(22.80, make_acid_bass(26, 1.8, 0.72, 0.10), 0.50, 0.0)
add_mono(22.80, KICK_HEAVY, 0.85, 0.0)
# Final triumphant chord sparkle
for idx, nt in enumerate((74, 81, 86, 89, 93)):
    add_mono(22.82 + idx * 0.06, make_chime_ping(nt, 1.15), 0.17, -0.5 + idx * 0.25)
# Crisp tail hit at 23.60 then smooth fade 24.45 -> 25.00
add_mono(23.60, KICK_HEAVY, 0.55, 0.0)
add_stereo(23.60, *IMPACT_MID, 0.34)

# ---------- Master Limiter + Normalize + Smooth End Fade ----------
fade_start = int(24.45 * SR)
peak = 1e-6
for i in range(N):
    if i >= fade_start:
        f = max(0.0, 1.0 - (i - fade_start) / (N - fade_start))
        L[i] *= f * f
        R[i] *= f * f
    L[i] = tanh_sat(L[i] * 0.92, 1.18)
    R[i] = tanh_sat(R[i] * 0.92, 1.18)
    m = max(abs(L[i]), abs(R[i]))
    if m > peak:
        peak = m

norm_gain = 0.90 / peak  # ~ -0.9 dBFS clean ceiling
buf = bytearray(N * 4)
for i in range(N):
    lv = int(clamp(L[i] * norm_gain, -1.0, 1.0) * 32767.0)
    rv = int(clamp(R[i] * norm_gain, -1.0, 1.0) * 32767.0)
    struct.pack_into("<hh", buf, i * 4, lv, rv)

with wave.open(OUT, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    wf.writeframes(buf)

print(f"Wrote {OUT} ({DUR:.2f}s, peak_pre={peak:.3f}, gain={norm_gain:.3f})")
