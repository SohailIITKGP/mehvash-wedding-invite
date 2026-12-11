"""
Original wedding instrumental — "Shaam-e-Shaadi" (an evening of the wedding)
-----------------------------------------------------------------------------
Procedurally composed and synthesised from scratch for this website.
No samples, no third-party recordings: the audio is 100% original and free
to use, so there are no licensing concerns.

Instrumentation
  * Tanpura-style drone (Sa – Pa – Sa – Sa) with a soft "jawari" shimmer
  * Shehnai-inspired reed melody with meend (glides) and gentle vibrato,
    in a Pilu / Khamaj flavoured scale (light, festive, romantic)
  * Santoor-like hammered-string sparkle
  * Very soft dholak-style keherwa groove
  * Long warm hall reverb

The whole piece is rendered on a circular buffer, so the end flows
seamlessly back into the beginning when the browser loops it.

Usage:  python3 scripts/compose-music.py  public/audio/wedding-theme.wav
        ffmpeg -i public/audio/wedding-theme.wav -b:a 128k public/audio/wedding-theme.mp3
Requires: numpy
"""
import sys
import wave
import numpy as np

SR = 44100
BPM = 76
BEAT = 60.0 / BPM
CYCLE = 8  # beats per keherwa cycle
N_CYCLES = 14
DUR = BEAT * CYCLE * N_CYCLES
N = int(round(DUR * SR))
rng = np.random.default_rng(27122026)

SA = 146.83  # D3 as Sa


def hz(semi, octave=0):
    return SA * 2 ** ((semi + 12 * octave) / 12)


L = np.zeros(N)
R = np.zeros(N)


def add(sig, start_s, pan=0.0, gain=1.0):
    """Add mono signal at time start (seconds) on circular buffer with pan."""
    i0 = int(round(start_s * SR)) % N
    n = len(sig)
    idx = (np.arange(n) + i0) % N
    lg = np.cos((pan + 1) * np.pi / 4) * gain
    rg = np.sin((pan + 1) * np.pi / 4) * gain
    np.add.at(L, idx, sig * lg)
    np.add.at(R, idx, sig * rg)


# ---------------------------------------------------------------- tanpura
def tanpura_pluck(f, dur=5.5):
    t = np.arange(int(dur * SR)) / SR
    env = (1 - np.exp(-t / 0.04)) * np.exp(-t / 2.6)
    sig = np.zeros_like(t)
    # jawari: rich, slowly evolving upper partials
    for k in range(1, 22):
        amp = 1.0 / (k ** 1.1)
        shimmer = 0.55 + 0.45 * np.sin(2 * np.pi * (0.18 + 0.03 * k) * t + k)
        sig += amp * shimmer * np.sin(2 * np.pi * f * k * (1 + 0.0004 * k) * t + rng.random() * 6.28)
    # gentle low-pass via running mean
    sig = np.convolve(sig, np.ones(6) / 6, mode="same")
    return sig * env * 0.06


tanpura_notes = [hz(7, -1), hz(0), hz(0), hz(0, -1)]  # Pa Sa Sa Sa(low)
t = 0.0
k = 0
while t < DUR:
    f = tanpura_notes[k % 4]
    add(tanpura_pluck(f), t, pan=-0.35 + 0.7 * ((k % 4) / 3), gain=1.0)
    t += BEAT * 1.0
    k += 1


# ---------------------------------------------------------------- shehnai
def reed(f_curve, amp_curve):
    """Shehnai-inspired reed tone from a per-sample f0 curve."""
    n = len(f_curve)
    tt = np.arange(n) / SR
    phase = 2 * np.pi * np.cumsum(f_curve) / SR
    sig = np.zeros(n)
    # nasal double-reed spectrum, softened so it stays warm and gentle
    for k in range(1, 14):
        fk = f_curve * k
        formant = 1.0 + 1.6 * np.exp(-((fk - 1350) / 600) ** 2) + 0.7 * np.exp(-((fk - 2900) / 700) ** 2)
        amp = formant / (k ** 1.15)
        amp = np.where(fk < 9000, amp, 0)
        sig += amp * np.sin(k * phase)
    # breath
    breath = rng.standard_normal(n)
    breath = np.convolve(breath, np.ones(14) / 14, mode="same")
    sig = sig * 0.9 + breath * 0.35
    # soft saturation for reed buzz
    sig = np.tanh(sig * 0.9)
    return sig * amp_curve


