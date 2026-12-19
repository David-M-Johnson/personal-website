"use client";

import { useEffect, useRef, useState } from "react";
import { DAVID_EMAIL_MAILTO } from "../lib/contact";

const api = (process.env.NEXT_PUBLIC_API_ORIGIN || "https://david-cite-api-gvyzwp77za-uk.a.run.app").replace(/\/$/, "");
const rate = 16000;
const limit = 60;
const action = "rounded-full border border-accent px-5 py-2 font-semibold text-accent-ink hover:bg-surface-2 disabled:opacity-50";
type Phase = "ready" | "waiting" | "recording" | "processing" | "review" | "sending" | "sent";

// Decode the browser's native format locally. Only mono PCM ever leaves the device.
async function prepare(blob: Blob) {
  const audio = await new OfflineAudioContext(1, 1, rate).decodeAudioData(await blob.arrayBuffer());
  const length = Math.min(audio.length, rate * limit);
  if (length < rate / 4) throw new Error("Too short");
  const bytes = new DataView(new ArrayBuffer(44 + length * 2));
  function label(offset: number, text: string) {
    Array.from(text).forEach((c, i) => bytes.setUint8(offset + i, c.charCodeAt(0)));
  }
  label(0, "RIFF");
  bytes.setUint32(4, 36 + length * 2, true);
  label(8, "WAVEfmt ");
  bytes.setUint32(16, 16, true);
  bytes.setUint16(20, 1, true);
  bytes.setUint16(22, 1, true);
  bytes.setUint32(24, rate, true);
  bytes.setUint32(28, rate * 2, true);
  bytes.setUint16(32, 2, true);
  bytes.setUint16(34, 16, true);
  label(36, "data");
  bytes.setUint32(40, length * 2, true);
  const samples = audio.getChannelData(0);
  for (let i = 0; i < length; i++) {
    bytes.setInt16(44 + i * 2, Math.round(Math.max(-1, Math.min(1, samples[i])) * 32767), true);
  }
  return new Blob([bytes.buffer], { type: "audio/wav" });
}

