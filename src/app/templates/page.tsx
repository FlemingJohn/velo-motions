import React from "react";
import { AnnouncementBar } from "@/components/announcementBar/AnnouncementBar";
import { Footer } from "@/components/footer/Footer";
import { Navbar } from "@/components/navbar/Navbar";
import { TemplatesBrowser } from "@/components/templatesBrowser/TemplatesBrowser";
import { landingContent } from "@/data/landingContent";
import { VIDEO_TEMPLATES } from "@/remotion/registry";
import styles from "./page.module.css";

export default function TemplatesPage() {
  return (
    <main className={styles.page}>
      <AnnouncementBar {...landingContent.announcement} />
      <Navbar {...landingContent.navbar} />

      <section className={styles.hero}>
        <div className={styles.copy}>
          <span className={styles.eyebrow}>Standalone Motion Library</span>
          <h1 className={styles.heading}>
            {VIDEO_TEMPLATES.length} ready-to-render scenes
          </h1>
          <p className={styles.subtitle}>
            Filter by story role, watch lightweight looping previews, and copy
            the exact Remotion CLI render command for any scene.
          </p>
        </div>

        <div className={styles.stats}>
          <div className={styles.statItem}>
            <div className={`${styles.statValue} ${styles.statAccent}`}>
              {VIDEO_TEMPLATES.length}
            </div>
            <div className={styles.statLabel}>Built</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>1080p</div>
            <div className={styles.statLabel}>30fps</div>
          </div>
          <div className={styles.statItem}>
            <div className={styles.statValue}>0 KB</div>
            <div className={styles.statLabel}>Player JS</div>
          </div>
        </div>
      </section>

      <TemplatesBrowser templates={VIDEO_TEMPLATES} />
      <Footer {...landingContent.footer} />
    </main>
  );
}
