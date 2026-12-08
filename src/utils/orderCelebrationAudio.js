let audioContext;
let audioUnlock = Promise.resolve(false);
let chimeBuffer;
const playedCues = new Set();
const activeSources = new Map();
const activeSpeech = new Map();
const stoppedOrders = new Set();
const stoppedFireOrders = new Set();

const maleVoiceNames =
  /\b(male|david|mark|guy|alex|daniel|james|oliver|george|tom|aaron|fred|ryan|matthew|christopher|arthur|thomas|andrew|rishi)\b/i;
const femaleVoiceNames =
  /\b(female|zira|susan|samantha|victoria|karen|hazel|aria|jenny|sara|eva|natasha|linda|heather)\b/i;

function reportAudioError(action, error) {
  console.warn(`Order celebration audio could not be ${action}.`, error);
}

function claimCue(orderId, cue) {
  if (stoppedOrders.has(orderId)) return false;
  const key = `${orderId}:${cue}`;
  if (playedCues.has(key)) return false;
  playedCues.add(key);
  return true;
}

function registerSource(orderId, source, nodes) {
  const sources = activeSources.get(orderId) ?? new Set();
  const entry = { source, nodes };
  sources.add(entry);
  activeSources.set(orderId, sources);
  source.onended = () => {
    source.disconnect();
    nodes.forEach((node) => node.disconnect());
    sources.delete(entry);
    if (!sources.size) activeSources.delete(orderId);
  };
}

function makeNoiseBuffer(context, duration) {
  const buffer = context.createBuffer(1, Math.ceil(context.sampleRate * duration), context.sampleRate);
  const samples = buffer.getChannelData(0);
  let lowFrequency = 0;
  for (let index = 0; index < samples.length; index += 1) {
    const whiteNoise = Math.random() * 2 - 1;
    lowFrequency = lowFrequency * 0.94 + whiteNoise * 0.06;
    samples[index] = whiteNoise * 0.72 + lowFrequency * 0.28;
  }
  return buffer;
}

async function getRunningContext() {
  if (!audioContext) return null;
  await audioUnlock;
  if (audioContext.state !== "running") await audioContext.resume();
  if (audioContext.state !== "running") {
    throw new Error(`Audio context is ${audioContext.state}.`);
  }
  return audioContext;
}

export function beginOrderCelebrationAudio(orderId) {
  stoppedOrders.delete(orderId);
  stoppedFireOrders.delete(orderId);
}

export function prepareOrderCelebrationAudio() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    reportAudioError("enabled", new Error("Web Audio API is not supported."));
    return;
  }

  try {
    audioContext ??= new AudioContextConstructor();
    window.speechSynthesis?.getVoices();
    audioUnlock =
      audioContext.state === "running"
        ? Promise.resolve(true)
        : audioContext.resume().then(
            () => audioContext.state === "running",
            (error) => {
              reportAudioError("unlocked", error);
              return false;
            },
          );
    chimeBuffer ??= fetch(`${import.meta.env.BASE_URL}sounds/doorbell.wav`)
      .then((response) => {
        if (!response.ok) throw new Error(`Audio request failed (${response.status}).`);
        return response.arrayBuffer();
      })
      .then((data) => audioContext.decodeAudioData(data))
      .catch((error) => {
        reportAudioError("loaded", error);
        return null;
      });
  } catch (error) {
    reportAudioError("prepared", error);
    audioUnlock = Promise.resolve(false);
    chimeBuffer = Promise.resolve(null);
  }
}

export async function playWokWhoosh(orderId) {
  if (!claimCue(orderId, "whoosh")) return;
  try {
    const context = await getRunningContext();
    if (!context || stoppedOrders.has(orderId)) return;

    const now = context.currentTime;
    const source = context.createBufferSource();
    const filter = context.createBiquadFilter();
    const gain = context.createGain();
    source.buffer = makeNoiseBuffer(context, 0.82);
    filter.type = "lowpass";
    filter.frequency.setValueAtTime(380, now);
    filter.frequency.exponentialRampToValueAtTime(1500, now + 0.22);
    filter.frequency.exponentialRampToValueAtTime(520, now + 0.8);
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.exponentialRampToValueAtTime(0.15, now + 0.14);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.82);
    source.connect(filter);
    filter.connect(gain);
    gain.connect(context.destination);
    registerSource(orderId, source, [filter, gain]);
    source.start(now);
    source.stop(now + 0.84);
  } catch (error) {
    reportAudioError("played the pan whoosh", error);
  }
}

