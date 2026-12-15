"use client";

import styles from "./styles/loading.module.css";

export default function Loading() {
  return (
    <main className={styles.main}>
      {/* Loading Content */}
      <div className={styles.content}>
        {/* Animated Loader */}
        <div className={styles.loaderWrapper}>
          <div className={styles.loaderTrack} />
          <div className={styles.loaderSpinner} />
        </div>

        {/* Loading Text */}
        <h2 className={styles.heading}>
          Loading<span className={styles.dots}>...</span>
        </h2>
      </div>
    </main>
  );
}
