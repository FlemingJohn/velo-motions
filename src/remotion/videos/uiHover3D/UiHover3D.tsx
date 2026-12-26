import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import { DashboardBoard } from "./components/dashboardBoard/DashboardBoard";
import { SideNav } from "./components/sideNav/SideNav";
import type { UiHover3DProps } from "./UiHover3D.interface";
import styles from "./UiHover3D.module.css";
import { useUiHover3D } from "./useUiHover3D";

export const UiHover3D: React.FC<UiHover3DProps> = ({
  brand,
  windowLabel,
}) => {
  const motion = useUiHover3D();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--card-color": brand.cardColor,
    "--label-color": brand.secondaryTextColor,
    "--pan-x": `${motion.panX}px`,
    "--pan-y": `${motion.panY}px`,
    "--zoom": String(motion.zoom),
    "--tilt-x": `${motion.tiltX}deg`,
    "--tilt-y": `${motion.tiltY}deg`,
    "--tilt-z": `${motion.tiltZ}deg`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          <div className={styles.topBar}>
            <div className={styles.barGroup}>
              <div className={styles.dot} />
              <div className={styles.dot} />
              <div className={styles.dot} />
            </div>
            <span className={styles.label}>
              {windowLabel || brand.productName}
            </span>
            <div className={styles.barGroup}>
              <div className={styles.dot} />
            </div>
          </div>

          <div className={styles.body}>
            <SideNav brand={brand} />
            <DashboardBoard
              brand={brand}
              frame={motion.frame}
              getCardLift={motion.getCardLift}
            />
          </div>
        </div>
      </AbsoluteFill>
    </div>
  );
};
