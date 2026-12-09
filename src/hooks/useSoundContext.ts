import { createContext, useContext } from "react";

interface SoundContextType {
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
}

export const SoundContext = createContext<SoundContextType>({
  soundEnabled: false,
  setSoundEnabled: () => {},
});

export function useSoundContext() {
  return useContext(SoundContext);
}

// Simple Web Audio API synth for 8-bit sounds
let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext {
  if (!audioCtx) {
    audioCtx = new AudioContext();
  }
  return audioCtx;
}

export function playCoinSound() {
  const ctx = getAudioContext();
  const osc1 = ctx.createOscillator();
  const osc2 = ctx.createOscillator();
  const gain = ctx.createGain();

  // B5 to E6 rapidly
  osc1.type = "square";
  osc2.type = "square";
  osc2.detune.value = 10;
  
  osc1.frequency.setValueAtTime(988, ctx.currentTime);
  osc1.frequency.setValueAtTime(1319, ctx.currentTime + 0.1);
  osc2.frequency.setValueAtTime(988, ctx.currentTime);
  osc2.frequency.setValueAtTime(1319, ctx.currentTime + 0.1);

  gain.gain.setValueAtTime(0.15, ctx.currentTime);
  gain.gain.setValueAtTime(0.15, ctx.currentTime + 0.15);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.3);

  osc1.connect(gain);
  osc2.connect(gain);
  gain.connect(ctx.destination);
  osc1.start(ctx.currentTime);
  osc2.start(ctx.currentTime);
  osc1.stop(ctx.currentTime + 0.3);
  osc2.stop(ctx.currentTime + 0.3);
}

export function playPipeSound() {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "square";
  
  // Staggered dropping frequency
  osc.frequency.setValueAtTime(400, ctx.currentTime);
  osc.frequency.setValueAtTime(300, ctx.currentTime + 0.1);
  osc.frequency.setValueAtTime(200, ctx.currentTime + 0.2);
  osc.frequency.setValueAtTime(100, ctx.currentTime + 0.3);
  osc.frequency.setValueAtTime(50, ctx.currentTime + 0.4);

  gain.gain.setValueAtTime(0.2, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.5);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.5);
}

export function playBumpSound() {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "triangle";
  osc.frequency.setValueAtTime(250, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(50, ctx.currentTime + 0.15);

  gain.gain.setValueAtTime(0.3, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.15);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.15);
}

export function playJumpSound() {
  const ctx = getAudioContext();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = "square";
  osc.frequency.setValueAtTime(300, ctx.currentTime);
  osc.frequency.exponentialRampToValueAtTime(600, ctx.currentTime + 0.2);

  gain.gain.setValueAtTime(0.1, ctx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.01, ctx.currentTime + 0.2);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(ctx.currentTime);
  osc.stop(ctx.currentTime + 0.2);
}

export function playPowerupSound() {
  const ctx = getAudioContext();
  const osc1 = ctx.createOscillator();
  const gain = ctx.createGain();

  osc1.type = "square";
  
  // Rapid arpeggio
  const now = ctx.currentTime;
  const notes = [440, 554, 659, 880, 554, 659, 880, 1108]; // A, C#, E, A, C#, E, A, C#
  
  notes.forEach((freq, index) => {
    osc1.frequency.setValueAtTime(freq, now + index * 0.05);
  });

  gain.gain.setValueAtTime(0.15, now);
  gain.gain.setValueAtTime(0.15, now + notes.length * 0.05 - 0.1);
  gain.gain.exponentialRampToValueAtTime(0.01, now + notes.length * 0.05);

  osc1.connect(gain);
  gain.connect(ctx.destination);
  osc1.start(now);
  osc1.stop(now + notes.length * 0.05);
}
