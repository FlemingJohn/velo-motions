import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { NotificationBannerProps } from "./NotificationBanner.interface";
import styles from "./NotificationBanner.module.css";

const MAX_LINES = 4;
const WRAP_CHAR_LIMIT = 40;

function splitBodyLines(text: string): string[] {
  const explicitLines = text
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean);

  if (explicitLines.length > 1) {
    if (explicitLines.length <= MAX_LINES) {
      return explicitLines;
    }
    return [
      ...explicitLines.slice(0, MAX_LINES - 1),
      explicitLines.slice(MAX_LINES - 1).join(" "),
    ];
  }

  const words = text.trim().split(/\s+/).filter(Boolean);
  const lines: string[] = [];
  let current = "";

  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length <= WRAP_CHAR_LIMIT || !current) {
      current = candidate;
    } else if (lines.length < MAX_LINES - 1) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }

  if (current) {
    lines.push(current);
  }

  return lines;
}

const lineClassNames = [styles.line0, styles.line1, styles.line2, styles.line3];

export const NotificationBanner: React.FC<NotificationBannerProps> = ({
  brand,
  title,
  body,
  timeLabel,
  width,
  height,
  radius,
  paddingLeft,
  centerOffsetX,
  innerTileBgOpacity,
  headerOpacity,
  headerOffsetY,
  lineStates,
  exitOffsetX,
  exitBlur,
  exitOpacity,
}) => {
  const bannerRef = useCssVariables<HTMLDivElement>({
    "--card-color": brand.cardColor,
    "--primary-color": brand.primaryColor,
    "--text-color": brand.textColor,
    "--secondary-text-color": brand.secondaryTextColor,
    "--banner-width": `${width}px`,
    "--banner-height": `${height}px`,
    "--banner-radius": `${radius}px`,
    "--banner-padding-left": `${paddingLeft}px`,
    "--banner-center-x": `${centerOffsetX}px`,
    "--inner-bg-opacity": String(innerTileBgOpacity),
    "--header-opacity": String(headerOpacity),
    "--header-offset-y": `${headerOffsetY}px`,
    "--line-0-opacity": String(lineStates[0].opacity),
    "--line-0-offset-y": `${lineStates[0].offsetY}px`,
    "--line-1-opacity": String(lineStates[1].opacity),
    "--line-1-offset-y": `${lineStates[1].offsetY}px`,
    "--line-2-opacity": String(lineStates[2].opacity),
    "--line-2-offset-y": `${lineStates[2].offsetY}px`,
    "--line-3-opacity": String(lineStates[3].opacity),
    "--line-3-offset-y": `${lineStates[3].offsetY}px`,
    "--exit-offset-x": `${exitOffsetX}px`,
    "--exit-blur": `${exitBlur}px`,
    "--exit-opacity": String(exitOpacity),
  });

  const lines = splitBodyLines(body);

  return (
    <div ref={bannerRef} className={styles.banner}>
      <div className={styles.iconFrame}>
        <div className={styles.iconBackdrop} />
        <div className={styles.iconContent}>
          <BrandLogo brand={brand} size="large" />
        </div>
      </div>

      <div className={styles.copyColumn}>
        <div className={styles.headerRow}>
          <h2 className={styles.title}>{title}</h2>
          <span className={styles.timeLabel}>{timeLabel}</span>
        </div>

        <div className={styles.bodyLines}>
          {lines.map((line, index) => (
            <span
              key={`${index}-${line}`}
              className={`${styles.bodyLine} ${lineClassNames[index]}`}
            >
              {line}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
