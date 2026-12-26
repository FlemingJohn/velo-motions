import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { NotificationPopProps } from "./NotificationPop.interface";
import styles from "./NotificationPop.module.css";
import { AppBadgeIcon } from "./components/appBadgeIcon/AppBadgeIcon";
import { NotificationBanner } from "./components/notificationBanner/NotificationBanner";
import { useNotificationPop } from "./useNotificationPop";

export const NotificationPop: React.FC<NotificationPopProps> = ({
  brand,
  badgeCount,
  title,
  body,
  timeLabel,
}) => {
  const motion = useNotificationPop();

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.stage}>
          {motion.showIconStage ? (
            <AppBadgeIcon
              brand={brand}
              badgeCount={badgeCount}
              opacity={motion.iconEntryOpacity}
              blur={motion.iconEntryBlur}
              scale={motion.iconEntryScale}
              offsetX={motion.iconNudgeOffsetX}
              badgeScale={motion.badgeScale}
              badgeOpacity={motion.badgeOpacity}
            />
          ) : (
            <NotificationBanner
              brand={brand}
              title={title}
              body={body}
              timeLabel={timeLabel}
              width={motion.bannerWidth}
              height={motion.bannerHeight}
              radius={motion.bannerRadius}
              paddingLeft={motion.bannerPaddingLeft}
              centerOffsetX={motion.bannerCenterOffsetX}
              innerTileBgOpacity={motion.innerTileBgOpacity}
              headerOpacity={motion.headerOpacity}
              headerOffsetY={motion.headerOffsetY}
              lineStates={motion.lineStates}
              exitOffsetX={motion.exitOffsetX}
              exitBlur={motion.exitBlur}
              exitOpacity={motion.exitOpacity}
            />
          )}
        </div>
      </AbsoluteFill>
    </div>
  );
};
