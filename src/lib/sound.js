// Short synthesized cues: no audio files to load, and silence if unsupported.

const CUES = {
    reward: [[660, 0], [880, 0.08]],
    levelUp: [[523, 0], [659, 0.1], [784, 0.2], [1047, 0.3]],
    redeemed: [[880, 0], [1175, 0.09]],
};

let context;

export const playCue = (name) => {
    const AudioContext = window.AudioContext ?? window.webkitAudioContext;
    if (!AudioContext) return;
    try {
        context ??= new AudioContext();
        context.resume();
        for (const [frequency, delay] of CUES[name]) {
            const start = context.currentTime + delay;
            const oscillator = context.createOscillator();
            const gain = context.createGain();
            oscillator.type = 'triangle';
            oscillator.frequency.value = frequency;
            gain.gain.setValueAtTime(0.0001, start);
            gain.gain.exponentialRampToValueAtTime(0.12, start + 0.015);
            gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22);
            oscillator.connect(gain).connect(context.destination);
            oscillator.start(start);
            oscillator.stop(start + 0.25);
        }
    } catch {
        // Sound is decoration; never let it interrupt the action.
    }
};
