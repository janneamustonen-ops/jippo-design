import * as React from "react";

/** A big display number with an uppercase label — season stats, attendance, goals. */
export interface StatBlockProps extends React.HTMLAttributes<HTMLDivElement> {
  /** The headline figure (string or number), e.g. 14 or "1.4.2025". */
  value: React.ReactNode;
  /** Uppercase label under the number. */
  label: string;
  /** Optional secondary line. */
  sub?: string;
  /** Render the number in JIPPO red. @default false */
  accent?: boolean;
  /** Dark surface text colors. @default false */
  dark?: boolean;
  /** Text alignment. @default "left" */
  align?: "left" | "center";
}

export function StatBlock(props: StatBlockProps): JSX.Element;
