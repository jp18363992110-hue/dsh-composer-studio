/* Composer Studio: injected into the local bundle derived from DSH's MIT-licensed voice input client. */
const STUDIO_NS = `composer-studio`;
const StudioUI = _deepseek_ai_dsh_client_ui_primitives_client;
const STUDIO_SAMPLE_RATE = 16000;
const STUDIO_FIRST_CHUNK_SECONDS = 1.35;
const STUDIO_STEP_SECONDS = 1.7;
const STUDIO_OVERLAP_SECONDS = 0.32;
const STUDIO_SPEECH_RMS = 0.0022;

const STUDIO_ZH = {
  optimize: `优化提示词`,
  optimizing: `优化中…`,
  optimized: `已优化`,
  emptyDraft: `先写一点内容再优化`,
  optimizeFailed: `优化失败，请重试`,
  draftChanged: `草稿已变化，未替换`,
  optimizeFailedKept: `优化失败，原稿已保留，请重试`,
  optimizeTimeout: `优化超时，原稿已保留，请重试`,
  optimizeNetwork: `网络异常，原稿已保留，请重试`,
  draftTooLong: `草稿太长，请精简后再优化`,
  outputTooLong: `优化结果过长，已保留原稿，请精简草稿后重试`,
  noModel: `当前没有可用模型`,
  richDraft: `含引用或命令，请转为纯文本后再优化`,
  restoreOriginal: `恢复原文`,
  restoredOriginal: `已恢复原文`,
  optimizedContext: `已优化 · 参考 {name}`,
  optimizedNoProject: `已优化 · 未读取到项目信息`,
  optimizeHint: `结合当前项目与最近对话改写提示词；只改草稿，不会发送`,
  liveListening: `正在听写，说话时文字会显示在这里…`,
  liveCaptionActive: `实时文字正在更新，停止后会写入完整识别结果`,
  livePaused: `实时字幕暂不可用，停止后仍会完整识别`,
  liveFallback: `完整识别失败，已保留实时文字，请确认后插入；或丢弃后重新录音`,
};
const STUDIO_EN = {
  optimize: `Optimize prompt`,
  optimizing: `Optimizing…`,
  optimized: `Optimized`,
  emptyDraft: `Write something to optimize`,
  optimizeFailed: `Optimization failed. Try again.`,
  draftChanged: `Draft changed; not replaced`,
  optimizeFailedKept: `Optimization failed. Your draft was kept; try again.`,
  optimizeTimeout: `Optimization timed out. Your draft was kept; try again.`,
  optimizeNetwork: `Network error. Your draft was kept; try again.`,
  draftTooLong: `The draft is too long. Shorten it and try again.`,
  outputTooLong: `The result was too long. Your draft was kept; shorten it and try again.`,
  noModel: `No model is available right now`,
  richDraft: `References or commands are present; convert to plain text before optimizing`,
  restoreOriginal: `Restore original`,
  restoredOriginal: `Original restored`,
  optimizedContext: `Optimized · used {name}`,
  optimizedNoProject: `Optimized · no project info read`,
  optimizeHint: `Rewrite with the current project and recent conversation. Only edits the draft; never sends it.`,
  liveListening: `Listening… words appear here as you speak`,
  liveCaptionActive: `Live text is updating; the full recognition replaces it on stop`,
  livePaused: `Live captions are paused; the full recording will still be recognized on stop`,
  liveFallback: `Full recognition failed. The live text was kept for your review; insert it, or discard and record again`,
};
const STUDIO_LOCALES = { zh: STUDIO_ZH, en: STUDIO_EN, ja: STUDIO_EN, es: STUDIO_EN, fr: STUDIO_EN, de: STUDIO_EN, ru: STUDIO_EN, pt: STUDIO_EN };
// StudioVoiceInput is registered with the original `voice-input` locale
// namespace so it keeps all shipped setup/error copy. Add the new live-caption
// strings to those dictionaries before the original module registers them.
Object.assign(zh, STUDIO_ZH);
Object.assign(en, STUDIO_EN);
for (const dict of [ja, es, fr, de, ru, pt]) Object.assign(dict, STUDIO_EN);

