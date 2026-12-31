import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { HubTileProps } from "./HubTile.interface";
import styles from "./HubTile.module.css";

export const HubTile: React.FC<HubTileProps> = ({
  brand,
  scale,
  glowOpacity,
}) => {
  const hubRef = useCssVariables<HTMLDivElement>({
    "--hub-scale": String(scale),
    "--hub-card-color": brand.cardColor,
    "--hub-glow-color": brand.primaryColor,
    "--hub-glow-opacity": String(glowOpacity),
  });

  return (
    <div ref={hubRef} className={styles.anchor}>
      <div className={styles.glow} />
      <div className={styles.tile}>
        <BrandLogo brand={brand} size="large" />
      </div>
    </div>
  );
};
