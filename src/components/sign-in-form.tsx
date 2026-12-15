"use client";

import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { getSafeAuthRedirect } from "@/lib/auth-redirect";

type AuthMode = "sign-in" | "register" | "reset";

function authErrorMessage(error: { message?: string; status?: number }) {
  const message = error.message?.toLowerCase() ?? "";
  if (message.includes("invalid login credentials")) {
    return "The email or password is incorrect. Check both and try again.";
  }
  if (message.includes("email not confirmed")) {
    return "Confirm your email before signing in. Check your inbox and spam folder.";
  }
  if (message.includes("user already registered")) {
    return "An account already exists for this email. Sign in instead.";
  }
  if (message.includes("password") && message.includes("at least")) {
    return "Choose a password that meets the account requirements.";
  }
  if (message.includes("invalid email") || message.includes("unable to validate")) {
    return "Enter a valid email address.";
  }
  if (error.status === 429 || message.includes("rate limit")) {
    return "Too many attempts were made. Wait a moment, then try again.";
  }
  if (message.includes("network") || message.includes("fetch")) {
    return "TIZOOMA could not reach Supabase. Check your connection and try again.";
  }
  return "We could not complete that request. Check your details and try again.";
}

export function SignInForm() {
  const router = useRouter();
  const [mode, setMode] = useState<AuthMode>("sign-in");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(() => {
    if (typeof window === "undefined") return null;
    const params = new URL(window.location.href).searchParams;
    return params.get("error") === "auth"
      ? {
          type: "error",
          text: "This sign-in or reset link is invalid or has expired. Request a new link and try again.",
        }
      : null;
  });
  const [fieldErrors, setFieldErrors] = useState<{
    email?: string;
    password?: string;
  }>({});


  function switchMode(nextMode: AuthMode) {
    setMode(nextMode);
    setFeedback(null);
    setFieldErrors({});
    setPassword("");
  }

  function validate() {
    const errors: { email?: string; password?: string } = {};
    if (!email.trim()) {
      errors.email = "Enter your email address.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      errors.email = "Enter a complete email address.";
    }
    if (mode !== "reset" && !password) {
      errors.password =
        mode === "register"
          ? "Create a password."
          : "Enter your password.";
    } else if (mode !== "reset" && password.length < 6) {
      errors.password = "Your password must be at least 6 characters.";
    }
    setFieldErrors(errors);
    return Object.keys(errors).length === 0;
  }

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!validate()) return;

    setLoading(true);
    setFeedback(null);

    try {
      const supabase = createSupabaseBrowserClient();

      if (mode === "sign-in") {
        const { error } = await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });
        if (error) {
          setFeedback({ type: "error", text: authErrorMessage(error) });
          return;
        }

        const next = new URL(window.location.href).searchParams.get("next");
        const safeNext = getSafeAuthRedirect(next);
        router.replace(safeNext);
        router.refresh();
        return;
      }

      if (mode === "register") {
        const { data, error } = await supabase.auth.signUp({
          email: email.trim(),
          password,
          options: {
            emailRedirectTo: `${window.location.origin}/auth/callback?next=%2F`,
          },
        });
        if (error) {
          setFeedback({ type: "error", text: authErrorMessage(error) });
          return;
        }

        setFeedback({
          type: "success",
          text:
            data.session
              ? "Your account is ready. Taking you to TIZOOMA."
              : "Check your email and confirm the link before signing in.",
        });

        if (data.session) {
          router.replace("/");
          router.refresh();
        }
        return;
      }

      const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
        redirectTo: `${window.location.origin}/auth/callback?next=%2Fauth%2Freset-password`,
      });
      if (error) {
        setFeedback({ type: "error", text: authErrorMessage(error) });
        return;
      }
      setFeedback({
        type: "success",
        text: "If an account exists for this email, a password reset link is on its way.",
      });
    } catch {
      setFeedback({
        type: "error",
        text: "TIZOOMA could not reach the sign-in service. Check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  async function continueWithGoogle() {
    setLoading(true);
    setFeedback(null);
    try {
      const supabase = createSupabaseBrowserClient();
      const next = new URL(window.location.href).searchParams.get("next");
      const safeNext = getSafeAuthRedirect(next);
      const { error } = await supabase.auth.signInWithOAuth({
        provider: "google",
        options: {
          redirectTo: `${window.location.origin}/auth/callback?next=${encodeURIComponent(safeNext)}`,
        },
      });
      if (error) {
        setFeedback({
          type: "error",
          text: "Google sign-in could not start. Confirm the provider settings, then try again.",
        });
        setLoading(false);
      }
    } catch {
      setFeedback({
        type: "error",
        text: "Google sign-in could not start. Check your connection and try again.",
      });
      setLoading(false);
    }
  }

  const title =
    mode === "sign-in"
      ? "Sign in to TIZOOMA"
      : mode === "register"
        ? "Create your TIZOOMA account"
        : "Reset your password";

  const submitLabel =
    mode === "sign-in"
      ? "Sign in"
      : mode === "register"
        ? "Create account"
        : "Send reset link";

  return (
    <div className="auth-form-wrap">
      <h1>{title}</h1>
      <p className="auth-introduction">
        {mode === "sign-in"
          ? "Continue with Google, or use your email and password."
          : mode === "register"
            ? "Create a private account for your direction, goals and reflections."
            : "Enter the email connected to your account."}
      </p>

      {mode === "sign-in" && (
        <button
            type="button"
            className="auth-google-button"
            onClick={continueWithGoogle}
            disabled={loading}
        >
            <span aria-hidden="true" className="auth-google-mark">G</span>
            Continue with Google
        </button>
      )}

      {mode === "sign-in" && (
        <div className="auth-divider" aria-hidden="true">
            <span>or use email</span>
        </div>
      )}

      <form className="auth-form" onSubmit={submit} noValidate>
        <div className="auth-field">
          <label htmlFor="auth-email">Email address</label>
          <input
            id="auth-email"
            type="email"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setFieldErrors((current) => ({ ...current, email: undefined }));
              setFeedback(null);
            }}
            autoComplete="email"
            aria-invalid={Boolean(fieldErrors.email)}
            aria-describedby={fieldErrors.email ? "auth-email-error" : undefined}
            placeholder="you@example.com"
          />
          {fieldErrors.email && (
            <p id="auth-email-error" className="auth-field-error">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {mode !== "reset" && (
          <div className="auth-field">
            <label htmlFor="auth-password">Password</label>
            <div className="auth-password-wrap">
              <input
                id="auth-password"
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(event) => {
                  setPassword(event.target.value);
                  setFieldErrors((current) => ({
                    ...current,
                    password: undefined,
                  }));
                  setFeedback(null);
                }}
                autoComplete={
                  mode === "register" ? "new-password" : "current-password"
                }
                aria-invalid={Boolean(fieldErrors.password)}
                aria-describedby={
                  fieldErrors.password ? "auth-password-error" : undefined
                }
                placeholder={mode === "register" ? "At least 6 characters" : "Your password"}
              />
              <button
                type="button"
                className="auth-password-toggle"
                onClick={() => setShowPassword((visible) => !visible)}
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? (
                  <EyeOff aria-hidden="true" size={18} />
                ) : (
                  <Eye aria-hidden="true" size={18} />
                )}
              </button>
            </div>
            {fieldErrors.password && (
              <p id="auth-password-error" className="auth-field-error">
                {fieldErrors.password}
              </p>
            )}
          </div>
        )}

        {feedback && (
          <div
            className={`auth-feedback auth-feedback-${feedback.type}`}
            role={feedback.type === "error" ? "alert" : "status"}
            aria-live="polite"
          >
            {feedback.text}
          </div>
        )}

        <Button type="submit" className="auth-submit" disabled={loading}>
          {loading && <LoaderCircle className="auth-loading" aria-hidden="true" size={17} />}
          {loading ? "Please wait..." : submitLabel}
        </Button>
      </form>

      <div className="auth-links">
        {mode === "sign-in" ? (
          <>
            <button type="button" onClick={() => switchMode("reset")}>
              Forgot password?
            </button>
            <p>
              New to TIZOOMA?{" "}
              <button type="button" onClick={() => switchMode("register")}>
                Create an account
              </button>
            </p>
          </>
        ) : (
          <button type="button" onClick={() => switchMode("sign-in")}>
            Back to sign in
          </button>
        )}
      </div>
    </div>
  );
}