const STUDIO_CSS = `
.dsh-studio-opt-wrap{display:inline-flex;align-items:center;gap:6px;min-width:0;max-width:100%}
.dsh-studio-opt{height:28px;padding:0 9px;border-radius:999px;border:0.5px solid var(--dsw-alias-border-l1);background:var(--dsw-alias-interactive-bg-hover);color:var(--dsw-alias-label-primary);display:inline-flex;align-items:center;gap:5px;font:inherit;font-size:12px;font-weight:500;line-height:1;white-space:nowrap;cursor:pointer;flex:none;transition:background .15s ease,opacity .15s ease}
.dsh-studio-opt:hover:not(:disabled){background:var(--dsw-alias-interactive-bg-hover-solid)}
.dsh-studio-opt:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:2px}
.dsh-studio-opt:disabled{opacity:.45;cursor:default}
.dsh-studio-opt[data-state="applied"]{color:var(--dsw-alias-state-success-primary)}
.dsh-studio-opt[data-state="error"],.dsh-studio-opt[data-state="changed"]{color:var(--dsw-alias-state-error-primary)}
.dsh-studio-opt-status{font-size:11px;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:170px;color:var(--dsw-alias-label-secondary)}
.dsh-studio-opt-status[data-tone="error"]{color:var(--dsw-alias-state-error-primary)}
.dsh-studio-opt-status[data-tone="ok"]{color:var(--dsw-alias-state-success-primary)}
.dsh-studio-opt-restore{height:24px;padding:0 4px;border:0;background:transparent;color:var(--dsw-alias-link);font:inherit;font-size:11px;line-height:24px;white-space:nowrap;text-decoration:underline;cursor:pointer;flex:none}
.dsh-studio-opt-restore:hover{opacity:.75}
.dsh-studio-opt-restore:focus-visible{outline:2px solid var(--dsw-alias-brand-primary);outline-offset:1px;border-radius:4px}
.dsh-studio-spinner{width:12px;height:12px;border-radius:50%;border:1.5px solid currentColor;border-right-color:transparent;display:inline-block;animation:dsh-studio-spin .8s linear infinite}
@keyframes dsh-studio-spin{to{transform:rotate(360deg)}}
.dsh-studio-capture-row{gap:9px}
.dsh-studio-wave{display:flex;align-items:center;width:68px;flex:none;min-width:0}
.dsh-studio-wave>svg{width:100%;min-width:0;flex:1}
.dsh-studio-live{flex:1;min-width:0;max-height:56px;overflow-y:auto;white-space:pre-wrap;overflow-wrap:anywhere;font-size:13px;line-height:20px;color:var(--dsw-alias-label-primary);padding-right:2px;scrollbar-width:thin}
.dsh-studio-listening{flex:1;min-width:0;display:flex;align-items:center;gap:7px;font-size:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.dsh-studio-dot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-state-error-primary);flex:none;box-shadow:0 0 0 0 color-mix(in srgb,var(--dsw-alias-state-error-primary) 35%,transparent);animation:dsh-studio-pulse 1.5s ease-out infinite}
@keyframes dsh-studio-pulse{0%{box-shadow:0 0 0 0 color-mix(in srgb,var(--dsw-alias-state-error-primary) 35%,transparent)}70%{box-shadow:0 0 0 5px transparent}100%{box-shadow:0 0 0 0 transparent}}
.dsh-studio-status{display:flex;align-items:center;gap:7px;flex:none;font-size:12px;color:var(--dsw-alias-label-secondary);white-space:nowrap}
.dsh-studio-live-block{display:flex;align-items:center;gap:9px;min-width:0;flex:1}
.dsh-studio-paused{font-size:11px;line-height:1.3;color:var(--dsw-alias-state-warn-label);max-width:190px;white-space:normal}
.dsh-studio-cursor{display:inline-block;width:1px;height:1em;vertical-align:-2px;margin-left:2px;background:var(--dsw-alias-label-secondary);animation:dsh-studio-blink 1s steps(1,end) infinite}
@keyframes dsh-studio-blink{50%{opacity:0}}
.dsh-studio-sr{position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0}
@media (max-width:640px){.dsh-studio-opt{padding:0 8px}.dsh-studio-opt-status{max-width:132px}.dsh-studio-wave{width:42px}.dsh-studio-paused{max-width:130px}}
@media (prefers-reduced-motion:reduce){.dsh-studio-spinner{animation-duration:1.6s}.dsh-studio-dot{animation:none}.dsh-studio-cursor{animation:none}}
`;

function studioInstallStyles() {
  if (typeof document === `undefined`) return () => {};
  const id = `dsh-composer-studio-styles`;
  let node = document.getElementById(id);
  if (!node) {
    node = document.createElement(`style`);
    node.id = id;
    node.dataset.composerStudio = `styles`;
    document.head.appendChild(node);
  }
  node.textContent = STUDIO_CSS;
  return () => { if (node && node.parentNode) node.parentNode.removeChild(node); };
}

class StudioPcmBuffer {
  constructor() {
    this.data = new Float32Array(STUDIO_SAMPLE_RATE * 4);
    this.count = 0;
  }
  push(sample) {
    if (this.count === this.data.length) {
      const next = new Float32Array(this.data.length * 2);
      next.set(this.data);
      this.data = next;
    }
    this.data[this.count++] = sample;
  }
  slice(start, end) {
    const from = Math.max(0, Math.min(this.count, start));
    const to = Math.max(from, Math.min(this.count, end));
    return this.data.slice(from, to);
  }
}

