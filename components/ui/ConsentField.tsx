import Link from "next/link";
import type { UseFormRegisterReturn } from "react-hook-form";

// Never pre-ticked: consent has to be an active choice. The policy opens in a
// new tab so a half-written enquiry isn't lost. The whole row is the label, so
// the tap target is the full row rather than the 20px box.
export function ConsentField({ id, field, error, errorClassName }: { id: string; field: UseFormRegisterReturn; error?: string; errorClassName: string }) {
  return <div className="form-consent">
    <label className="form-consent-row" htmlFor={id}>
      <input id={id} type="checkbox" required {...field} aria-invalid={!!error} aria-describedby={error ? `${id}-error` : undefined}/>
      <span className="form-consent-label">I agree to the <Link href="/privacy-policy" target="_blank" rel="noopener noreferrer">Privacy Policy<span className="sr-only"> (opens in a new tab)</span></Link> and to being contacted about my enquiry.</span>
    </label>
    {error && <p id={`${id}-error`} className={errorClassName} role="alert">{error}</p>}
  </div>;
}
