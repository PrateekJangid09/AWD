"use client";

import type { ReactNode } from "react";

export function Field({
  id,
  label,
  hint,
  error,
  children,
  optional,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  children: ReactNode;
  optional?: boolean;
}) {
  return (
    <div className={`field ${error ? "has-err" : ""}`}>
      <label htmlFor={id}>
        {label}
        {optional && <span className="opt">Optional</span>}
      </label>
      {children}
      {error ? (
        <p className="err" id={`${id}-err`} role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="hint">{hint}</p>
      ) : null}
    </div>
  );
}

export function FormSuccess({
  title,
  body,
  onReset,
  cta,
}: {
  title: string;
  body: string;
  onReset: () => void;
  cta: ReactNode;
}) {
  return (
    <div className="success">
      <span className="success-ic" aria-hidden>
        <svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
          <path d="M20 6 9 17l-5-5" />
        </svg>
      </span>
      <h2>{title}</h2>
      <p>{body}</p>
      <div className="success-row">
        {cta}
        <button type="button" className="btn btn-out" onClick={onReset}>
          Send another
        </button>
      </div>
    </div>
  );
}

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
export const isUrl = (v: string) =>
  /^(https?:\/\/)?([\w-]+\.)+[a-z]{2,}(\/\S*)?$/i.test(v.trim());
