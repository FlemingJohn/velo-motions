import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { OrbitRingProps } from "./OrbitRing.interface";
import styles from "./OrbitRing.module.css";

export const OrbitRing: React.FC<OrbitRingProps> = ({
  diameterPx,
  borderOpacity,
  scale,
}) => {
  const ringRef = useCssVariables<HTMLDivElement>({
    "--ring-size": `${diameterPx}px`,
    "--ring-opacity": String(borderOpacity),
    "--ring-scale": String(scale),
  });

  return <div ref={ringRef} className={styles.ring} />;
};
