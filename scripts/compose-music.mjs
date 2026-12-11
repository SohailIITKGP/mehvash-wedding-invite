import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { createRequire } from "node:module";
import vm from "node:vm";

const require = createRequire(import.meta.url);
const encoderSandbox = { console };
vm.runInNewContext(
  `${readFileSync(require.resolve("lamejs/lame.all.js"), "utf8")}\nthis.encoder = lamejs;`,
  encoderSandbox,
);
const { Mp3Encoder } = encoderSandbox.encoder;

const SAMPLE_RATE = 44100;
const BPM = 96;
const BEAT = 60 / BPM;
const BEATS_PER_BAR = 4;
const BARS = 24;
const DURATION = BARS * BEATS_PER_BAR * BEAT;
const SAMPLES = Math.round(DURATION * SAMPLE_RATE);
const SA = 146.83;
const left = new Float32Array(SAMPLES);
const right = new Float32Array(SAMPLES);
let seed = 1272026;

function random() {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 0x100000000;
}

function hz(semitone, octave = 0) {
  return SA * 2 ** ((semitone + 12 * octave) / 12);
}

function add(signal, start, pan, gain) {
  const startIndex = Math.round(start * SAMPLE_RATE) % SAMPLES;
  const angle = ((pan + 1) * Math.PI) / 4;
  const leftGain = Math.cos(angle) * gain;
  const rightGain = Math.sin(angle) * gain;
  for (let i = 0; i < signal.length; i++) {
    const index = (startIndex + i) % SAMPLES;
    left[index] += signal[i] * leftGain;
    right[index] += signal[i] * rightGain;
  }
}

function pluck(frequency, duration = 0.42, decay = 0.3) {
  const samples = new Float32Array(Math.round(duration * SAMPLE_RATE));
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const phase = 2 * Math.PI * frequency * t;
    const tone =
      Math.sin(phase) +
      0.38 * Math.sin(phase * 2) +
      0.16 * Math.sin(phase * 3) +
      0.05 * Math.sin(phase * 4) +
      0.2 * Math.sin(phase * 1.002);
    samples[i] = tone * (1 - Math.exp(-t / 0.004)) * Math.exp(-t / decay);
  }
  return samples;
}

function reed(frequency, duration) {
  const release = 0.1;
  const samples = new Float32Array(Math.round((duration + release) * SAMPLE_RATE));
  let phase = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const vibrato = 1 + 0.002 * Math.sin(2 * Math.PI * 5.2 * t);
    phase += (2 * Math.PI * frequency * vibrato) / SAMPLE_RATE;
    const envelope =
      t < duration
        ? Math.min(1, t / 0.035)
        : Math.exp(-(t - duration) / release);
    samples[i] =
      (Math.sin(phase) + 0.24 * Math.sin(phase * 2) + 0.07 * Math.sin(phase * 3)) *
      envelope;
  }
  return samples;
}

function dholakBass() {
  const duration = 0.2;
  const samples = new Float32Array(Math.round(duration * SAMPLE_RATE));
  let phase = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const frequency = 72 + 56 * Math.exp(-t / 0.025);
    phase += (2 * Math.PI * frequency) / SAMPLE_RATE;
    samples[i] =
      (Math.sin(phase) + 0.16 * Math.sin(phase * 2)) * Math.exp(-t / 0.11);
  }
  return samples;
}

function dholakTap() {
  const duration = 0.12;
  const samples = new Float32Array(Math.round(duration * SAMPLE_RATE));
  let previous = 0;
  for (let i = 0; i < samples.length; i++) {
    const t = i / SAMPLE_RATE;
    const noise = random() * 2 - 1;
    samples[i] =
      (0.65 * Math.sin(2 * Math.PI * 430 * t) + 0.25 * (noise - previous * 0.82)) *
      Math.exp(-t / 0.038);
    previous = noise;
  }
  return samples;
}

