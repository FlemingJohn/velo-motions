import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { OrbitNodeProps } from "./OrbitNode.interface";
import styles from "./OrbitNode.module.css";

function renderGlyph(iconKey: string, className: string) {
  switch (iconKey) {
    case "code":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M8.5 7.5L4 12L8.5 16.5" />
          <path d="M15.5 7.5L20 12L15.5 16.5" />
          <path d="M13.5 5.5L10.5 18.5" />
        </svg>
      );
    case "chat":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M21 14a2 2 0 0 1-2 2H8l-5 4V6a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M13 2L4 14h7l-1 8 10-12h-7z" />
        </svg>
      );
    case "database":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <ellipse cx="12" cy="5.5" rx="7.5" ry="2.8" />
          <path d="M4.5 5.5v13c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8v-13" />
          <path d="M4.5 12c0 1.5 3.4 2.8 7.5 2.8s7.5-1.3 7.5-2.8" />
        </svg>
      );
    case "cloud":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M17.5 19H7a4.5 4.5 0 0 1-.8-8.9A5.5 5.5 0 0 1 17 8.5a4 4 0 0 1 .5 10.5z" />
        </svg>
      );
    case "git":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <circle cx="6.5" cy="6" r="2.2" />
          <circle cx="17.5" cy="7.5" r="2.2" />
          <circle cx="6.5" cy="18" r="2.2" />
          <path d="M6.5 8.2v7.6" />
          <path d="M17.5 9.7v1.8a4.5 4.5 0 0 1-4.5 4.5H8.7" />
        </svg>
      );
    case "mail":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
          <path d="M4 7l8 6 8-6" />
        </svg>
      );
    case "calendar":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
          <path d="M3.5 9.5h17" />
          <path d="M8 3v3.5" />
          <path d="M16 3v3.5" />
        </svg>
      );
    case "layers":
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M12 3.5L3.5 8l8.5 4.5L20.5 8 12 3.5z" />
          <path d="M3.5 12.2L12 16.7l8.5-4.5" />
          <path d="M3.5 16.4L12 20.9l8.5-4.5" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" className={className}>
          <path d="M5 18.5V12" />
          <path d="M12 18.5V6.5" />
          <path d="M19 18.5V9.5" />
        </svg>
      );
  }
}

export const OrbitNode: React.FC<OrbitNodeProps> = ({
  label,
  iconKey,
  useMonogram,
  offsetX,
  offsetY,
  scale,
  opacity,
  cardColor,
  textColor,
}) => {
  const nodeRef = useCssVariables<HTMLDivElement>({
    "--node-bg": cardColor,
    "--node-text": textColor,
    "--node-x": `${offsetX}px`,
    "--node-y": `${offsetY}px`,
    "--node-scale": String(scale),
    "--node-opacity": String(opacity),
  });

  const monogram = label.trim().slice(0, 2).toUpperCase();

  return (
    <div ref={nodeRef} className={styles.node} aria-label={label}>
      {useMonogram ? (
        <span className={styles.monogram}>{monogram}</span>
      ) : (
        renderGlyph(iconKey, styles.icon)
      )}
    </div>
  );
};
