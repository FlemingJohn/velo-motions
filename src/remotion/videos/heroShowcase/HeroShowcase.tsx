import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { BrandHeader } from "./components/brandHeader/BrandHeader";
import { HeadlineSwitch } from "./components/headlineSwitch/HeadlineSwitch";
import { ProductWindow } from "./components/productWindow/ProductWindow";
import type { HeroShowcaseProps } from "./HeroShowcase.interface";
import styles from "./HeroShowcase.module.css";
import { useHeroShowcase } from "./useHeroShowcase";

export const HeroShowcase: React.FC<HeroShowcaseProps> = ({
  brand,
  firstHeadline,
  secondHeadline,
  screenshotUrl,
}) => {
  const motion = useHeroShowcase();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--text-color": brand.textColor,
  });

  const cameraRef = useCssVariables<HTMLDivElement>({
    "--camera-scale": String(motion.cameraScale),
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div ref={cameraRef}>
          <AbsoluteFill className={styles.camera}>
            <BrandHeader
              brand={brand}
              opacity={motion.logoFade}
              offsetY={motion.brandOffsetY}
              scale={motion.brandScale}
            />

            <HeadlineSwitch
              firstHeadline={firstHeadline}
              secondHeadline={secondHeadline}
              firstOpacity={motion.firstOpacity}
              firstOffsetY={motion.firstOffsetY}
              secondOpacity={motion.secondOpacity}
              secondOffsetY={motion.secondOffsetY}
              textColor={brand.textColor}
              secondaryTextColor={brand.secondaryTextColor}
            />

            <ProductWindow
              brand={brand}
              screenshotUrl={screenshotUrl}
              offsetY={motion.windowOffsetY}
              frame={motion.frame}
              fps={motion.fps}
            />
          </AbsoluteFill>
        </div>
      </AbsoluteFill>
    </div>
  );
};
