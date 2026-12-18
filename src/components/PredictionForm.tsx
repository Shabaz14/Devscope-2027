"use client";

import { useState, type FormEvent } from "react";
import { ZODIAC_SIGNS, type ZodiacId } from "@/lib/zodiac";

type CareerStatus = "student" | "professional";

const STATUS_OPTIONS: { id: CareerStatus; label: string; hint: string }[] = [
  { id: "student", label: "Engineering student", hint: "Still studying" },
  { id: "professional", label: "IT professional", hint: "Working in tech" },
];

// Shared look for a selectable tile. The hidden radio input comes first in the
// markup, so "peer-checked" and "peer-focus-visible" style the tile after it.
const tile =
  "flex h-full flex-col gap-1 bg-paper px-4 py-4 transition-colors hover:bg-ink/10 " +
  "peer-checked:bg-ink peer-checked:text-paper peer-checked:hover:bg-ink " +
  "peer-focus-visible:shadow-[inset_0_0_0_2px_var(--paper),inset_0_0_0_4px_var(--ink)]";

export default function PredictionForm() {
  const [name, setName] = useState("");
  const [sign, setSign] = useState<ZodiacId | null>(null);
  const [status, setStatus] = useState<CareerStatus | null>(null);
  const [submitted, setSubmitted] = useState(false);

  const trimmedName = name.trim();
  const ready = trimmedName.length > 0 && sign !== null && status !== null;

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!ready) return;
    // The forecast page comes in a later step. For now we just confirm.
    setSubmitted(true);
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-12">
      <div>
        <label htmlFor="name" className="mb-2 block text-sm text-muted">
          Your name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          maxLength={40}
          autoComplete="name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="Type your name"
          className="w-full border-0 border-b border-line bg-transparent py-3 font-display text-3xl font-bold tracking-tight placeholder:text-muted/40 focus:border-ink focus:shadow-[0_1px_0_0_var(--ink)] focus:outline-none sm:text-4xl"
        />
      </div>

      <fieldset>
        <legend className="mb-3 text-sm text-muted">Your zodiac sign</legend>
        <div className="grid grid-cols-2 gap-px border border-line bg-line sm:grid-cols-3 lg:grid-cols-6">
          {ZODIAC_SIGNS.map((z) => (
            <label key={z.id} className="relative block cursor-pointer">
              <input
                type="radio"
                name="sign"
                value={z.id}
                required
                checked={sign === z.id}
                onChange={() => setSign(z.id)}
                className="peer sr-only"
              />
              <span className={`${tile} peer-checked:[&_small]:text-paper/70`}>
                <span aria-hidden="true" className="text-3xl leading-none">
                  {z.glyph}
                </span>
                <span className="mt-2 text-base font-medium">{z.name}</span>
                <small className="text-xs text-muted">{z.dates}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset>
        <legend className="mb-3 text-sm text-muted">You are</legend>
        <div className="grid gap-px border border-line bg-line sm:grid-cols-2">
          {STATUS_OPTIONS.map((option) => (
            <label key={option.id} className="relative block cursor-pointer">
              <input
                type="radio"
                name="status"
                value={option.id}
                required
                checked={status === option.id}
                onChange={() => setStatus(option.id)}
                className="peer sr-only"
              />
              <span className={`${tile} py-5 peer-checked:[&_small]:text-paper/70`}>
                <span className="font-display text-2xl font-bold tracking-tight">
                  {option.label}
                </span>
                <small className="text-sm text-muted">{option.hint}</small>
              </span>
            </label>
          ))}
        </div>
      </fieldset>

      <div className="flex flex-col gap-4">
        <button
          type="submit"
          disabled={!ready}
          aria-describedby="form-help"
          className="inline-flex h-16 w-full items-center justify-center bg-ink px-10 font-display text-xl font-bold tracking-tight text-paper transition-colors hover:bg-white disabled:cursor-not-allowed disabled:bg-line disabled:text-muted sm:w-auto sm:self-start"
        >
          Reveal My 2027
        </button>

        <p id="form-help" className="text-sm text-muted">
          {ready
            ? "Ready when you are."
            : "Add your name, sign and role to continue."}
        </p>

        {submitted && (
          <p role="status" className="text-base">
            Thanks, {trimmedName}. Your forecast page is the next thing we build.
          </p>
        )}
      </div>
    </form>
  );
}