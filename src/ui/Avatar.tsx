"use client";

import { useState } from "react";
import Image from "next/image";
import styles from "@/src/ui/styles/avatar.module.css";

type AvatarProps = {
  userImage?: string;
  label?: string;
};

export default function Avatar({ userImage, label = "User" }: AvatarProps) {
  const [failedImage, setFailedImage] = useState<string | null>(null);

  const imageUrl = userImage?.trim();

  const imageSrc =
    imageUrl && imageUrl !== failedImage ? imageUrl : "/images/avatar.jpg";

  return (
    <div className={styles.avatar}>
      <Image
        src={imageSrc}
        alt={`${label} profile`}
        width={100}
        height={100}
        className={styles.avatar_image}
        onError={() => {
          if (imageUrl) {
            setFailedImage(imageUrl);
          }
        }}
      />
    </div>
  );
}