const chordRoots = [0, 7, 5, 7];
const arpeggio = [0, 7, 12, 7, 4, 7, 12, 7];
for (let bar = 0; bar < BARS; bar++) {
  const barStart = bar * BEATS_PER_BAR * BEAT;
  const chord = chordRoots[Math.floor(bar / 2) % chordRoots.length];

  for (let eighth = 0; eighth < 8; eighth++) {
    const note = chord + arpeggio[eighth];
    add(
      pluck(hz(note), 0.38, 0.27),
      barStart + eighth * 0.5 * BEAT,
      eighth % 2 === 0 ? -0.28 : 0.28,
      eighth % 2 === 0 ? 0.18 : 0.14,
    );
  }

  for (let beat = 0; beat < BEATS_PER_BAR; beat++) {
    const beatStart = barStart + beat * BEAT;
    if (beat === 0 || beat === 2) {
      add(dholakBass(), beatStart, -0.04, beat === 0 ? 0.62 : 0.44);
    } else {
      add(dholakTap(), beatStart, 0.12, 0.42);
    }

    const shaker = new Float32Array(Math.round(0.045 * SAMPLE_RATE));
    for (let i = 0; i < shaker.length; i++) {
      shaker[i] = (random() * 2 - 1) * Math.exp((-i / SAMPLE_RATE) / 0.018);
    }
    add(shaker, beatStart + BEAT * 0.5, 0.35, 0.09);
  }
}

const phrases = [
  [[9, 0.5], [11, 0.5], [12, 1], [11, 0.5], [9, 0.5], [7, 1], [4, 1], [7, 0.5], [9, 0.5], [7, 1], [4, 1]],
  [[7, 0.5], [9, 0.5], [11, 1], [12, 1], [11, 0.5], [9, 0.5], [7, 1], [4, 1], [2, 1], [0, 1]],
  [[4, 0.5], [7, 0.5], [9, 1], [7, 0.5], [4, 0.5], [2, 1], [4, 1], [7, 1], [9, 1]],
  [[12, 0.5], [11, 0.5], [9, 1], [7, 0.5], [9, 0.5], [11, 1], [12, 1], [9, 1], [7, 1]],
];

for (let phraseIndex = 0; phraseIndex < BARS / 2; phraseIndex++) {
  let beatOffset = phraseIndex * 2 * BEATS_PER_BAR;
  const phrase = phrases[phraseIndex % phrases.length];
  for (const [note, beats] of phrase) {
    const duration = beats * BEAT * 0.88;
    add(
      reed(hz(note, 1), duration),
      beatOffset * BEAT,
      0.06,
      phraseIndex < 2 ? 0.16 : 0.2,
    );
    beatOffset += beats;
  }
}

const delayOne = Math.round(0.17 * SAMPLE_RATE);
const delayTwo = Math.round(0.29 * SAMPLE_RATE);
const outputLeft = new Float32Array(SAMPLES);
const outputRight = new Float32Array(SAMPLES);
let peak = 0;
for (let i = 0; i < SAMPLES; i++) {
  const previousOne = (i - delayOne + SAMPLES) % SAMPLES;
  const previousTwo = (i - delayTwo + SAMPLES) % SAMPLES;
  outputLeft[i] =
    left[i] * 0.82 + left[previousOne] * 0.11 + right[previousTwo] * 0.07;
  outputRight[i] =
    right[i] * 0.82 + right[previousOne] * 0.11 + left[previousTwo] * 0.07;
  peak = Math.max(peak, Math.abs(outputLeft[i]), Math.abs(outputRight[i]));
}

const encoder = new Mp3Encoder(2, SAMPLE_RATE, 128);
const chunks = [];
const scale = 0.76 / peak;
for (let offset = 0; offset < SAMPLES; offset += 1152) {
  const length = Math.min(1152, SAMPLES - offset);
  const pcmLeft = new Int16Array(length);
  const pcmRight = new Int16Array(length);
  for (let i = 0; i < length; i++) {
    pcmLeft[i] = Math.round(outputLeft[offset + i] * scale * 32767);
    pcmRight[i] = Math.round(outputRight[offset + i] * scale * 32767);
  }
  const encoded = encoder.encodeBuffer(pcmLeft, pcmRight);
  if (encoded.length) chunks.push(Buffer.from(encoded));
}
const finalChunk = encoder.flush();
if (finalChunk.length) chunks.push(Buffer.from(finalChunk));

const outputPath = resolve(process.argv[2] ?? "public/audio/wedding-theme.mp3");
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, Buffer.concat(chunks));
console.log(`Wrote ${outputPath} (${DURATION.toFixed(1)} seconds, ${BPM} BPM)`);