/** Browser microphone capture that exposes 16 kHz mono PCM while recording. */
class StudioStreamingMic {
  constructor(onDispose, deviceId = ``) {
    this.onDispose = onDispose;
    this.deviceId = deviceId;
    this.stream = undefined;
    this.context = undefined;
    this.source = undefined;
    this.processor = undefined;
    this.sink = undefined;
    this.analyser = undefined;
    this.levelSamples = new Float32Array(256);
    this.pcm = new StudioPcmBuffer();
    this.resamplePos = 0;
    this.lastInputSample = 0;
    this.peakRms = 0;
    this.lifetime = new AbortController();
    this.disposal = undefined;
  }
  async start(onError) {
    const devices = navigator.mediaDevices;
    if (!devices) throw new RecordingError(`unavailable`);
    const AudioContextCtor = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextCtor) throw new RecordingError(`unavailable`);
    let stream;
    try {
      stream = await devices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, ...(this.deviceId === `` ? {} : { deviceId: { exact: this.deviceId } }) }, video: false });
    } catch (error) {
      if (error instanceof DOMException) {
        if (error.name === `NotAllowedError`) throw new RecordingError(`permission`);
        if (error.name === `NotFoundError` || error.name === `OverconstrainedError`) throw new RecordingError(`deviceMissing`);
      }
      throw error;
    }
    if (this.lifetime.signal.aborted) {
      stream.getTracks().forEach(track => { track.stop(); });
      throw new RecordingError(`cancelled`);
    }
    this.stream = stream;
    try {
      this.context = new AudioContextCtor();
      this.source = this.context.createMediaStreamSource(stream);
      this.analyser = this.context.createAnalyser();
      this.analyser.fftSize = this.levelSamples.length;
      this.source.connect(this.analyser);
      this.processor = this.context.createScriptProcessor(4096, 1, 1);
      this.sink = this.context.createGain();
      this.sink.gain.value = 0;
      this.processor.onaudioprocess = event => {
        if (this.lifetime.signal.aborted) return;
        this.processSamples(event.inputBuffer.getChannelData(0));
      };
      this.source.connect(this.processor);
      this.processor.connect(this.sink);
      this.sink.connect(this.context.destination);
      for (const track of stream.getTracks()) {
        track.addEventListener(`ended`, () => { this.interrupted(onError); }, { signal: this.lifetime.signal });
      }
      if (this.context.state === `suspended`) await this.context.resume();
    } catch (error) {
      await this.dispose();
      throw error;
    }
  }
  processSamples(input) {
    if (!input || input.length === 0) return;
    let sum = 0;
    for (let i = 0; i < input.length; i++) sum += input[i] * input[i];
    const rms = Math.sqrt(sum / input.length);
    if (rms > this.peakRms) this.peakRms = rms;
    const rate = this.context ? this.context.sampleRate : STUDIO_SAMPLE_RATE;
    const ratio = rate / STUDIO_SAMPLE_RATE;
    let pos = this.resamplePos;
    while (pos < input.length) {
      const i0 = Math.floor(pos);
      const frac = pos - i0;
      const a = i0 >= 0 && i0 < input.length ? input[i0] : this.lastInputSample;
      const b = i0 + 1 < input.length ? input[i0 + 1] : a;
      this.pcm.push(a + (b - a) * frac);
      pos += ratio;
    }
    this.resamplePos = pos - input.length;
    this.lastInputSample = input[input.length - 1] ?? this.lastInputSample;
  }
  interrupted(onError) {
    if (this.lifetime.signal.aborted) return;
    void this.dispose().catch(() => undefined);
    try { onError?.(new RecordingError(`interrupted`)); } catch (error) { console.error(`Composer Studio microphone error handler failed`, error); }
  }
  sampleCount() { return this.pcm.count; }
  sliceSamples(start, end) { return this.pcm.slice(start, end); }
  durationSamples() { return this.pcm.count; }
  amplitude() {
    if (!this.analyser) return 0;
    this.analyser.getFloatTimeDomainData(this.levelSamples);
    let sum = 0;
    for (const sample of this.levelSamples) sum += sample * sample;
    return Math.sqrt(sum / this.levelSamples.length);
  }
  async stop(maxDurationSeconds) {
    const limit = Math.max(1, Math.floor(maxDurationSeconds * STUDIO_SAMPLE_RATE));
    const samples = this.pcm.slice(0, Math.min(this.pcm.count, limit));
    const peakRms = this.peakRms;
    await this.dispose();
    return { samples, peakRms, durationSeconds: samples.length / STUDIO_SAMPLE_RATE };
  }
  dispose() {
    if (!this.disposal) {
      this.disposal = this.release();
    }
    return this.disposal;
  }
  async release() {
    this.lifetime.abort(new RecordingError(`cancelled`));
    try {
      if (this.processor) { this.processor.onaudioprocess = null; this.processor.disconnect(); }
      if (this.source) this.source.disconnect();
      if (this.analyser) this.analyser.disconnect();
      if (this.sink) this.sink.disconnect();
    } catch {}
    this.processor = undefined;
    this.source = undefined;
    this.analyser = undefined;
    this.sink = undefined;
    if (this.stream) this.stream.getTracks().forEach(track => { track.stop(); });
    this.stream = undefined;
    const context = this.context;
    this.context = undefined;
    try { if (context && context.state !== `closed`) await context.close(); }
    finally { this.onDispose(); }
  }
}

function studioRms(samples) {
  if (!samples || samples.length === 0) return 0;
  let sum = 0;
  for (let i = 0; i < samples.length; i++) sum += samples[i] * samples[i];
  return Math.sqrt(sum / samples.length);
}

function studioCompactText(text) {
  const chars = [];
  const ends = [];
  for (let i = 0; i < text.length; i++) {
    const ch = text[i];
    if (/[\p{L}\p{N}]/u.test(ch)) {
      chars.push(ch.toLowerCase());
      ends.push(i + 1);
    }
  }
  return { value: chars.join(``), ends };
}

