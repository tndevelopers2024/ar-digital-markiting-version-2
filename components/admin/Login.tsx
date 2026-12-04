"use client";
import { useActionState } from "react";
import { login } from "@/app/admin/actions";
import { Brand } from "@/components/ui/Brand";

export function Login() {
  const [message, action, pending] = useActionState(login, "");
  return (
    <div className="cms-login-page">
      <form className="cms-login" action={action}>
        <Brand />
        <h1 className="sr-only">Editor sign in</h1>
        <label>
          Email address
          <input
            name="email"
            type="email"
            autoComplete="email"
            placeholder="admin@ardigitalmarketing.com"
            required
          />
        </label>
        <label>
          Password
          <input
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
          />
        </label>
        <button className="cms-primary" disabled={pending}>
          {pending ? "Signing in…" : "Sign in"}
        </button>
        {message && <p role="alert">{message}</p>}
      </form>
    </div>
  );
}
