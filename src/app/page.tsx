import React from "react";
import { AnnouncementBar } from "@/components/announcementBar/AnnouncementBar";
import { FeatureCards } from "@/components/featureCards/FeatureCards";
import { Footer } from "@/components/footer/Footer";
import { HeroSection } from "@/components/heroSection/HeroSection";
import { Navbar } from "@/components/navbar/Navbar";
import { SpeedSection } from "@/components/speedSection/SpeedSection";
import { SplitShowcase } from "@/components/splitShowcase/SplitShowcase";
import { ToolStrip } from "@/components/toolStrip/ToolStrip";
import { UseCaseGrid } from "@/components/useCaseGrid/UseCaseGrid";
import { landingContent } from "@/data/landingContent";
import styles from "./page.module.css";

export default function HomePage() {
  return (
    <main className={styles.page}>
      <AnnouncementBar {...landingContent.announcement} />
      <Navbar {...landingContent.navbar} />
      <HeroSection {...landingContent.hero} />
      <ToolStrip items={landingContent.tools} />
      <FeatureCards {...landingContent.features} />
      {landingContent.showcases.map((showcase) => (
        <SplitShowcase key={showcase.id} {...showcase} />
      ))}
      <SpeedSection {...landingContent.speed} />
      <UseCaseGrid {...landingContent.useCases} />
      <Footer {...landingContent.footer} />
    </main>
  );
}