/** Merge two overlapping live chunks; the stop-time full pass remains the source of truth. */
function studioMergeTranscript(previous, incoming) {
  const prev = String(previous || ``).trim();
  const next = String(incoming || ``).trim();
  if (!prev) return next;
  if (!next) return prev;
  const a = studioCompactText(prev);
  const b = studioCompactText(next);
  const aTail = a.value.slice(-40);
  const bHead = b.value.slice(0, 48);
  const aLen = aTail.length;
  const bLen = bHead.length;
  // Find the longest common substring that starts at the incoming head and
  // ends near the previous tail. This tolerates an inflected final word
  // ("test cases" / "test case") without swallowing a new sentence.
  let bestLen = 0;
  let bestEndA = -1;
  let bestEndB = -1;
  const dp = Array.from({ length: aLen + 1 }, () => new Uint16Array(bLen + 1));
  for (let i = 1; i <= aLen; i++) {
    for (let j = 1; j <= bLen; j++) {
      if (aTail[i - 1] !== bHead[j - 1]) continue;
      const length = dp[i - 1][j - 1] + 1;
      dp[i][j] = length;
      if (length >= bestLen) { bestLen = length; bestEndA = i - 1; bestEndB = j - 1; }
    }
  }
  const hasCjk = /[\u3400-\u9fff\u3040-\u30ff\uac00-\ud7af]/u.test(aTail + bHead);
  let cut;
  if (bestLen >= (hasCjk ? 2 : 4)) {
    const startB = bestEndB - bestLen + 1;
    if (startB <= 1 && bestEndA >= aLen - 3) cut = b.ends[bestEndB];
  } else if (hasCjk && bestLen === 1 && bestEndA === aLen - 1 && bestEndB === 0 && bLen >= 2) {
    // A single repeated CJK character at a chunk seam is common; drop just
    // that character, never a whole phrase.
    cut = b.ends[0];
  }
  let remainder = next;
  if (cut !== undefined) remainder = next.slice(cut).trimStart();
  if (!remainder) return prev;
  if (/[\s\p{P}\p{S}]$/u.test(prev)) {
    const cleaned = remainder.replace(/^[\s\p{P}\p{S}]+/u, ``);
    if (cleaned === ``) return prev;
    remainder = cleaned;
  }
  const needsSpace = /[A-Za-z0-9.,!?;:]$/u.test(prev) && /^[A-Za-z0-9]/u.test(remainder);
  return prev + (needsSpace ? ` ` : ``) + remainder;
}

function StudioWandIcon() {
  return react.createElement(`svg`, { viewBox: `0 0 20 20`, width: 14, height: 14, "aria-hidden": true, focusable: false },
    react.createElement(`path`, { d: `M11.7 2.1l1.1 2.8 2.8 1.1-2.8 1.1-1.1 2.8-1.1-2.8-2.8-1.1 2.8-1.1 1.1-2.8ZM4.8 9.3l.85 2.15 2.15.85-2.15.85L4.8 15.3l-.85-2.15-2.15-.85 2.15-.85L4.8 9.3ZM14.1 11.1l.75 1.95 1.95.75-1.95.75-.75 1.95-.75-1.95-1.95-.75 1.95-.75.75-1.95Z`, fill: `currentColor` }));
}

