import styles from "@/src/ui/styles/avatar.module.css";

type AvatarProps = {
  userImage?: string;
  label?: string;
};

export default function Avatar({ userImage, label = "User" }: AvatarProps) {
  return (
    <div className={styles.avatar}>
      {userImage ? (
        // Auth provider image hosts vary, so use the original remote URL.
        // eslint-disable-next-line @next/next/no-img-element
        <img src={userImage} alt={`${label} profile`} className={styles.avatar_image} />
      ) : (
        <span className={styles.avatar_fallback} aria-label={`${label} profile`}>
          {label.charAt(0).toUpperCase()}
        </span>
      )}
    </div>
  );
}
