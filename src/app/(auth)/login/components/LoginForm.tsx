"use client";

import { createClient } from "@/src/lib/supabase/client";
import Button from "@/src/ui/Button";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { Suspense } from "react";
import styles from "../styles/page.module.css";
import GoogleLogin from "./GoogleLogin";

export function LoginForm() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const router = useRouter();

  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const supabase = createClient();
    setIsLoading(true);
    setError(null);

    try {
      const { error } = await supabase.auth.signInWithPassword({
        email,
        password,
      });
      if (error) throw error;
      // Update this route to redirect to an authenticated route. The user already has an active session.
      const requestedNext = new URLSearchParams(window.location.search).get("next");
      const next =
        requestedNext && requestedNext.startsWith("/") && !requestedNext.startsWith("//")
          ? requestedNext
          : "/shop";
      router.push(next);
      router.refresh();
    } catch (error: unknown) {
      setError(error instanceof Error ? error.message : "An error occurred");
    } finally {
      setIsLoading(false);
    }
  };
  return (
    <section className={styles.card} aria-labelledby="login-title">
      <Link href="/" className={styles.brand} aria-label="TinyTrends home">
        <span className={styles.brandMark}>t</span>
        <span>
          tiny<span className={styles.brandAccent}>trends</span>
        </span>
      </Link>

      <div className={styles.intro}>
        <span className={styles.eyebrow}>WELCOME BACK</span>
        <h1 id="login-title">Sign in to your account</h1>
        <p>Enter your details below to continue shopping with TinyTrends.</p>
      </div>

      <Suspense fallback={<p>Loading Google sign-in…</p>}>
        <GoogleLogin />
      </Suspense>

      <form onSubmit={handleLogin} className={styles.form}>
        <div className={styles.field}>
          <label htmlFor="email">Email address</label>
          <input
            className={styles.input}
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className={styles.field}>
          <label htmlFor="password">Password</label>
          <input
            className={styles.input}
            id="password"
            name="password"
            type="password"
            autoComplete="current-password"
            placeholder="Enter your password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        {error && (
          <p className={styles.error} role="alert">
            {error}
          </p>
        )}

        <Button type="submit" className={styles.submit} disabled={isLoading}>
          {isLoading ? (
            <>
              <span className={styles.spinner} aria-hidden="true" /> Signing you
              in…
            </>
          ) : (
            <>
              Sign in <span aria-hidden="true">→</span>
            </>
          )}
        </Button>
      </form>

      <p className={styles.help}>
        New to TinyTrends? <Link href="/sign-up">Create an account</Link>
      </p>
      <p className={styles.help}>
        Having trouble signing in? <Link href="/contact_us">Contact us</Link>
      </p>
      <div className={styles.bottomNote}>
        <span aria-hidden="true">✦</span> A little style for their big days.
      </div>
    </section>
  );
}
