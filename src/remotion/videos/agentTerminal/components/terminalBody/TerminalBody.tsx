import React from "react";
import { useCssVariables } from "@/shared/hooks/useCssVariables";
import type { TerminalBodyProps } from "./TerminalBody.interface";
import styles from "./TerminalBody.module.css";

export const TerminalBody: React.FC<TerminalBodyProps> = ({
  promptSymbol,
  command,
  cursorOpacity,
  outputLines,
  scrollOffsetY,
  textColor,
}) => {
  const panelRef = useCssVariables<HTMLDivElement>({
    "--terminal-text": textColor,
    "--terminal-scroll-y": `${scrollOffsetY}px`,
    "--cursor-opacity": String(cursorOpacity),
  });

  return (
    <div ref={panelRef} className={styles.panel}>
      <div className={styles.content}>
        <div className={styles.commandLine}>
          <span className={styles.prompt}>{promptSymbol}</span>
          <span className={styles.commandText}>
            {command}
            <span className={styles.cursor} />
          </span>
        </div>
        {outputLines.map((line, index) =>
          line.length === 0 ? (
            <div key={index} className={styles.blankLine} />
          ) : (
            <div key={index} className={styles.outputLine}>
              {line}
            </div>
          )
        )}
      </div>
    </div>
  );
};
