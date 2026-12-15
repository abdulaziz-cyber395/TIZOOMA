import Link from "next/link";
import { Compass } from "lucide-react";
import { ResetPasswordForm } from "@/components/reset-password-form";
import { ThemeToggle } from "@/components/theme-toggle";

export default function ResetPasswordPage() {
  return (
    <main className="sign-in-page">
      <header className="sign-in-topbar">
        <Link className="brand" href="/" aria-label="TIZOOMA home">
          <span className="brand-mark" aria-hidden="true">
            <Compass size={18} />
          </span>
          <span>TIZOOMA</span>
        </Link>
        <ThemeToggle />
      </header>
      <section className="sign-in-panel">
        <p className="eyebrow page-eyebrow">Account recovery</p>
        <ResetPasswordForm />
      </section>
    </main>
  );
}
