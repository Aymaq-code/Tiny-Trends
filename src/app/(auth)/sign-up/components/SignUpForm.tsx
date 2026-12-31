"use client";

import { createClient } from "@/src/lib/supabase/client";
import Button from "@/src/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import styles from "../styles/page.module.css";

export default function SignUpForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [repeatPassword, setRepeatPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleSignUp = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (password !== repeatPassword) {
      setError("Passwords do not match.");
      return;
    }
    setIsLoading(true);
    try {
      const supabase = createClient();
      const { data, error } = await supabase.auth.signUp({
        email,
        password,
        options: { emailRedirectTo: `${window.location.origin}/login` },
      });
      if (error) throw error;
      if (data.session) {
        router.push("/shop");
        router.refresh();
      }
      else setSuccess("Your account is ready. Check your email for a confirmation link, then sign in.");
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <section className={styles.card} aria-labelledby="signup-title">
      <Link href="/" className={styles.brand} aria-label="TinyTrends home">
        <span className={styles.brandMark}>t</span>
        <span>tiny<span className={styles.brandAccent}>trends</span></span>
      </Link>
      <div className={styles.intro}>
        <span className={styles.eyebrow}>JOIN THE LITTLE THINGS</span>
        <h1 id="signup-title">Create your account</h1>
        <p>Save your favorites and find something lovely for every little moment.</p>
      </div>
      {success ? (
        <div className={styles.success} role="status">
          <span className={styles.successIcon} aria-hidden="true">✓</span>
          <p>{success}</p>
          <Link className={styles.submit} href="/login">Continue to sign in <span aria-hidden="true">→</span></Link>
        </div>
      ) : (
        <form onSubmit={handleSignUp} className={styles.form}>
          <div className={styles.field}>
            <label htmlFor="email">Email address</label>
            <input className={styles.input} id="email" name="email" type="email" autoComplete="email" placeholder="you@example.com" required value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="password">Password</label>
            <input className={styles.input} id="password" name="password" type="password" autoComplete="new-password" minLength={6} placeholder="At least 6 characters" required value={password} onChange={(e) => setPassword(e.target.value)} />
          </div>
          <div className={styles.field}>
            <label htmlFor="repeat-password">Confirm password</label>
            <input className={styles.input} id="repeat-password" name="repeat-password" type="password" autoComplete="new-password" minLength={6} placeholder="Enter your password again" required value={repeatPassword} onChange={(e) => setRepeatPassword(e.target.value)} />
          </div>
          {error && <p className={styles.error} role="alert">{error}</p>}
          <Button type="submit" className={styles.submit} disabled={isLoading}>
            {isLoading ? <><span className={styles.spinner} aria-hidden="true" /> Creating your account…</> : <>Create account <span aria-hidden="true">→</span></>}
          </Button>
        </form>
      )}
      <p className={styles.help}>Already have an account? <Link href="/login">Sign in</Link></p>
      <div className={styles.bottomNote}><span aria-hidden="true">✦</span> A little style for their big days.</div>
    </section>
  );
}
