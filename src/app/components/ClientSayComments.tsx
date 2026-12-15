import { comments } from "@/public/contents/contents";
import Image from "next/image";
import styles from "./styles/client-says.module.css";
import { Quote } from "lucide-react";
import type { RefObject } from "react";

type ClientSayCommentsProps = {
  viewportRef: RefObject<HTMLDivElement | null>;
  trackRef: RefObject<HTMLUListElement | null>;
};

export default function ClientSayComments({
  viewportRef,
  trackRef,
}: ClientSayCommentsProps) {
  return (
    <div ref={viewportRef} className={styles.clientSay_viewport}>
      <ul ref={trackRef} className={styles.clientSay_track}>
        {comments.map((comment) => (
          <li key={comment.id}>
            <div className={styles.clientSay_card_head}>
              <div className={styles.clientSay_profile_image}>
                <Image
                  fill
                  unoptimized
                  src={comment.photo || "/images/default-avatar.png"}
                  alt={`${comment.name}'s profile`}
                  sizes="52px"
                />
              </div>

              <p className={styles.client_name}>{comment.name}</p>

              <div className={styles.clientSay_rating}>
                {"★".repeat(comment.rate ?? 0)}
              </div>
            </div>

            <div className={styles.clientSay_quote}>
              <Quote />
            </div>

            <p className={styles.client_comemnt}>{comment.comment}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
