"use client";

import { Eye, EyeOff, LoaderCircle } from "lucide-react";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";

export function ResetPasswordForm() {
  const router = useRouter();
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [feedback, setFeedback] = useState<{
    type: "error" | "success";
    text: string;
  } | null>(null);
  const [fieldError, setFieldError] = useState("");

  useEffect(() => {
    const supabase = createSupabaseBrowserClient();
    void supabase.auth.getSession().then(({ data }) => {
      if (!data.session) {
        setFeedback({
          type: "error",
          text: "This reset link is missing a valid session. Request a new password reset link.",
        });
      }
    });
  }, []);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (password.length < 6) {
      setFieldError("Choose a password with at least 6 characters.");
      setFeedback(null);
      return;
    }

    setLoading(true);
    setFeedback(null);
    setFieldError("");

    try {
      const supabase = createSupabaseBrowserClient();
      const { error } = await supabase.auth.updateUser({ password });
      if (error) {
        setFeedback({
          type: "error",
          text: "This reset link may have expired. Request a new password reset link.",
        });
        return;
      }

      setFeedback({
        type: "success",
        text: "Your password is updated. Taking you to TIZOOMA.",
      });
      window.setTimeout(() => {
        router.replace("/");
        router.refresh();
      }, 800);
    } catch {
      setFeedback({
        type: "error",
        text: "We could not update the password. Check your connection and try again.",
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="auth-form-wrap">
      <h1>Choose a new password</h1>
      <p className="auth-introduction">
        Use at least 6 characters. This link remains active only for the current reset request.
      </p>
      <form className="auth-form" onSubmit={submit} noValidate>
        <div className="auth-field">
          <label htmlFor="reset-password">New password</label>
          <div className="auth-password-wrap">
            <input
              id="reset-password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(event) => {
                setPassword(event.target.value);
                setFieldError("");
                setFeedback(null);
              }}
              autoComplete="new-password"
              aria-invalid={Boolean(fieldError)}
              aria-describedby={fieldError ? "reset-password-error" : undefined}
              placeholder="At least 6 characters"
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
          {fieldError && (
            <p id="reset-password-error" className="auth-field-error">
              {fieldError}
            </p>
          )}
        </div>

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
          {loading ? "Please wait..." : "Update password"}
        </Button>
      </form>
    </div>
  );
}
