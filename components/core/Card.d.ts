import * as React from "react";

/** Flat surface block — sharp edge, optional red accent rule or slash pattern. */
export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Dark surface variant. @default false */
  dark?: boolean;
  /** Red accent rule across the top edge. @default false */
  accent?: boolean;
  /** Slash-pattern wedge on the right. `true` for default art, or a URL string. @default false */
  pattern?: boolean | string;
  /** Inner padding. @default "24px" */
  padding?: string;
  /** Lift + shadow on hover. @default false */
  interactive?: boolean;
  children?: React.ReactNode;
}

export function Card(props: CardProps): JSX.Element;
