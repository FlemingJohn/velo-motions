import React from "react";
import { AbsoluteFill } from "remotion";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { AgentTerminalProps } from "./AgentTerminal.interface";
import styles from "./AgentTerminal.module.css";
import { StatusHeader } from "./components/statusHeader/StatusHeader";
import { TerminalBody } from "./components/terminalBody/TerminalBody";
import { WindowChrome } from "./components/windowChrome/WindowChrome";
import { useAgentTerminal } from "./useAgentTerminal";

export const AgentTerminal: React.FC<AgentTerminalProps> = ({
  brand,
  windowTitle,
  statusLabel,
  command,
  outputLines,
}) => {
  const motion = useAgentTerminal(command, outputLines);

  const screenRef = useCssVariables<HTMLDivElement>({
    "--bg-color": brand.backgroundColor,
    "--card-color": brand.cardColor,
    "--window-scale": String(motion.windowScale),
    "--window-opacity": String(motion.windowOpacity),
    "--window-blur": `${motion.windowBlur}px`,
  });

  return (
    <div ref={screenRef}>
      <AbsoluteFill className={styles.screen}>
        <div className={styles.window}>
          <WindowChrome windowTitle={windowTitle} />
          <StatusHeader
            productName={brand.productName}
            statusPrefix={windowTitle}
            statusLabel={statusLabel}
            textColor={brand.textColor}
            secondaryTextColor={brand.secondaryTextColor}
            accentColor={brand.accentColor}
          />
          <TerminalBody
            promptSymbol={motion.promptSymbol}
            command={motion.visibleCommand}
            cursorOpacity={motion.cursorOpacity}
            outputLines={motion.visibleLines}
            scrollOffsetY={motion.scrollOffsetY}
            textColor={brand.textColor}
          />
        </div>
      </AbsoluteFill>
    </div>
  );
};
