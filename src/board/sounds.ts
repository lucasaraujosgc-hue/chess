// Sons sintetizados com Web Audio (sem arquivos de áudio, nada de direitos autorais):
// "toc" de madeira para lances, estalo mais forte para capturas, sininho para acertos etc.

export type SoundName =
  | 'move'
  | 'capture'
  | 'castle'
  | 'check'
  | 'promote'
  | 'correct'
  | 'incorrect'
  | 'notify'
  | 'start'
  | 'end'
  | 'illegal';

let ctx: AudioContext | null = null;
let master: GainNode | null = null;
let enabled = true;
let volume = 0.8;

export function setSoundEnabled(on: boolean) {
  enabled = on;
}
export function setSoundVolume(v: number) {
  volume = Math.max(0, Math.min(1, v));
  if (master) master.gain.value = volume;
}

function ac(): AudioContext | null {
  try {
    if (!ctx) {
      const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AC) return null;
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = volume;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') void ctx.resume();
    return ctx;
  } catch {
    return null;
  }
}

/** Desbloqueia o áudio no primeiro toque (exigência do iOS/Chrome). */
export function unlockAudio() {
  ac();
}

let noiseBuf: AudioBuffer | null = null;
function noise(c: AudioContext) {
  if (!noiseBuf) {
    const len = Math.floor(c.sampleRate * 0.25);
    noiseBuf = c.createBuffer(1, len, c.sampleRate);
    const d = noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  }
  return noiseBuf;
}

function knock(c: AudioContext, t: number, opts: { freq?: number; q?: number; decay?: number; gain?: number; body?: number }) {
  const { freq = 1600, q = 1.4, decay = 0.05, gain = 0.6, body = 170 } = opts;
  // ruído filtrado = o "clique" da peça de madeira
  const src = c.createBufferSource();
  src.buffer = noise(c);
  const bp = c.createBiquadFilter();
  bp.type = 'bandpass';
  bp.frequency.value = freq;
  bp.Q.value = q;
  const g = c.createGain();
  g.gain.setValueAtTime(gain, t);
  g.gain.exponentialRampToValueAtTime(0.0008, t + decay);
  src.connect(bp).connect(g).connect(master!);
  src.start(t);
  src.stop(t + decay + 0.02);
  // corpo grave = a batida no tabuleiro
  const o = c.createOscillator();
  o.type = 'sine';
  o.frequency.setValueAtTime(body, t);
  o.frequency.exponentialRampToValueAtTime(body * 0.55, t + 0.09);
  const og = c.createGain();
  og.gain.setValueAtTime(gain * 0.55, t);
  og.gain.exponentialRampToValueAtTime(0.0008, t + 0.1);
  o.connect(og).connect(master!);
  o.start(t);
  o.stop(t + 0.12);
}

function tone(c: AudioContext, t: number, freq: number, dur: number, gain = 0.25, type: OscillatorType = 'sine') {
  const o = c.createOscillator();
  o.type = type;
  o.frequency.setValueAtTime(freq, t);
  const g = c.createGain();
  g.gain.setValueAtTime(0.0001, t);
  g.gain.exponentialRampToValueAtTime(gain, t + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(g).connect(master!);
  o.start(t);
  o.stop(t + dur + 0.05);
}

export function playSound(name: SoundName) {
  if (!enabled) return;
  const c = ac();
  if (!c || !master) return;
  const t = c.currentTime + 0.005;
  switch (name) {
    case 'move':
      knock(c, t, { freq: 1500, decay: 0.045, gain: 0.55, body: 165 });
      break;
    case 'capture':
      knock(c, t, { freq: 2600, q: 0.9, decay: 0.06, gain: 0.9, body: 210 });
      knock(c, t + 0.018, { freq: 1200, decay: 0.05, gain: 0.45, body: 140 });
      break;
    case 'castle':
      knock(c, t, { freq: 1500, decay: 0.045, gain: 0.5, body: 165 });
      knock(c, t + 0.11, { freq: 1700, decay: 0.045, gain: 0.5, body: 175 });
      break;
    case 'check':
      knock(c, t, { freq: 1900, decay: 0.05, gain: 0.6, body: 185 });
      tone(c, t + 0.01, 784, 0.22, 0.12, 'triangle');
      tone(c, t + 0.01, 1175, 0.18, 0.07, 'sine');
      break;
    case 'promote':
      knock(c, t, { freq: 1600, decay: 0.05, gain: 0.55, body: 170 });
      tone(c, t + 0.04, 660, 0.16, 0.12, 'triangle');
      tone(c, t + 0.13, 990, 0.22, 0.12, 'triangle');
      break;
    case 'correct':
      tone(c, t, 880, 0.18, 0.2);
      tone(c, t + 0.1, 1318.5, 0.32, 0.22);
      break;
    case 'incorrect':
      tone(c, t, 311, 0.16, 0.16, 'triangle');
      tone(c, t + 0.12, 233, 0.26, 0.16, 'triangle');
      break;
    case 'notify':
      tone(c, t, 1046.5, 0.25, 0.16);
      break;
    case 'start':
      tone(c, t, 523.25, 0.18, 0.14);
      tone(c, t + 0.1, 784, 0.28, 0.14);
      break;
    case 'end':
      tone(c, t, 784, 0.2, 0.15);
      tone(c, t + 0.12, 659.25, 0.2, 0.15);
      tone(c, t + 0.24, 523.25, 0.4, 0.15);
      break;
    case 'illegal':
      tone(c, t, 196, 0.12, 0.14, 'square');
      break;
  }
}

/** Escolhe o som certo a partir das flags de um lance do chess.js. */
export function soundForMove(m: { flags: string; san: string }): SoundName {
  if (m.san.includes('#') || m.san.includes('+')) return 'check';
  if (m.flags.includes('p')) return 'promote';
  if (m.flags.includes('k') || m.flags.includes('q')) return 'castle';
  if (m.flags.includes('c') || m.flags.includes('e')) return 'capture';
  return 'move';
}
