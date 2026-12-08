let audioContext;
let audioUnlock = Promise.resolve(false);
let doorbellBuffer;

function reportAudioError(action, error) {
  console.warn(`Order confirmation sound could not be ${action}.`, error);
}

export function unlockDoorbellAudio() {
  const AudioContextConstructor = window.AudioContext || window.webkitAudioContext;
  if (!AudioContextConstructor) {
    reportAudioError("enabled", new Error("Web Audio API is not supported."));
    return;
  }

  try {
    audioContext ??= new AudioContextConstructor();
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

    doorbellBuffer ??= fetch(`${import.meta.env.BASE_URL}sounds/doorbell.wav`)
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
    doorbellBuffer = Promise.resolve(null);
  }
}

export function playDoorbell() {
  if (!audioContext || !doorbellBuffer) return;

  const context = audioContext;
  void Promise.all([audioUnlock, doorbellBuffer])
    .then(async ([isReady, buffer]) => {
      if (!buffer) return;
      if (!isReady || context.state !== "running") await context.resume();
      if (context.state !== "running") {
        throw new Error(`Audio context is ${context.state}.`);
      }

      const startAt = context.currentTime + 0.02;
      const outputGain = context.createGain();
      const limiter = context.createDynamicsCompressor();
      outputGain.gain.setValueAtTime(1, startAt);
      limiter.threshold.setValueAtTime(-8, startAt);
      limiter.knee.setValueAtTime(8, startAt);
      limiter.ratio.setValueAtTime(4, startAt);
      limiter.attack.setValueAtTime(0.003, startAt);
      limiter.release.setValueAtTime(0.25, startAt);
      outputGain.connect(limiter);
      limiter.connect(context.destination);

      const source = context.createBufferSource();
      source.buffer = buffer;
      source.connect(outputGain);
      source.onended = () => {
        source.disconnect();
        outputGain.disconnect();
        limiter.disconnect();
      };
      source.start(startAt);
    })
    .catch((error) => reportAudioError("played", error));
}