# Scale: S r R g G m M P d D n N  -> 0..11 semitones
S, r_, R_, g, G, m, M, P, d, D, n_, N_ = range(12)

# Melody: (semitone, octave, beats). None = rest. Pilu / Khamaj colours.
phrases = [
    # A  — opening, gentle call
    [(N_, -1, 0.5), (S, 0, 1.5), (R_, 0, 0.5), (G, 0, 1.5), (m, 0, 1), (G, 0, 1), (R_, 0, 0.5), (S, 0, 1.5)],
    [(G, 0, 0.5), (m, 0, 0.5), (P, 0, 2), (D, 0, 0.5), (P, 0, 1), (m, 0, 0.5), (G, 0, 1), (R_, 0, 0.5), (G, 0, 1.5)],
    # B  — rising, festive
    [(P, 0, 1), (D, 0, 0.5), (n_, 0, 0.5), (S, 1, 2), (n_, 0, 0.5), (D, 0, 0.5), (P, 0, 1.5), (m, 0, 0.5), (G, 0, 1)],
    [(m, 0, 0.5), (P, 0, 0.5), (D, 0, 1), (P, 0, 0.5), (m, 0, 0.5), (G, 0, 1), (g, 0, 0.5), (R_, 0, 0.5), (S, 0, 3)],
    # C  — high, joyful
    [(S, 1, 1), (R_, 1, 0.5), (G, 1, 1.5), (R_, 1, 0.5), (S, 1, 0.5), (n_, 0, 1), (D, 0, 0.5), (P, 0, 2.5)],
    [(D, 0, 0.5), (n_, 0, 0.5), (S, 1, 1), (n_, 0, 0.5), (D, 0, 0.5), (P, 0, 1), (m, 0, 1), (G, 0, 0.5), (R_, 0, 0.5), (S, 0, 2)],
]
order = [None, None, 0, 1, 2, 3, 0, 1, 4, 5, 2, 3, 0, None]  # one per cycle

GLIDE = 0.07
for cyc, ph in enumerate(order):
    if ph is None:
        continue
    notes = phrases[ph]
    start = cyc * CYCLE * BEAT
    total_beats = sum(b for _, _, b in notes)
    scale = CYCLE / total_beats  # fit phrase into a cycle
    seg_len = int(CYCLE * BEAT * SR) + int(1.2 * SR)
    f_curve = np.zeros(seg_len)
    a_curve = np.zeros(seg_len)
    pos = 0
    prev_f = None
    for (semi, octv, beats) in notes:
        dur = beats * scale * BEAT
        ln = int(dur * SR)
        f = hz(semi, octv + 1)
        tt = np.arange(ln) / SR
        if prev_f is None:
            fc = np.full(ln, f)
        else:
            gl = min(ln, int((GLIDE + 0.05 * (beats > 1)) * SR))
            fc = np.full(ln, f)
            shape = 0.5 - 0.5 * np.cos(np.linspace(0, np.pi, gl))
            fc[:gl] = prev_f * (f / prev_f) ** shape
        # vibrato blooms on long notes
        depth = np.clip((tt - 0.25) / 0.6, 0, 1) * 0.006 * (1 if dur > 0.6 else 0.3)
        fc = fc * (1 + depth * np.sin(2 * np.pi * 5.3 * tt))
        f_curve[pos:pos + ln] = fc
        # articulation: slight dip between notes
        env = 0.82 + 0.18 * np.minimum(1, tt / 0.05)
        env *= 1 - 0.15 * np.clip((tt - (dur - 0.06)) / 0.06, 0, 1)
        a_curve[pos:pos + ln] = env
        pos += ln
        prev_f = f
    # release tail
    rel = seg_len - pos
    f_curve[pos:] = prev_f
    a_curve[pos:] = np.exp(-np.arange(rel) / (0.18 * SR)) * 0.9
    # phrase-level swell
    tt = np.arange(seg_len) / SR
    swell = np.minimum(1, tt / 0.25) * (0.85 + 0.15 * np.sin(np.pi * np.clip(tt / (CYCLE * BEAT), 0, 1)))
    sig = reed(f_curve, a_curve * swell)
    add(sig * 0.085, start, pan=0.08)


