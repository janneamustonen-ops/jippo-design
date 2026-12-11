import * as React from "react";

/** The signature hairline rule with a label / crest parked at one end. */
export interface SectionRuleProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Uppercase display label at one end. */
  label?: string;
  /** Which side the label sits on. @default "left" */
  align?: "left" | "right";
  /** Rule + label color. @default "red" */
  color?: "red" | "white" | "black";
  /** Show the JIPPO crest at the opposite end. @default false */
  crest?: boolean;
}

export function SectionRule(props: SectionRuleProps): JSX.Element;