export async function startFireSound(orderId) {
  if (!claimCue(orderId, "fire")) return;
  try {
    const context = await getRunningContext();
    if (!context || stoppedOrders.has(orderId) || stoppedFireOrders.has(orderId)) return;

    const now = context.currentTime;
    const noise = makeNoiseBuffer(context, 1.7);
    const fire = context.createBufferSource();
    const fireFilter = context.createBiquadFilter();
    const fireGain = context.createGain();
    fire.buffer = noise;
    fire.loop = true;
    fireFilter.type = "lowpass";
    fireFilter.frequency.setValueAtTime(1100, now);
    fireGain.gain.setValueAtTime(0.001, now);
    fireGain.gain.linearRampToValueAtTime(0.035, now + 0.18);
    fireGain.gain.setValueAtTime(0.035, now + 1.2);
    fireGain.gain.linearRampToValueAtTime(0.001, now + 1.62);
    fire.connect(fireFilter);
    fireFilter.connect(fireGain);
    fireGain.connect(context.destination);
    registerSource(orderId, fire, [fireFilter, fireGain]);
    fire.start(now);
    fire.stop(now + 1.65);

    const crackleBuffer = makeNoiseBuffer(context, 0.08);
    [0.12, 0.43, 0.81, 1.14, 1.43].forEach((offset, index) => {
      const crackle = context.createBufferSource();
      const bandpass = context.createBiquadFilter();
      const crackleGain = context.createGain();
      const startAt = now + offset;
      crackle.buffer = crackleBuffer;
      bandpass.type = "bandpass";
      bandpass.frequency.setValueAtTime(1250 + index * 190, startAt);
      bandpass.Q.setValueAtTime(0.8, startAt);
      crackleGain.gain.setValueAtTime(0.001, startAt);
      crackleGain.gain.exponentialRampToValueAtTime(0.012, startAt + 0.012);
      crackleGain.gain.exponentialRampToValueAtTime(0.001, startAt + 0.075);
      crackle.connect(bandpass);
      bandpass.connect(crackleGain);
      crackleGain.connect(context.destination);
      registerSource(orderId, crackle, [bandpass, crackleGain]);
      crackle.start(startAt);
      crackle.stop(startAt + 0.08);
    });
  } catch (error) {
    reportAudioError("played the fire sound", error);
  }
}

export function stopFireSound(orderId) {
  stoppedFireOrders.add(orderId);
  const sources = activeSources.get(orderId);
  if (!sources) return;
  sources.forEach(({ source }) => {
    try {
      source.stop();
    } catch (error) {
      if (error.name !== "InvalidStateError") reportAudioError("stopped the fire sound", error);
    }
  });
}

function chooseEnglishVoice(voices) {
  const englishVoices = voices.filter((voice) => voice.lang?.toLowerCase().startsWith("en"));
  return (
    englishVoices.find((voice) => maleVoiceNames.test(voice.name)) ??
    englishVoices.find(
      (voice) =>
        !femaleVoiceNames.test(voice.name) && /\b(natural|neural|premium)\b/i.test(voice.name),
    ) ??
    englishVoices.find((voice) => !femaleVoiceNames.test(voice.name)) ??
    englishVoices[0]
  );
}

export function announceOrderPlaced(orderId) {
  if (!claimCue(orderId, "announcement")) return;
  if (!("speechSynthesis" in window) || !("SpeechSynthesisUtterance" in window)) {
    reportAudioError("announced", new Error("Speech synthesis is not supported."));
    return;
  }

  try {
    const synthesis = window.speechSynthesis;
    const utterance = new SpeechSynthesisUtterance("Your order has been placed!");
    const voice = chooseEnglishVoice(synthesis.getVoices());
    utterance.lang = voice?.lang || "en-US";
    if (voice) utterance.voice = voice;
    utterance.pitch = voice && maleVoiceNames.test(voice.name) ? 1 : 0.86;
    utterance.rate = 0.96;
    utterance.volume = 0.9;
    utterance.onend = () => activeSpeech.delete(orderId);
    utterance.onerror = (event) => {
      activeSpeech.delete(orderId);
      if (!["canceled", "interrupted"].includes(event.error)) {
        reportAudioError("announced", new Error(event.error));
      }
    };
    activeSpeech.set(orderId, utterance);
    synthesis.speak(utterance);
  } catch (error) {
    reportAudioError("announced", error);
  }
}

export async function playOrderChime(orderId) {
  if (!claimCue(orderId, "chime")) return;
  try {
    const [context, buffer] = await Promise.all([getRunningContext(), chimeBuffer]);
    if (!context || !buffer || stoppedOrders.has(orderId)) return;

    const startAt = context.currentTime + 0.02;
    const source = context.createBufferSource();
    const gain = context.createGain();
    source.buffer = buffer;
    gain.gain.setValueAtTime(0.72, startAt);
    source.connect(gain);
    gain.connect(context.destination);
    registerSource(orderId, source, [gain]);
    source.start(startAt, 1.2, 0.72);
  } catch (error) {
    reportAudioError("played the success chime", error);
  }
}

export function stopOrderCelebrationAudio(orderId) {
  stoppedOrders.add(orderId);
  const sources = activeSources.get(orderId);
  if (sources) {
    sources.forEach(({ source }) => {
      try {
        source.stop();
      } catch (error) {
        if (error.name !== "InvalidStateError") reportAudioError("stopped", error);
      }
    });
    activeSources.delete(orderId);
  }

  if (activeSpeech.has(orderId)) {
    window.speechSynthesis.cancel();
    activeSpeech.delete(orderId);
  }
}
