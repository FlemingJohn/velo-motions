import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { StatusLoaderPillProps } from "./StatusLoaderPill.interface";
import styles from "./StatusLoaderPill.module.css";

export const StatusLoaderPill: React.FC<StatusLoaderPillProps> = ({
  brand,
  label,
  opacity,
  scale,
  labelOpacity,
  labelBlur,
  iconOpacity,
  iconScale,
  ringCircumference,
  ringDashOffset,
  ringRotation,
  checkLength,
  checkDashOffset,
}) => {
  const pillRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--text-color": brand.textColor,
    "--primary-color": brand.primaryColor,
    "--status-opacity": String(opacity),
    "--status-scale": String(scale),
    "--label-opacity": String(labelOpacity),
    "--label-blur": `${labelBlur}px`,
    "--icon-opacity": String(iconOpacity),
    "--icon-scale": String(iconScale),
    "--ring-circumference": String(ringCircumference),
    "--ring-dashoffset": String(ringDashOffset),
    "--ring-rotation": `${ringRotation}deg`,
    "--check-length": String(checkLength),
    "--check-dashoffset": String(checkDashOffset),
  });

  return (
    <div ref={pillRef} className={styles.pill}>
      <div className={styles.iconWrap}>
        <svg className={styles.iconSvg} viewBox="0 0 48 48">
          <circle className={styles.ring} cx="24" cy="24" r="19" />
          <path className={styles.check} d="M 15 24.5 L 21.5 31 L 33.5 18" />
        </svg>
      </div>
      <span className={styles.label}>{label}</span>
    </div>
  );
};
