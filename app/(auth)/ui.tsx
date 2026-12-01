"use client";

import { useEffect, useRef, useState, type InputHTMLAttributes } from "react";
import type { FormState } from "./actions";
import { Notice as NoticeBox } from "@/components/ui/notice";
import { Input } from "@/components/ui/field";
import { Icon } from "@/components/ui/icon";
import { SubmitButton as Submit } from "@/components/ui/submit-button";

// Thin adapters over the shared UI foundation (components/ui) so the auth pages keep their small API.
// Errors are text + icon, never colour alone, and the error summary takes focus when a submit fails.

export const ERROR_ID = "form-error";

export function FormError({ state }: { state: FormState }) {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { if (state?.error) ref.current?.focus(); }, [state]); // state is a new object on every submit
  if (!state?.error) return null;
  return <NoticeBox ref={ref} id={ERROR_ID} tone="error" focusable>{state.error}</NoticeBox>;
}

export function Notice({ children }: { children: React.ReactNode }) {
  return <NoticeBox tone="success" title="Note">{children}</NoticeBox>;
}

type FieldProps = Omit<InputHTMLAttributes<HTMLInputElement>, "id"> & { id: string; label: string; hint?: string; invalid?: boolean };

/** `invalid` marks the field and points at the form-level error summary (field-level messages are not used on the auth forms). */
export function Field({ id, label, hint, invalid, type, ...input }: FieldProps) {
  const [visible, setVisible] = useState(false);
  const password = type === "password";
  return <Input id={id} label={label} hint={hint} aria-invalid={invalid || undefined} aria-errormessage={invalid ? ERROR_ID : undefined}
    type={password && visible ? "text" : type}
    leading={password ? <Icon name="lock" /> : type === "email" ? <Icon name="mail" /> : undefined}
    trailing={password && (
      <button type="button" aria-controls={id} aria-label={visible ? `Hide ${label.toLowerCase()}` : `Show ${label.toLowerCase()}`}
        onClick={() => setVisible(!visible)} className="grid size-11 place-items-center rounded-xl text-sage-700 hover:bg-sage-100">
        <Icon name={visible ? "eyeOff" : "eye"} />
      </button>
    )} {...input} />;
}

export function SubmitButton({ children, pendingLabel }: { children: React.ReactNode; pendingLabel: string }) {
  return <Submit pendingLabel={pendingLabel} className="w-full">{children}</Submit>;
}
