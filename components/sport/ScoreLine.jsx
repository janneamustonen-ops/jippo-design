import React from "react";

/**
 * JIPPO ScoreLine — a matchday score / fixture row. Shows two teams, the
 * score (or kickoff time for upcoming), and an optional status badge.
 * Built for dark surfaces (scoreboard) by default.
 */
export function ScoreLine({
  home = "JIPPO",
  away = "Vieras",
  homeScore,
  awayScore,
  status,           // e.g. "LIVE", "PÄÄTTYNYT"
  live = false,
  kickoff,          // shown when no score yet, e.g. "KE 19.6. 18:30"
  dark = true,
  style,
  ...rest
}) {
  const hasScore = homeScore != null && awayScore != null;
  const fg = dark ? "#fff" : "var(--jippo-black)";
  const muted = dark ? "var(--text-on-dark-muted)" : "var(--text-muted)";

  const Team = ({ name, align }) => (
    <span
      style={{
        fontFamily: "var(--font-display)",
        fontWeight: 800,
        textTransform: "uppercase",
        fontSize: "20px",
        letterSpacing: "-0.005em",
        color: fg,
        flex: 1,
        textAlign: align,
      }}
    >
      {name}
    </span>
  );

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "16px",
        background: dark ? "var(--jippo-black)" : "var(--jippo-white)",
        border: dark ? "1px solid var(--border-on-dark)" : "1px solid var(--border-subtle)",
        borderLeft: "var(--border-width-thick) solid var(--jippo-red)",
        borderRadius: "var(--radius-md)",
        padding: "16px 20px",
        ...style,
      }}
      {...rest}
    >
      <Team name={home} align="right" />
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "4px", minWidth: "92px" }}>
        {hasScore ? (
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: "30px", color: fg, letterSpacing: "0.02em", lineHeight: 1 }}>
            {homeScore} <span style={{ color: "var(--jippo-red)" }}>–</span> {awayScore}
          </span>
        ) : (
          <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: "15px", color: fg, lineHeight: 1.2, textAlign: "center" }}>
            {kickoff || "vs"}
          </span>
        )}
        {(status || live) && (
          <span
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "5px",
              fontFamily: "var(--font-body)",
              fontWeight: 700,
              fontSize: "10px",
              letterSpacing: "0.12em",
              textTransform: "uppercase",
              color: live ? "var(--jippo-red)" : muted,
            }}
          >
            {live && (
              <span style={{ width: "6px", height: "6px", borderRadius: "50%", background: "var(--jippo-red)", animation: "jippoScorePulse 1.2s var(--ease-in-out) infinite" }} />
            )}
            {status || "LIVE"}
          </span>
        )}
      </div>
      <Team name={away} align="left" />
      <style>{`@keyframes jippoScorePulse{0%,100%{opacity:1}50%{opacity:.3}}`}</style>
    </div>
  );
}