export function VoiceMemo() {
  const dialog = useRef<HTMLDialogElement>(null);
  const session = useRef(0);
  const stop = useRef(() => {});
  const [phase, setPhase] = useState<Phase>("ready");
  const [seconds, setSeconds] = useState(limit);
  const [clip, setClip] = useState<Blob>();
  const [url, setUrl] = useState("");
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => () => { session.current++; stop.current(); }, []);
  useEffect(() => {
    if (!clip) return;
    const preview = URL.createObjectURL(clip);
    setUrl(preview);
    return () => URL.revokeObjectURL(preview);
  }, [clip]);

  function reset() {
    session.current++;
    stop.current();
    setClip(undefined);
    setUrl("");
    setError("");
    setPhase("ready");
  }

  async function record() {
    reset();
    const id = session.current;
    if (!navigator.mediaDevices?.getUserMedia || !window.MediaRecorder || !window.OfflineAudioContext) {
      setError("Recording is unavailable in this browser. Try Safari or Chrome over HTTPS.");
      return;
    }
    setPhase("waiting");
    let stream: MediaStream | undefined;
    const release = () => stream?.getTracks().forEach(track => track.stop());
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: { channelCount: 1 } });
      if (session.current !== id) return release();
      const recorder = new MediaRecorder(stream);
      const parts: Blob[] = [];
      recorder.ondataavailable = event => parts.push(event.data);
      recorder.start();
      const end = Date.now() + limit * 1000;
      setSeconds(limit);
      setPhase("recording");
      const timer = window.setInterval(() => {
        setSeconds(Math.max(0, Math.ceil((end - Date.now()) / 1000)));
      }, 200);
      const finish = () => {
        clearInterval(timer);
        clearTimeout(timeout);
        if (recorder.state !== "inactive") recorder.stop();
        release();
      };
      const timeout = window.setTimeout(finish, limit * 1000);
      stop.current = finish;
      recorder.onerror = () => {
        if (id !== session.current) return;
        reset();
        setError("Recording was interrupted. Please try again.");
      };
      recorder.onstop = async () => {
        finish();
        if (id !== session.current) return;
        setPhase("processing");
        try {
          const result = await prepare(new Blob(parts, { type: recorder.mimeType }));
          if (id !== session.current) return;
          setClip(result);
          setPhase("review");
        } catch {
          if (id !== session.current) return;
          setPhase("ready");
          setError("Couldn’t prepare the audio. Try recording again for at least a second.");
        }
      };
    } catch {
      release();
      if (id !== session.current) return;
      setPhase("ready");
      setError("Couldn’t access your microphone. Check your browser permissions and try again.");
    }
  }

  async function send() {
    if (!clip || phase !== "review") return;
    setPhase("sending");
    setError("");
    const controller = new AbortController();
    const timer = window.setTimeout(() => controller.abort(), 60000);
    try {
      const response = await fetch(api + "/api/voice-memo", {
        method: "POST", body: clip.slice(44, clip.size, "application/octet-stream"),
        headers: { "X-Reply-To": email.trim() }, signal: controller.signal
      });
      if (response.status === 429) {
        setError("Too many messages. Please try later or email me instead.");
        setPhase("review");
        return;
      }
      if (!response.ok || !(await response.json()).sent) throw new Error();
      setClip(undefined);
      setPhase("sent");
    } catch {
      setPhase("review");
      setError("Couldn’t confirm delivery. You can retry or email me instead.");
    } finally {
      clearTimeout(timer);
    }
  }

  return <>
    <button type="button" aria-haspopup="dialog" onClick={() => dialog.current?.showModal()}
      className="group inline-flex min-h-11 items-center gap-1.5 whitespace-nowrap rounded-sm font-semibold text-accent-ink transition-colors hover:text-text focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">
      <span className="underline decoration-accent/40 underline-offset-4 group-hover:decoration-current">Send me a voice memo</span>
      <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" className="shrink-0" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
        <rect x="9" y="2" width="6" height="13" rx="3"/><path d="M5 10v2a7 7 0 0 0 14 0v-2M12 19v3M9 22h6"/>
      </svg>
    </button>
    <dialog ref={dialog} aria-labelledby="memo-heading" onCancel={e => { if (phase === "sending") e.preventDefault(); }}
      onClose={() => { reset(); setEmail(""); }}
      className="m-auto text-center w-[min(92vw,25rem)] rounded-3xl border border-border bg-surface p-6 text-base font-normal text-text shadow-xl backdrop:bg-black/50">
      <h2 id="memo-heading" className="text-2xl font-semibold tracking-tight">Voice memo for David</h2>
      <p className="my-4 text-muted" role="status">
        {phase === "ready" && "Record up to 60 seconds. You can listen back before sending it to me by email."}
        {phase === "waiting" && "Waiting for microphone access…"}
        {phase === "recording" && "Recording…"}
        {phase === "processing" && "Preparing playback…"}
        {phase === "review" && "Listen back or record a new take."}
        {phase === "sending" && "Sending…"}
        {phase === "sent" && "Sent. Thanks for leaving me a message!"}
      </p>
      {phase === "recording" && <div className="mb-5 text-4xl font-semibold tabular-nums">
        <span className="mr-3 inline-block h-3 w-3 rounded-full bg-red-600" />{Math.floor(seconds / 60)}:{String(seconds % 60).padStart(2, "0")}
      </div>}
      {error && <p role="alert" className="my-3">{error} <a className="underline" href={DAVID_EMAIL_MAILTO}>Email David</a></p>}
      {phase === "ready" && <button className={action} onClick={record}>Start recording</button>}
      {phase === "recording" && <button className={action} onClick={() => stop.current()}>Stop recording</button>}
      {clip && <form className="space-y-4" onSubmit={e => { e.preventDefault(); void send(); }}>
        {url && <audio className="w-full" controls src={url} aria-label="Your voice memo" />}
        <label className="block text-left text-sm">Your email (optional, for a reply)
          <input className="mt-1 w-full rounded-xl border border-border bg-surface-2 p-3 text-base" type="email" autoComplete="email"
            maxLength={254} disabled={phase === "sending"} value={email} onChange={e => setEmail(e.target.value)} />
        </label>
        <div className="flex flex-wrap items-center justify-center gap-4">
          <button type="button" disabled={phase === "sending"} onClick={record}>Record again</button>
          <button className={action} disabled={phase === "sending"}>Send memo</button>
        </div>
      </form>}
      <button className="mx-auto mt-4 block p-2 text-sm text-muted underline" disabled={phase === "sending"}
        onClick={() => dialog.current?.close()}>{phase === "sent" ? "Done" : "Cancel"}</button>
    </dialog>
  </>;
}