# ---------------------------------------------------------------- santoor
def santoor(f, dur=2.2):
    t = np.arange(int(dur * SR)) / SR
    sig = np.zeros_like(t)
    for k, a in [(1, 1.0), (2, 0.5), (3, 0.28), (4.02, 0.16), (5.05, 0.08)]:
        sig += a * np.sin(2 * np.pi * f * k * t) * np.exp(-t * (1.6 + k * 0.9))
    # two slightly detuned strings per course
    sig += 0.6 * np.sin(2 * np.pi * f * 1.0025 * t) * np.exp(-t * 1.7)
    att = np.minimum(1, t / 0.002)
    return sig * att * 0.05


arp = [(S, 1), (G, 1), (P, 1), (S, 2), (P, 1), (G, 1), (m, 1), (G, 1)]
for cyc in range(N_CYCLES):
    dens = 1 if cyc in (0, 1, 13) else 0.45
    for b in range(CYCLE * 2):
        if rng.random() > dens:
            continue
        semi, o = arp[(b + cyc) % len(arp)]
        tstart = (cyc * CYCLE + b * 0.5) * BEAT
        add(santoor(hz(semi, o)), tstart, pan=rng.uniform(-0.6, 0.6), gain=0.9 if b % 2 == 0 else 0.6)


# ---------------------------------------------------------------- dholak
def dha(dur=0.5):
    t = np.arange(int(dur * SR)) / SR
    f = 62 + 55 * np.exp(-t / 0.04)
    body = np.sin(2 * np.pi * np.cumsum(f) / SR) * np.exp(-t / 0.16)
    return body * 0.22


def na(dur=0.25):
    t = np.arange(int(dur * SR)) / SR
    ring = np.sin(2 * np.pi * 520 * t) * np.exp(-t / 0.05) * 0.5
    noise = rng.standard_normal(len(t)) * np.exp(-t / 0.012)
    noise = noise - np.convolve(noise, np.ones(4) / 4, mode="same")  # crude high-pass
    return (ring + noise * 0.25) * 0.09


# keherwa: Dha Ge Na Ti | Na Ka Dhi Na
pattern = [("D", 1.0), ("d", 0.5), ("n", 0.8), ("n", 0.45), ("n", 0.7), ("n", 0.4), ("D", 0.8), ("n", 0.6)]
for cyc in range(2, N_CYCLES):
    fade = 0.55 if cyc == N_CYCLES - 1 else 1.0
    for b, (kind, g_) in enumerate(pattern):
        tt = (cyc * CYCLE + b) * BEAT
        swing = 0.012 * rng.standard_normal()
        if kind == "D":
            add(dha(), tt + swing, pan=-0.1, gain=g_ * fade)
        elif kind == "d":
            add(dha() * 0.6, tt + swing, pan=-0.1, gain=g_ * fade)
        else:
            add(na(), tt + swing, pan=0.15, gain=g_ * fade)
        # ghost off-beat
        if b in (1, 5):
            add(na() * 0.4, tt + BEAT / 2 + swing, pan=0.2, gain=fade)


# ---------------------------------------------------------------- reverb (circular)
def reverb_ir(seed, length=2.8):
    rr = np.random.default_rng(seed)
    n = int(length * SR)
    t = np.arange(n) / SR
    ir = rr.standard_normal(n) * np.exp(-t / 0.55)
    ir = np.convolve(ir, np.ones(8) / 8, mode="same")  # darker tail
    ir[: int(0.012 * SR)] = 0
    ir /= np.sqrt(np.sum(ir ** 2))
    return ir


def circ_conv(x, h):
    H = np.fft.rfft(h, N)
    return np.fft.irfft(np.fft.rfft(x) * H, N)


wetL = circ_conv(L, reverb_ir(1))
wetR = circ_conv(R, reverb_ir(2))
outL = L * 0.72 + wetL * 0.42
outR = R * 0.72 + wetR * 0.42

# gentle tone shaping: soft high-shelf cut
k = np.ones(3) / 3
outL = np.convolve(np.concatenate([outL[-2:], outL]), k, mode="valid")[: N]
outR = np.convolve(np.concatenate([outR[-2:], outR]), k, mode="valid")[: N]

peak = max(np.abs(outL).max(), np.abs(outR).max())
outL = outL / peak * 0.8
outR = outR / peak * 0.8

stereo = np.stack([outL, outR], axis=1)
pcm = (stereo * 32767).astype(np.int16)
path = sys.argv[1] if len(sys.argv) > 1 else "wedding-theme.wav"
with wave.open(path, "wb") as w:
    w.setnchannels(2)
    w.setsampwidth(2)
    w.setframerate(SR)
    w.writeframes(pcm.tobytes())
print(f"wrote {path}  {DUR:.1f}s")