function StudioPromptOptimizer({ sessionId, inputActions, useInput, locked, t }) {
  const draft = useInput(state => state.draft) ?? ``;
  const phase = useInput(state => state.phase) ?? `plain`;
  const occurrenceCount = useInput(state => state.occurrences.length) ?? 0;
  const draftRef = react.useRef(draft);
  draftRef.current = draft;
  const phaseRef = react.useRef(phase);
  phaseRef.current = phase;
  const occRef = react.useRef(occurrenceCount);
  occRef.current = occurrenceCount;
  const [status, setStatus] = react.useState(`idle`);
  const [statusText, setStatusText] = react.useState(``);
  const requestAbort = react.useRef(null);
  const requestSeq = react.useRef(0);
  const statusTimer = react.useRef(null);
  const lastResult = react.useRef(null);
  const lastRequested = react.useRef(null);
  const clearStatusTimer = () => { if (statusTimer.current) { clearTimeout(statusTimer.current); statusTimer.current = null; } };
  const scheduleIdle = delay => {
    clearStatusTimer();
    statusTimer.current = setTimeout(() => { setStatus(`idle`); setStatusText(``); statusTimer.current = null; }, delay);
  };
  react.useEffect(() => () => {
    requestSeq.current++;
    clearStatusTimer();
    if (requestAbort.current) requestAbort.current.abort();
  }, []);
  react.useEffect(() => {
    requestSeq.current++;
    clearStatusTimer();
    if (requestAbort.current) requestAbort.current.abort();
    requestAbort.current = null;
    lastResult.current = null;
    lastRequested.current = null;
    setStatus(`idle`);
    setStatusText(``);
  }, [sessionId]);
  react.useEffect(() => {
    if (status === `applied` && lastResult.current && draft !== lastResult.current.optimized) {
      clearStatusTimer();
      setStatus(`idle`);
      setStatusText(``);
    } else if ((status === `error` || status === `empty` || status === `richDraft` || status === `changed`) && draft !== lastRequested.current) {
      setStatus(`idle`);
      setStatusText(``);
    }
  }, [draft, status]);
  const busy = status === `loading`;
  const hint = t(`optimizeHint`);
  const errorKey = code => {
    if (code === `draft-too-long`) return `draftTooLong`;
    if (code === `output-too-long` || code === `output-truncated`) return `outputTooLong`;
    if (code === `no-model`) return `noModel`;
    return `optimizeFailedKept`;
  };
  async function optimize() {
    if (busy || locked || phase !== `plain`) return;
    const original = draftRef.current;
    lastRequested.current = original;
    if (original.trim() === ``) {
      setStatus(`empty`);
      setStatusText(t(`emptyDraft`));
      return;
    }
    if (occRef.current > 0) {
      setStatus(`richDraft`);
      setStatusText(t(`richDraft`));
      return;
    }
    if (original.length > 20000) {
      setStatus(`error`);
      setStatusText(t(`draftTooLong`));
      return;
    }
    const seq = ++requestSeq.current;
    if (requestAbort.current) requestAbort.current.abort();
    const abort = new AbortController();
    requestAbort.current = abort;
    const startOccurrences = occRef.current;
    clearStatusTimer();
    lastResult.current = null;
    setStatus(`loading`);
    setStatusText(``);
    const requestTimer = setTimeout(() => { abort.abort(); }, 65000);
    try {
      const response = await fetch(`/api/local/composer-studio/optimize`, {
        method: `POST`,
        credentials: `same-origin`,
        headers: { "content-type": `application/json` },
        body: JSON.stringify({ sessionId, draft: original }),
        signal: abort.signal,
      });
      const data = await response.json().catch(() => null);
      if (seq !== requestSeq.current) return;
      if (!response.ok || !data || data.ok !== true || typeof data.optimized !== `string` || data.optimized.trim() === ``) {
        const code = data && typeof data.error === `string` ? data.error : (response.status === 413 ? `draft-too-long` : `optimization-failed`);
        setStatus(`error`);
        setStatusText(t(errorKey(code)));
        return;
      }
      if (draftRef.current !== original || phaseRef.current !== `plain` || occRef.current !== startOccurrences) {
        lastRequested.current = draftRef.current;
        setStatus(`changed`);
        setStatusText(t(`draftChanged`));
        return;
      }
      const optimized = data.optimized.trim();
      lastResult.current = { original, optimized };
      inputActions.setDraft(optimized);
      draftRef.current = optimized;
      const context = data.context || {};
      setStatusText(context.workspace ? t(`optimizedContext`, { name: context.workspace }) : t(`optimizedNoProject`));
      setStatus(`applied`);
    } catch (error) {
      if (seq !== requestSeq.current) return;
      setStatus(`error`);
      setStatusText(t(error && error.name === `AbortError` ? `optimizeTimeout` : `optimizeNetwork`));
    } finally {
      clearTimeout(requestTimer);
      if (requestAbort.current === abort) requestAbort.current = null;
    }
  }
  function restoreOriginal() {
    const result = lastResult.current;
    if (!result || phaseRef.current !== `plain` || draftRef.current !== result.optimized) return;
    inputActions.setDraft(result.original);
    draftRef.current = result.original;
    lastResult.current = null;
    setStatus(`restored`);
    setStatusText(t(`restoredOriginal`));
    scheduleIdle(2400);
  }
  const canRestore = status === `applied` && lastResult.current !== null && draft === lastResult.current.optimized && phase === `plain`;
  const tone = status === `applied` || status === `restored` ? `ok` : (status === `error` || status === `changed` || status === `richDraft`) ? `error` : `muted`;
  const alerting = status === `error` || status === `changed` || status === `richDraft`;
  return react.createElement(`span`, { className: `dsh-studio-opt-wrap` },
    react.createElement(`button`, {
      type: `button`, className: `dsh-studio-opt`, "data-composer-studio": `optimize`, "data-state": status,
      disabled: locked || phase !== `plain` || busy, "aria-busy": busy || undefined, title: hint,
      onMouseDown: event => { event.preventDefault(); },
      onClick: optimize,
    },
    busy ? react.createElement(`span`, { className: `dsh-studio-spinner`, "aria-hidden": true }) : react.createElement(StudioWandIcon),
    busy ? t(`optimizing`) : t(`optimize`)),
    statusText ? react.createElement(`span`, { className: `dsh-studio-opt-status`, role: alerting ? `alert` : `status`, "data-tone": tone, title: statusText }, statusText) : null,
    canRestore ? react.createElement(`button`, {
      type: `button`, className: `dsh-studio-opt-restore`, "data-composer-studio": `restore`, title: t(`restoreOriginal`),
      onMouseDown: event => { event.preventDefault(); }, onClick: restoreOriginal,
    }, t(`restoreOriginal`)) : null);
}

