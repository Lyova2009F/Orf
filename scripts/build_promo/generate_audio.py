#!/usr/bin/env python3
"""Generate a 30.00s 128 BPM stereo soundtrack with UI SFX and epic finale climax for Orfografika promo."""
import math
import os
import random
import struct
import wave

SR = 48000
DUR = 30.0
N = int(SR * DUR)
OUT_DIR = os.environ.get("PROMO_TMP", "/tmp/build_promo")
os.makedirs(OUT_DIR, exist_ok=True)
OUT_WAV = os.path.join(OUT_DIR, "soundtrack.wav")

BEAT = 60.0 / 128.0  # 0.46875s per beat

left = [0.0] * N
right = [0.0] * N


def add_sample(i, l_val, r_val=None):
    if 0 <= i < N:
        left[i] += l_val
        right[i] += l_val if r_val is None else r_val


def midi_to_hz(m):
    return 440.0 * (2.0 ** ((m - 69) / 12.0))


def add_kick(t0, amp=0.52):
    start = int(t0 * SR)
    length = int(0.28 * SR)
    phase = 0.0
    for k in range(length):
        t = k / SR
        freq = 46.0 + 135.0 * math.exp(-t * 28.0)
        phase += 2.0 * math.pi * freq / SR
        env = math.exp(-t * 13.0) * min(1.0, t / 0.002)
        click = math.exp(-t * 280.0) * 0.25
        s = (math.sin(phase) * env + click) * amp
        add_sample(start + k, s, s)


def add_epic_impact(t0, amp=0.68):
    """Deep cinematic sub-bass boom + crisp airy transient for the epic post-card climax."""
    rng = random.Random(777)
    start = int(t0 * SR)
    length = int(1.65 * SR)
    phase = 0.0
    lp = 0.0
    for k in range(length):
        t = k / SR
        # Sub sweep down from 110 Hz to 34 Hz
        freq = 34.0 + 76.0 * math.exp(-t * 6.5)
        phase += 2.0 * math.pi * freq / SR
        sub = math.sin(phase) * math.exp(-t * 2.1) * min(1.0, t / 0.006)
        # Soft saturation harmonic
        harm = math.sin(phase * 2.0) * 0.22 * math.exp(-t * 5.0)
        # Crisp filtered noise burst
        n = rng.uniform(-1.0, 1.0)
        lp += 0.14 * (n - lp)
        burst = lp * math.exp(-t * 7.5) * 0.45
        s = (sub + harm + burst) * amp
        add_sample(start + k, s * 0.98, s * 1.02)


def add_riser(t0, dur=0.95, amp=0.26):
    """Smooth rising synth noise swell leading into the epic climax."""
    rng = random.Random(int(t0 * 100))
    start = int(t0 * SR)
    length = int(dur * SR)
    lp = 0.0
    phase = 0.0
    for k in range(length):
        u = k / max(1, length - 1)
        t = k / SR
        env = (u ** 2.1) * min(1.0, (dur - t) / 0.04)
        n = rng.uniform(-1.0, 1.0)
        lp += (0.04 + 0.42 * (u ** 1.5)) * (n - lp)
        freq = 220.0 * (2.0 ** (u * 1.8))
        phase += 2.0 * math.pi * freq / SR
        tone = math.sin(phase) * 0.25
        s = (lp * 0.8 + tone) * env * amp
        add_sample(start + k, s * (1.1 - 0.2 * u), s * (0.9 + 0.2 * u))


def add_clap(t0, amp=0.22):
    rng = random.Random(int(t0 * 1000))
    start = int(t0 * SR)
    length = int(0.14 * SR)
    for k in range(length):
        t = k / SR
        burst = 1.0 if t < 0.012 or (0.018 < t < 0.028) else 0.7
        env = math.exp(-t * 26.0) * burst
        n = rng.uniform(-1.0, 1.0)
        s = n * env * amp
        add_sample(start + k, s * 0.92, s * 1.08)


def add_hat(t0, amp=0.075, decay=52.0):
    rng = random.Random(int(t0 * 10000))
    start = int(t0 * SR)
    length = int(0.06 * SR)
    prev = 0.0
    for k in range(length):
        t = k / SR
        raw = rng.uniform(-1.0, 1.0)
        hp = raw - prev
        prev = raw
        s = hp * math.exp(-t * decay) * amp
        add_sample(start + k, s * 0.85, s * 1.15)


