import SectionHead from "@/src/components/SectionHead";
import Image from "next/image";
import styles from "../styles/page.module.css";
import ScrollRevealContents from "@/src/app/components/ScrollRevealContents";

export default function Story() {
  return (
    <div id="story" className={styles.about_story}>
      <ScrollRevealContents className={styles.about_story__media}>
        <Image
          src="/images/banners/about-story.jpg"
          alt="Folding soft organic baby clothes"
          width={1024}
          height={1280}
          loading="lazy"
          data-reveal
          className={styles.about_story__image}
        />
      </ScrollRevealContents>

      <div className="about_story__copy">
        <SectionHead
          eyebrow="Our story"
          title1="From a tiny studio to"
          title2="thousands of closets"
          text={
            <>
              It began at a kitchen table, with a new parent searching for
              clothes that were cute, comfortable and kind to the planet — and
              finding very few.
              <br />
              Today, TinyTrends brings together the best little brands and our
              own in-house designs, each one tested by real kids on real
              adventures: muddy parks, birthday parties and everything in
              between.
            </>
          }
        />
      </div>
    </div>
  );
}
