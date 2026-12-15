"use client";

import { useState } from "react";
import { createClient } from "../lib/supabase/client";
import Button from "./Button";

export function LogoutButton() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const logout = async () => {
    setIsLoading(true);
    setError(null);

    const supabase = createClient();
    const { error: signOutError } = await supabase.auth.signOut();

    if (signOutError) {
      setError(signOutError.message);
      setIsLoading(false);
      return;
    }

    try {
      window.localStorage.removeItem("tinytrends-cart");
    } catch {
      // error
    }

    window.location.replace("/");
  };

  return (
    <>
      <Button type="button" onClick={logout} disabled={isLoading}>
        {isLoading ? "Logging out..." : "Logout"}
      </Button>
      {error && <p role="alert">{error}</p>}
    </>
  );
}