def add_whoosh(t0, dur=0.34, amp=0.20, pan_dir=1.0):
    rng = random.Random(int(t0 * 999))
    start = int(t0 * SR)
    length = int(dur * SR)
    lp = 0.0
    for k in range(length):
        u = k / max(1, length - 1)
        env = math.sin(u * math.pi) ** 1.4
        alpha = 0.04 + 0.35 * (math.sin(u * math.pi) ** 1.2)
        n = rng.uniform(-1.0, 1.0)
        lp += alpha * (n - lp)
        pan = 0.5 + 0.35 * (u - 0.5) * pan_dir
        s = lp * env * amp
        add_sample(start + k, s * (1.0 - pan) * 1.4, s * pan * 1.4)


def add_click(t0, freq=1280.0, amp=0.24):
    start = int(t0 * SR)
    length = int(0.075 * SR)
    for k in range(length):
        t = k / SR
        env = math.exp(-t * 68.0) * min(1.0, t / 0.0015)
        s = (
            math.sin(2.0 * math.pi * freq * t)
            + 0.35 * math.sin(2.0 * math.pi * freq * 1.9 * t)
        ) * env * amp
        add_sample(start + k, s * 0.96, s * 1.04)


def add_chime(t0, notes, amp=0.16, stagger=0.055, dur=0.58):
    for idx, m in enumerate(notes):
        start = int((t0 + idx * stagger) * SR)
        freq = midi_to_hz(m)
        length = int(dur * SR)
        for k in range(length):
            t = k / SR
            env = math.exp(-t * 5.2) * min(1.0, t / 0.004)
            val = (
                math.sin(2.0 * math.pi * freq * t)
                + 0.28 * math.sin(2.0 * math.pi * freq * 2.0 * t) * math.exp(-t * 8.0)
                + 0.12 * math.sin(2.0 * math.pi * freq * 3.0 * t) * math.exp(-t * 14.0)
            ) * env * amp
            pan = 0.4 + 0.2 * (idx % 2)
            add_sample(start + k, val * (1.2 - pan), val * (0.8 + pan * 0.4))


def add_wrong_thud(t0, amp=0.30):
    start = int(t0 * SR)
    length = int(0.28 * SR)
    p1, p2 = 0.0, 0.0
    for k in range(length):
        t = k / SR
        f1 = 155.0 - 38.0 * (t / 0.28)
        f2 = 146.5 - 35.0 * (t / 0.28)
        p1 += 2.0 * math.pi * f1 / SR
        p2 += 2.0 * math.pi * f2 / SR
        env = math.exp(-t * 9.5) * min(1.0, t / 0.004)
        s = (math.sin(p1) + 0.7 * math.sin(p2)) * 0.5 * env * amp
        add_sample(start + k, s, s)


def add_pad_chord(t0, dur, midis, amp=0.075, sidechain=True):
    start = int(t0 * SR)
    length = int(dur * SR)
    for k in range(length):
        t = k / SR
        env = min(1.0, t / 0.20) * min(1.0, (dur - t) / 0.34)
        duck = 1.0
        if sidechain:
            beat_pos = (t0 + t) % BEAT
            duck = 0.48 + 0.52 * min(1.0, beat_pos / 0.16)
        l_s, r_s = 0.0, 0.0
        for idx, m in enumerate(midis):
            f = midi_to_hz(m)
            det = 0.005 * (idx - 1.5)
            v = (
                math.sin(2.0 * math.pi * f * (1.0 - det) * t)
                + 0.45 * math.sin(2.0 * math.pi * f * (1.0 + det) * t)
                + 0.16 * math.sin(2.0 * math.pi * f * 2.0 * t)
            ) * 0.48
            pan = 0.22 + 0.56 * (idx / max(1, len(midis) - 1))
            l_s += v * (1.0 - pan * 0.5)
            r_s += v * (0.5 + pan * 0.5)
        scale = env * duck * amp / max(1, len(midis))
        add_sample(start + k, l_s * scale, r_s * scale)


