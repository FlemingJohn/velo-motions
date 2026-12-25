import React from "react";
import { Img } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { DashboardGrid } from "../dashboardGrid/DashboardGrid";
import type { ProductWindowProps } from "./ProductWindow.interface";
import styles from "./ProductWindow.module.css";

export const ProductWindow: React.FC<ProductWindowProps> = ({
  brand,
  screenshotUrl,
  offsetY,
  frame,
  fps,
}) => {
  const windowRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--window-offset-y": `${offsetY}px`,
  });

  return (
    <div ref={windowRef} className={styles.window}>
      <div className={styles.topBar}>
        <div className={styles.dots}>
          <div className={styles.dot} />
          <div className={styles.dot} />
          <div className={styles.dot} />
        </div>
        <div className={styles.addressBar} />
        <div className={styles.spacer} />
      </div>

      {screenshotUrl ? (
        <Img src={screenshotUrl} className={styles.screenshot} />
      ) : (
        <DashboardGrid brand={brand} frame={frame} fps={fps} />
      )}
    </div>
  );
};
