import * as React from "react";

/**
 * The JIPPO crest / logo lockup — the primary brand mark.
 *
 * @startingPoint section="Brand" subtitle="Shield crest & logo lockups" viewport="700x200"
 */
export interface CrestProps extends React.HTMLAttributes<HTMLSpanElement> {
  /** Which mark to render. @default "shield" */
  mark?: "shield" | "shield-black" | "logo-vaaka" | "logo-vaaka-white" | "logo-pysty" | "logo-pysty-white";
  /** Rendered height in px (number) or any CSS length. @default 48 */
  size?: number | string;
  /** Accessible label. @default "JIPPO" */
  title?: string;
}

export function Crest(props: CrestProps): JSX.Element;
