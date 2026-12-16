"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { createSupabaseBrowserClient } from "@/lib/supabase/client";

export function SignOutButton() {
  const router = useRouter();
  const [error, setError] = useState("");
  async function signOut() {
    setError("");
    const { error: signOutError } = await createSupabaseBrowserClient().auth.signOut({ scope: "local" });
    if (signOutError) { setError("Sign out failed. Please try again."); return; }
    router.replace("/sign-in");
    router.refresh();
  }
  return <div><button type="button" className="settings-sign-out" onClick={() => void signOut()}>Sign out</button>{error && <p className="routine-feedback is-error" role="alert">{error}</p>}</div>;
}
