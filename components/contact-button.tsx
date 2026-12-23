"use client";

import { ReactNode, FormEvent, useId, useState } from "react";
import { createPortal } from "react-dom";

export function ContactButton({ className, children }: { className: string; children?: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error" | "limit">("idle");
  const title = useId();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (state === "sending") return;
    const form = event.currentTarget;
    setState("sending");
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
        signal: AbortSignal.timeout(20000)
      });
      if (response.status === 204) {
        form.reset();
        setState("sent");
      } else {
        setState(response.status === 429 ? "limit" : "error");
      }
    } catch {
      setState("error");
    }
  }

  return <>
    <button type="button" aria-haspopup="dialog" className={className}
      onClick={() => { if (state === "sent") setState("idle"); setOpen(true); }}>{children ?? "email me"}</button>
    {open && createPortal(
      <dialog ref={node => { if (node && !node.open) node.showModal(); }}
        aria-labelledby={title} onClose={() => setOpen(false)}
        className="m-auto w-[min(28rem,92vw)] rounded-3xl border border-border bg-surface p-6 text-text shadow-soft backdrop:bg-black/40 sm:p-8">
        <div className="mb-5 flex items-center justify-between">
          <h2 id={title} className="font-serif text-3xl font-semibold">Email me</h2>
          <button className="p-2 text-sm font-semibold text-accent-ink" type="button"
            onClick={e => e.currentTarget.closest("dialog")?.close()}>Close</button>
        </div>
        {state === "sent" ? <p role="status">Thanks for reaching out! Your message was sent.</p> :
          <form onSubmit={submit} className="space-y-4">
            <label className="block font-semibold">Your email
              <input name="email" required type="email" autoComplete="email" maxLength={254}
                pattern=".+@.+[.].+" autoFocus
                className="mt-2 block w-full rounded-xl border border-border bg-bg px-3 py-2 font-normal focus:outline-accent"/>
            </label>
            <label aria-hidden="true" className="absolute -left-[10000px]">Leave this blank
              <input name="website" tabIndex={-1} autoComplete="off"/>
            </label>
            <label className="block font-semibold">Message
              <textarea required name="message" rows={5} maxLength={4000}
                onChange={e => e.target.setCustomValidity(e.target.value.trim() ? "" : "Please enter a message.")}
                className="mt-2 block w-full rounded-xl border border-border bg-bg px-3 py-2 font-normal focus:outline-accent"/>
            </label>
            {(state === "error" || state === "limit") && <p role="alert">{state === "limit"
              ? "Too many messages. Please wait a minute and try again."
              : "I couldn’t send your message. Check your email address and try again."}</p>}
            <button type="submit" disabled={state === "sending"}
              className="w-full rounded-full bg-accent-ink px-5 py-3 font-semibold text-surface disabled:opacity-60">
              {state === "sending" ? "Sending…" : "Send message"}
            </button>
          </form>}
      </dialog>, document.body)}
  </>;
}
