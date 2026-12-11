import * as React from "react";

/** JIPPO text input — uppercase overline label, crisp edges, red focus glow. */
export interface InputProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "style"> {
  /** Uppercase overline label above the field. */
  label?: string;
  /** Helper or error text below the field. */
  hint?: string;
  /** Render in error state (red border + red hint). @default false */
  invalid?: boolean;
  style?: React.CSSProperties;
}

export function Input(props: InputProps): JSX.Element;