def add_bass(t0, dur, midi, amp=0.17):
    start = int(t0 * SR)
    length = int(dur * SR)
    f = midi_to_hz(midi)
    for k in range(length):
        t = k / SR
        env = min(1.0, t / 0.008) * math.exp(-t * 3.8)
        s = (
            math.sin(2.0 * math.pi * f * t)
            + 0.26 * math.sin(2.0 * math.pi * f * 2.0 * t)
        ) * env * amp
        add_sample(start + k, s, s)


# 1. Chord progression: Am7 -> Fmaj7 -> Cmaj7 -> G
chords = [
    ([57, 60, 64, 67], 45),
    ([53, 57, 60, 64], 41),
    ([48, 52, 55, 59], 36),
    ([55, 59, 62, 67], 43),
]
chord_dur = 4 * BEAT
t = 0.0
ci = 0
while t < 26.8:
    notes, bass_m = chords[ci % len(chords)]
    d = min(chord_dur, 26.8 - t)
    pad_amp = 0.088 if 11.20 <= t < 15.0 else (0.095 if t >= 20.80 else 0.072)
    add_pad_chord(t, d, notes, amp=pad_amp)
    bass_amp = 0.12 if 11.20 <= t < 14.90 else 0.175
    if 2.6 <= t < 26.3:
        for b in range(4):
            bt = t + b * BEAT
            if bt < 26.3:
                add_bass(bt, BEAT * 0.85, bass_m, amp=bass_amp)
    t += chord_dur
    ci += 1

# 2. Beat groove (kick / clap / hat)
bi = 0
while bi * BEAT < 26.6:
    bt = bi * BEAT
    in_spotlight = 11.20 <= bt < 14.85
    if bt >= 2.80:
        if not in_spotlight:
            add_kick(bt, amp=0.46 if bt < 24.20 else 0.38)
            if bi % 2 == 1 and bt < 26.0:
                add_clap(bt, amp=0.19)
        else:
            if bi % 2 == 0:
                add_kick(bt, amp=0.22)
    if bt >= 2.80 and bt < 26.0 and not in_spotlight:
        add_hat(bt + BEAT * 0.5, amp=0.068)
        if 15.00 <= bt < 17.60 or 20.80 <= bt < 24.20:
            add_hat(bt + BEAT * 0.25, amp=0.042, decay=68.0)
            add_hat(bt + BEAT * 0.75, amp=0.042, decay=68.0)
    bi += 1