function StudioVoiceInput({ sessionId, inputActions, locked, onActiveChange, createStreamingMic, transcribe, openSettings,
  configure, signIn, useInput, useSpeechReadiness, usePluginNavigation, useAccountSignIn, t }) {
  const readiness = useSpeechReadiness(value => value);
  const catalog = readiness.catalog;
  const navigable = usePluginNavigation(present => present);
  const signInPresent = useAccountSignIn(present => present);
  const provider = selectedProvider(catalog);
  const local = localProvider(catalog);
  const [switching, setSwitching] = react.useState(undefined);
  react.useEffect(() => {
    if (switching !== undefined && catalog?.selection.providerId === switching) setSwitching(undefined);
  }, [switching, catalog]);
  const usable = readiness.connected && canRecord(provider) && switching === undefined;
  const cloud = provider?.location === `cloud`;
  const [phase, setPhase] = react.useState(`idle`);
  const [message, setMessage] = react.useState(``);
  const [pending, setPending] = react.useState(``);
  const [action, setAction] = react.useState(undefined);
  const [setupOpen, setSetupOpen] = react.useState(false);
  const [liveText, setLiveText] = react.useState(``);
  const [streamNotice, setStreamNotice] = react.useState(``);
  react.useEffect(() => { if (usable) setSetupOpen(false); }, [usable]);
  const current = react.useRef(undefined);
  const generation = react.useRef(0);
  const liveRef = react.useRef(null);
  const expanded = phase !== `idle`;
  react.useLayoutEffect(() => { onActiveChange(expanded); return () => { onActiveChange(false); }; }, [expanded, onActiveChange]);
  react.useEffect(() => {
    const el = liveRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [liveText, phase]);

  function feedback(text, recovery) {
    setMessage(text);
    setAction(recovery);
    setPhase(`feedback`);
  }
  function clearActiveTimers(active) {
    if (!active) return;
    if (active.timer) { clearTimeout(active.timer); active.timer = undefined; }
    if (active.ticker) { clearInterval(active.ticker); active.ticker = undefined; }
  }
  function cancel() {
    generation.current++;
    const active = current.current;
    current.current = undefined;
    if (active) {
      clearActiveTimers(active);
      if (active.chunkAbort) active.chunkAbort.abort();
      active.abort.abort();
      void active.capture.dispose();
    }
    setPending(``); setMessage(``); setAction(undefined); setPhase(`idle`); setSetupOpen(false);
    setLiveText(``); setStreamNotice(``);
  }
  react.useEffect(() => {
    setPending(``); setMessage(``); setAction(undefined); setPhase(`idle`); setSetupOpen(false);
    setLiveText(``); setStreamNotice(``);
    const blur = () => { if (current.current?.phase === `recording`) cancel(); };
    const visibility = () => {
      if (document.hidden && current.current && current.current.phase === `recording`) cancel();
    };
    const escape = event => {
      if (event.key === `Escape` && current.current) { event.preventDefault(); cancel(); }
    };
    window.addEventListener(`blur`, blur);
    document.addEventListener(`visibilitychange`, visibility);
    document.addEventListener(`keydown`, escape);
    return () => {
      window.removeEventListener(`blur`, blur);
      document.removeEventListener(`visibilitychange`, visibility);
      document.removeEventListener(`keydown`, escape);
      generation.current++;
      const active = current.current;
      current.current = undefined;
      if (active) {
        clearActiveTimers(active);
        if (active.chunkAbort) active.chunkAbort.abort();
        active.abort.abort();
        void active.capture.dispose();
      }
    };
  }, [sessionId]);

  async function pumpChunks(run) {
    const active = current.current;
    if (!active || active.phase !== `recording` || run !== generation.current || active.chunkInFlight || active.chunkPaused) return;
    const capture = active.capture;
    const total = capture.sampleCount();
    const first = active.lastEnd === 0;
    const firstReady = Math.floor(STUDIO_FIRST_CHUNK_SECONDS * STUDIO_SAMPLE_RATE);
    const step = Math.floor(STUDIO_STEP_SECONDS * STUDIO_SAMPLE_RATE);
    if (first ? total < firstReady : total - active.lastEnd < step) return;
    const overlap = first ? 0 : Math.floor(STUDIO_OVERLAP_SECONDS * STUDIO_SAMPLE_RATE);
    const start = Math.max(0, active.lastEnd - overlap);
    const end = Math.min(total, Math.floor(active.maxDurationSeconds * STUDIO_SAMPLE_RATE));
    if (end - start < 3200) return;
    const samples = capture.sliceSamples(start, end);
    active.lastEnd = end;
    if (studioRms(samples) < STUDIO_SPEECH_RMS) return;
    active.chunkInFlight = true;
    const controller = new AbortController();
    active.chunkAbort = controller;
    try {
      const wav = encodeWave(samples);
      if (wav.byteLength > active.maxAudioBytes) return;
      const result = await transcribe({ audioBase64: audioBase64(wav), providerId: active.selection.providerId, language: active.selection.language }, controller.signal);
      if (run !== generation.current || current.current !== active || active.phase !== `recording`) return;
      if (!result.ok) {
        active.chunkPaused = true;
        setStreamNotice(t(`livePaused`));
        return;
      }
      const text = (result.value?.text || ``).trim();
      if (text) {
        const merged = studioMergeTranscript(active.liveText, text);
        if (merged !== active.liveText) {
          active.liveText = merged;
          setLiveText(merged);
          setStreamNotice(``);
        }
      }
    } catch (error) {
      if (error?.name !== `AbortError` && run === generation.current && current.current === active && active.phase === `recording`) {
        active.chunkPaused = true;
        setStreamNotice(t(`livePaused`));
      }
    } finally {
      if (active.chunkAbort === controller) active.chunkAbort = null;
      active.chunkInFlight = false;
    }
  }

  async function finish() {
    const active = current.current;
    if (!active || active.phase !== `recording`) return;
    active.phase = `transcribing`;
    const run = generation.current;
    clearActiveTimers(active);
    if (active.chunkAbort) active.chunkAbort.abort();
    setPhase(`transcribing`);
    try {
      const recording = await active.capture.stop(active.maxDurationSeconds);
      if (run !== generation.current) return;
      let finalText = ``;
      let finalFailed = false;
      let finalFailureCode;
      let finalFailureMessage = ``;
      if (recording.samples.length > 0 && recording.peakRms >= 0.001) {
        const wav = encodeWave(recording.samples);
        if (wav.byteLength > active.maxAudioBytes) { feedback(t(`tooLarge`)); return; }
        const result = await transcribe({ audioBase64: audioBase64(wav), providerId: active.selection.providerId, language: active.selection.language }, active.abort.signal);
        if (run !== generation.current) return;
        if (result.ok) finalText = (result.value?.text || ``).trim();
        else {
          finalFailed = true;
          finalFailureMessage = result.error?.message || ``;
          finalFailureCode = result.error?.code === `speech/transcription-failed` ? result.error.details?.code : undefined;
        }
      }
      if (finalFailed) {
        if (active.liveText.trim()) {
          setPending(active.liveText.trim());
          feedback(t(`liveFallback`));
          return;
        } else {
          const code = finalFailureCode;
          if (code === undefined) { feedback(t(`failed`, { message: finalFailureMessage })); return; }
          feedback(t(`failure.${code}`), code === `sign-in-required` && signInPresent ? { kind: `sign-in` }
            : (code === `service-unavailable` || code === `quota-exceeded`) && local !== undefined
              ? { kind: `use-local`, provider: local } : undefined);
          return;
        }
      }
      if (finalText === ``) {
        if (active.liveText.trim()) {
          setPending(active.liveText.trim());
          feedback(t(`liveFallback`));
        } else {
          feedback(t(`empty`));
        }
        return;
      }
      if (inputActions.insertText(finalText, active.span)) {
        setPhase(`idle`); setLiveText(``); setStreamNotice(``);
      } else {
        setPending(finalText);
        feedback(t(`conflict`));
      }
    } catch (failure) {
      await active.capture.dispose().catch(() => undefined);
      if (run === generation.current) feedback(failureText(failure, t));
    } finally {
      if (run === generation.current) current.current = undefined;
    }
  }

  async function start() {
    if (!catalog || !usable || locked || current.current) return;
    const run = ++generation.current;
    const span = inputActions.captureInsertion();
    const active = {
      capture: createStreamingMic(),
      abort: new AbortController(),
      chunkAbort: null,
      chunkInFlight: false,
      span,
      selection: catalog.selection,
      cloud,
      maxDurationSeconds: catalog.maxDurationSeconds,
      maxAudioBytes: catalog.maxAudioBytes,
      phase: `requesting`,
      liveText: ``,
      lastEnd: 0,
      chunkPaused: false,
      timer: undefined,
      ticker: undefined,
    };
    current.current = active;
    setMessage(``); setPending(``); setAction(undefined); setLiveText(``); setStreamNotice(``); setPhase(`requesting`);
    try {
      await active.capture.start(failure => {
        if (run !== generation.current || current.current !== active || active.phase === `transcribing`) return;
        current.current = undefined;
        clearActiveTimers(active);
        active.abort.abort();
        feedback(failureText(failure, t));
      });
      if (run !== generation.current || current.current !== active) return;
      active.phase = `recording`;
      setPhase(`recording`);
      active.timer = setTimeout(() => { void finish(); }, active.maxDurationSeconds * 1000);
      active.ticker = setInterval(() => { void pumpChunks(run); }, 350);
    } catch (failure) {
      await active.capture.dispose().catch(() => undefined);
      if (run === generation.current) {
        current.current = undefined;
        feedback(failureText(failure, t));
      }
    }
  }

  const guidance = voiceGuidance(catalog, readiness.connected);
  function applyLocalProvider(target) {
    setSetupOpen(false); setAction(undefined); setPhase(`idle`); setSwitching(target.id);
    void configure({ providerId: target.id }).then(() => {
      if (target.preparation.phase === `unprepared` && navigable) openSettings();
    }, failure => { setSwitching(undefined); feedback(failureText(failure, t)); });
  }
  function requestSignIn() { setSetupOpen(false); setAction(undefined); setPhase(`idle`); signIn(); }
  function preventTriggerMouseDown(event) { event.preventDefault(); }
  function startOrSetup() { if (usable) void start(); else setSetupOpen(true); }
  function dismissSetup() { setSetupOpen(false); }
  function openSetupDetails() { setSetupOpen(false); openSettings(); }
  function stopRecording() { void finish(); }
  function insertPending() {
    if (inputActions.insertText(pending, inputActions.captureInsertion())) {
      setPending(``); setPhase(`idle`); setLiveText(``); setStreamNotice(``);
    }
  }
  function retryRecording() { void start(); }
  function applyLocal() { if (local !== undefined) applyLocalProvider(local); }
  function applyActionProvider() {
    if (action === undefined || action.kind === `sign-in`) return;
    applyLocalProvider(action.provider);
  }

  if (!expanded) {
    return react.createElement(react.Fragment, null,
      react.createElement(StudioUI.Tooltip, { label: t(cloud ? `dictateCloud` : `dictate`), disabled: !usable, side: `top`, portal: true },
        react.createElement(`span`, { className: VoiceInput_module_css_default.triggerAnchor },
          react.createElement(StudioUI.Button, { className: VoiceInput_module_css_default.trigger, size: `sm`, disabled: locked,
            "aria-label": t(usable ? `start` : `setupPrompt.trigger`), "aria-haspopup": usable ? undefined : `dialog`,
            onMouseDown: preventTriggerMouseDown, onClick: startOrSetup },
            react.createElement(StudioUI.IconMicrophoneOutlineRegular, { size: 18 })))),
      react.createElement(VoiceSetupDialog, { open: setupOpen && guidance !== null, kind: guidance ?? `unavailable`,
        onDismiss: dismissSetup, onOpenDetails: navigable ? openSetupDetails : undefined,
        onSignIn: signInPresent ? requestSignIn : undefined, onUseLocal: local === undefined ? undefined : applyLocal, t }));
  }

  const activeNow = current.current;
  let middle = null;
  if (phase === `recording`) {
    middle = [
      react.createElement(`div`, { key: `wave`, className: `dsh-studio-wave` },
        react.createElement(Waveform, { recording: activeNow?.capture, label: t(`recording`) })),
      react.createElement(`div`, { key: `live`, className: `dsh-studio-live-block` },
        liveText
          ? react.createElement(react.Fragment, null,
              react.createElement(`div`, { className: `dsh-studio-live`, ref: liveRef, title: liveText },
                liveText, react.createElement(`span`, { className: `dsh-studio-cursor`, "aria-hidden": true })),
              react.createElement(`span`, { className: `dsh-studio-sr`, role: `status`, "aria-live": `polite` }, t(`liveCaptionActive`)))
          : react.createElement(`div`, { className: `dsh-studio-listening`, role: `status` },
              react.createElement(`span`, { className: `dsh-studio-dot`, "aria-hidden": true }), streamNotice || t(`liveListening`)),
        liveText && streamNotice ? react.createElement(`span`, { className: `dsh-studio-paused`, role: `status` }, streamNotice) : null),
    ];
  } else if (phase === `requesting` || phase === `transcribing`) {
    middle = [
      react.createElement(`span`, { key: `status`, className: `dsh-studio-status`, role: `status` },
        react.createElement(StudioUI.StateDot, { state: `ongoing` }),
        t(phase === `requesting` ? `requesting` : provider?.preparation.phase === `waking` ? `wakingShort` : activeNow?.cloud === true ? `transcribingCloud` : `transcribingShort`)),
      liveText ? react.createElement(`div`, { key: `live`, className: `dsh-studio-live`, ref: liveRef, title: liveText }, liveText) : null,
    ];
  } else {
    middle = react.createElement(`span`, { className: VoiceInput_module_css_default.activityMessage, role: `status`, title: pending || message },
      message || t(`empty`));
  }

  return react.createElement(`div`, { className: `${VoiceInput_module_css_default.captureRow} dsh-studio-capture-row`, "data-voice-activity": phase, "data-voice-streaming": `true` },
    react.createElement(StudioUI.Button, { type: `button`, className: VoiceInput_module_css_default.roundButton, size: `sm`,
      "aria-label": t(pending ? `discard` : `cancel`), onClick: cancel },
      react.createElement(StudioUI.IconCloseOutlineRegular, { size: 14 })),
    middle,
    phase === `recording` ? react.createElement(StudioUI.Button, { type: `button`, className: VoiceInput_module_css_default.roundButton, size: `sm`,
      "aria-label": t(`stop`), title: t(`stop`), onClick: stopRecording },
      react.createElement(StudioUI.IconStopFillRegular, { size: 14 })) : null,
    phase === `feedback` && action !== undefined ? react.createElement(StudioUI.Button, { className: VoiceInput_module_css_default.inlineAction, size: `sm`, type: `button`,
      onClick: action.kind === `sign-in` ? requestSignIn : applyActionProvider },
      t(action.kind === `sign-in` ? `signIn` : `useLocal`)) : null,
    phase === `feedback` ? (pending
      ? react.createElement(StudioUI.Button, { className: VoiceInput_module_css_default.inlineAction, size: `sm`, type: `button`, onClick: insertPending }, t(`insert`))
      : react.createElement(StudioUI.Button, { className: VoiceInput_module_css_default.roundButton, size: `sm`, type: `button`, "aria-label": t(`retryRecording`), disabled: !usable || locked, onClick: retryRecording },
          react.createElement(StudioUI.IconMicrophoneOutlineRegular, { size: 18 }))) : null);
}
