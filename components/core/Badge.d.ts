import * as React from "react";

/** Compact uppercase status marker — LIVE, scores, win/draw/loss, counts. */
export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Color intent. @default "red" */
  tone?: "red" | "dark" | "win" | "draw" | "loss" | "live" | "silver" | "outline";
  /** Show a leading dot (pulses when tone="live"). @default false */
  dot?: boolean;
  children?: React.ReactNode;
}

export function Badge(props: BadgeProps): JSX.Element;