# 3. Sparkly arp melody
arp_pattern = [0, 2, 1, 3, 2, 1, 3, 0]
step = BEAT * 0.5
si = 0
while si * step < 26.4:
    st = si * step
    if st >= 2.80:
        chord_idx = int(st // chord_dur) % len(chords)
        notes = chords[chord_idx][0]
        m = notes[arp_pattern[si % len(arp_pattern)]] + 12
        amp = 0.036 if 11.20 <= st < 14.90 else 0.056
        add_chime(st, [m], amp=amp, stagger=0.0, dur=0.22)
    si += 1

# 4. Beat-synced UI SFX
# Scene 1: Hook (0.00 - 2.80s)
add_click(0.35, 1080, 0.20)
add_click(0.65, 1220, 0.20)
add_click(0.95, 1360, 0.20)
add_whoosh(2.48, dur=0.36, amp=0.24, pan_dir=1.0)

# Scene 2: Brand reveal (2.80 - 5.20s)
add_kick(2.80, amp=0.58)
add_chime(2.82, [69, 72, 76, 81], amp=0.14, stagger=0.05, dur=0.72)
add_click(3.30, 1180, 0.18)
add_click(3.75, 1320, 0.18)
add_click(4.20, 1460, 0.18)

# Scene 3: Demo #1 прик_сновение (5.20 - 8.20s)
add_whoosh(4.95, dur=0.30, amp=0.21, pan_dir=-1.0)
add_click(6.40, 1340, 0.25)
add_chime(6.42, [72, 76, 79], amp=0.16, stagger=0.045, dur=0.55)

# Scene 4A: Demo #2 застр_вать mistake flash (8.20 - 11.20s)
add_whoosh(7.98, dur=0.28, amp=0.20, pan_dir=1.0)
add_wrong_thud(9.18, amp=0.30)
add_click(9.62, 1180, 0.22)
add_chime(9.65, [64, 67, 72], amp=0.12, stagger=0.05, dur=0.45)

# Scene 4B: Explanation Zoom-In Spotlight (11.20 - 15.00s)
add_whoosh(11.12, dur=0.42, amp=0.26, pan_dir=1.0)
add_kick(11.20, amp=0.38)
add_chime(11.42, [69, 73, 76, 81], amp=0.14, stagger=0.06, dur=0.88)
add_click(12.60, 1480, 0.16)
add_chime(12.63, [76, 81], amp=0.10, stagger=0.05, dur=0.52)

# Scene 5: Rapid-fire 4-card montage (15.00 - 17.60s)
add_whoosh(14.78, dur=0.28, amp=0.22, pan_dir=-1.0)
for mt, mnote in [(15.22, 72), (15.87, 74), (16.52, 76), (17.17, 79)]:
    add_click(mt, 1320 + (mnote - 72) * 55, 0.20)
    add_chime(mt + 0.02, [mnote, mnote + 4], amp=0.13, stagger=0.035, dur=0.36)

# Scene 6: Bento feature grid + Streak 10 toast (17.60 - 20.80s)
add_whoosh(17.42, dur=0.28, amp=0.20, pan_dir=1.0)
add_click(18.02, 1180, 0.17)
add_click(18.28, 1280, 0.17)
add_click(18.54, 1380, 0.17)
add_chime(19.00, [72, 76, 79, 84], amp=0.17, stagger=0.05, dur=0.78)

# Scene 7A: Community Power Scene (20.80 - 24.20s)
add_whoosh(20.55, dur=0.34, amp=0.24, pan_dir=-1.0)
add_kick(20.80, amp=0.54)
add_chime(20.90, [67, 72, 76], amp=0.14, stagger=0.055, dur=0.68)
add_click(21.45, 1180, 0.18)
add_click(21.82, 1340, 0.18)
add_click(22.19, 1500, 0.18)

# Scene 7B: «Орфографика» Finale Card (24.20 - 27.00s)
add_whoosh(23.96, dur=0.34, amp=0.22, pan_dir=1.0)
add_kick(24.20, amp=0.56)
add_chime(24.25, [60, 67, 72, 76], amp=0.14, stagger=0.05, dur=0.95)
add_chime(24.75, [76, 79, 84], amp=0.09, stagger=0.06, dur=0.75)

# Riser swelling straight into the epic climax at 27.00s!
add_riser(26.05, dur=0.95, amp=0.30)

# Scene 7C: EPIC POST-CREDITS CLIMAX (27.00 - 30.00s)
add_epic_impact(27.00, amp=0.72)
add_pad_chord(27.00, 2.95, [48, 55, 60, 64, 67, 72], amp=0.19, sidechain=False)
add_pad_chord(27.00, 2.95, [36, 43, 48], amp=0.18, sidechain=False)
add_chime(27.02, [60, 67, 72, 76, 79, 84], amp=0.16, stagger=0.06, dur=2.20)
# Second shimmering high sparkle
add_chime(27.65, [72, 79, 84, 88], amp=0.10, stagger=0.075, dur=1.60)

# Master limiting & smooth fade-in / fade-out
peak = 0.001
for i in range(N):
    t_sec = i / SR
    fade_in = min(1.0, t_sec / 0.08)
    fade_out = 1.0 if t_sec < 28.95 else max(0.0, (DUR - t_sec) / 1.05)
    g = fade_in * fade_out
    l_v = math.tanh(left[i] * 1.18) * g
    r_v = math.tanh(right[i] * 1.18) * g
    left[i] = l_v
    right[i] = r_v
    peak = max(peak, abs(l_v), abs(r_v))

norm = 0.90 / peak
with wave.open(OUT_WAV, "wb") as wf:
    wf.setnchannels(2)
    wf.setsampwidth(2)
    wf.setframerate(SR)
    frames = bytearray()
    for i in range(N):
        li = max(-32767, min(32767, int(left[i] * norm * 32767)))
        ri = max(-32767, min(32767, int(right[i] * norm * 32767)))
        frames += struct.pack("<hh", li, ri)
    wf.writeframes(frames)

print(f"Wrote {OUT_WAV}: {os.path.getsize(OUT_WAV)} bytes, {DUR:.2f}s stereo")
