import Link from "next/link";
import { LogoutButton } from "./LogoutButton";
import Button from "./Button";
import { createClient } from "../lib/supabase/server";
import { connection } from "next/server";
import Avatar from "./Avatar";
import styles from "../ui/styles/auth-button.module.css";

export async function AuthButton() {
  await connection();

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const avatarUrl =
    user?.user_metadata?.avatar_url ?? user?.user_metadata?.picture;
  const userImage = typeof avatarUrl === "string" ? avatarUrl : undefined;

  return user ? (
    <div className={styles.auth_btn_container}>
      <Avatar userImage={userImage} label={user.email ?? "User"} />
      <LogoutButton />
    </div>
  ) : (
    <div className="flex gap-2">
      <Button>
        <Link href="/login">Sign in</Link>
      </Button>
    </div>
  );
}
