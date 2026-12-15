import { Suspense } from "react";
import NavbarClient from "./NavbarClient";
import { AuthButton } from "../ui/AuthButton";
import { hasEnvVars } from "../lib/utils";

export default function Navbar() {
  const authContent = !hasEnvVars ? (
    <p>warning</p>
  ) : (
    <Suspense fallback={<span>Loading account…</span>}>
      <AuthButton />
    </Suspense>
  );

  return <NavbarClient authContent={authContent} />;
}
