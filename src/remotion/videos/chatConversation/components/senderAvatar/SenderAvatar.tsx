import React from "react";
import { BrandLogo } from "@/shared/components/brandLogo/BrandLogo";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { SenderAvatarProps } from "./SenderAvatar.interface";
import styles from "./SenderAvatar.module.css";

export const SenderAvatar: React.FC<SenderAvatarProps> = ({
  brand,
  isBrand,
}) => {
  const avatarRef = useCssVariables<HTMLDivElement>({
    "--ring-color": brand.cardColor,
    "--brand-ring": `${brand.primaryColor}38`,
  });

  if (isBrand) {
    return (
      <div
        ref={avatarRef}
        className={`${styles.avatar} ${styles.brandAvatar}`}
      >
        <div className={styles.logoScale}>
          <BrandLogo brand={brand} size="medium" />
        </div>
      </div>
    );
  }

  return (
    <div ref={avatarRef} className={`${styles.avatar} ${styles.userAvatar}`}>
      <svg
        className={styles.silhouette}
        viewBox="0 0 64 64"
        aria-hidden="true"
      >
        <circle cx="32" cy="22" r="11" />
        <path d="M12 54 C12 41, 21 35, 32 35 C43 35, 52 41, 52 54 Z" />
      </svg>
    </div>
  );
};
