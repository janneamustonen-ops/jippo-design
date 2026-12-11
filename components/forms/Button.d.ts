import * as React from "react";

/**
 * JIPPO primary action button — sharp, uppercase, athletic.
 *
 * @startingPoint section="Components" subtitle="Core action button" viewport="700x200"
 */
export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /** Visual style. @default "primary" */
  variant?: "primary" | "dark" | "outline" | "ghost";
  /** Control size. @default "md" */
  size?: "sm" | "md" | "lg";
  /** Uppercase display-font label (the JIPPO default). @default true */
  uppercase?: boolean;
  /** Stretch to fill container width. @default false */
  block?: boolean;
  disabled?: boolean;
  children?: React.ReactNode;
}

export function Button(props: ButtonProps): JSX.Element;
