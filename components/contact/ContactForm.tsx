"use client";

import { useActionState } from "react";
import { sendContactMessage } from "@/app/contact/actions";
import type { ContactFormState } from "@/app/contact/actions";

const INITIAL_STATE: ContactFormState = {
  status: "idle",
  message: "",
};

export function ContactForm({ configured }: { configured: boolean }) {
  const [state, formAction, pending] = useActionState(
    sendContactMessage,
    INITIAL_STATE,
  );

  return (
    <form className="contact-form" action={formAction} noValidate>
      <div className="contact-form__row">
        <label>
          Name
          <input
            type="text"
            name="name"
            autoComplete="name"
            minLength={2}
            maxLength={80}
            required
            aria-describedby={state.errors?.name ? "name-error" : undefined}
          />
          {state.errors?.name ? (
            <small id="name-error">{state.errors.name}</small>
          ) : null}
        </label>
        <label>
          Email
          <input
            type="email"
            name="email"
            autoComplete="email"
            maxLength={160}
            required
            aria-describedby={state.errors?.email ? "email-error" : undefined}
          />
          {state.errors?.email ? (
            <small id="email-error">{state.errors.email}</small>
          ) : null}
        </label>
      </div>
      <label>
        Subject <span>(optional)</span>
        <input
          type="text"
          name="subject"
          maxLength={120}
          aria-describedby={state.errors?.subject ? "subject-error" : undefined}
        />
        {state.errors?.subject ? (
          <small id="subject-error">{state.errors.subject}</small>
        ) : null}
      </label>
      <label>
        Message
        <textarea
          name="message"
          rows={7}
          minLength={20}
          maxLength={2000}
          required
          aria-describedby={state.errors?.message ? "message-error" : undefined}
        />
        {state.errors?.message ? (
          <small id="message-error">{state.errors.message}</small>
        ) : null}
      </label>
      <label className="contact-form__honeypot" aria-hidden="true">
        Website
        <input type="text" name="website" tabIndex={-1} autoComplete="off" />
      </label>
      <button type="submit" disabled={!configured || pending}>
        {pending ? "Sending…" : "Send message"}
      </button>
      <p
        className={`form-status form-status--${state.status}`}
        role="status"
        aria-live="polite"
      >
        {!configured && state.status === "idle"
          ? "Message delivery is not configured yet. The form will become available when a delivery provider is connected."
          : state.message}
      </p>
    </form>
  );
}
