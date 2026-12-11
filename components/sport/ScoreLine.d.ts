import * as React from "react";

/**
 * A matchday score / fixture row — two teams, score or kickoff, status.
 *
 * @startingPoint section="Sport" subtitle="Matchday score / fixture row" viewport="700x140"
 */
export interface ScoreLineProps extends React.HTMLAttributes<HTMLDivElement> {
  /** Home team name. @default "JIPPO" */
  home?: string;
  /** Away team name. @default "Vieras" */
  away?: string;
  /** Home goals (omit for an upcoming fixture). */
  homeScore?: number;
  /** Away goals (omit for an upcoming fixture). */
  awayScore?: number;
  /** Status label, e.g. "PÄÄTTYNYT". */
  status?: string;
  /** Live match — red pulsing dot + red status. @default false */
  live?: boolean;
  /** Kickoff text shown when there is no score, e.g. "KE 19.6. 18:30". */
  kickoff?: string;
  /** Dark scoreboard surface. @default true */
  dark?: boolean;
}

export function ScoreLine(props: ScoreLineProps): JSX.Element;
