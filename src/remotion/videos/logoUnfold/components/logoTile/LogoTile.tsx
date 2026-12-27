import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { LogoTileProps } from "./LogoTile.interface";
import styles from "./LogoTile.module.css";

export const LogoTile: React.FC<LogoTileProps> = ({
  brand,
  scale,
  opacity,
}) => {
  const tileRef = useCssVariables<HTMLDivElement>({
    "--tile-scale": String(scale),
    "--tile-opacity": String(opacity),
  });

  return (
    <div ref={tileRef} className={styles.tile}>
      <BrandLogo brand={brand} size="large" />
    </div>
  );
};
