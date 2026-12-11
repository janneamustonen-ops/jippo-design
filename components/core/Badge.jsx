import React from "react";

/**
 * JIPPO Badge — compact status marker. Use for LIVE, scores, win/draw/loss,
 * counts, and short uppercase labels.
 * tone: red | dark | win | draw | loss | live | silver | outline
 */
export function Badge({ children, tone = "red", dot = false, style, ...rest }) {
  const tones = {
    red: { background: "var(--jippo-red)", color: "#fff" },
    dark: { background: "var(--jippo-black)", color: "#fff" },
    win: { background: "var(--status-win)", color: "#fff" },
    draw: { background: "var(--jippo-silver)", color: "var(--jippo-black)" },
    loss: { background: "var(--jippo-red)", color: "#fff" },
    live: { background: "var(--jippo-red)", color: "#fff" },
    silver: { background: "var(--gray-200)", color: "var(--jippo-black)" },
    outline: { background: "transparent", color: "var(--jippo-black)", border: "var(--border-width) solid var(--jippo-black)" },
  };
  const t = tones[tone] || tones.red;

  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "6px",
        fontFamily: "var(--font-body)",
        fontWeight: 700,
        fontSize: "11px",
        letterSpacing: "0.1em",
        textTransform: "uppercase",
        padding: "4px 9px",
        borderRadius: "var(--radius-sm)",
        lineHeight: 1,
        ...t,
        ...style,
      }}
      {...rest}
    >
      {dot && (
        <span
          style={{
            width: "7px",
            height: "7px",
            borderRadius: "50%",
            background: "currentColor",
            animation: tone === "live" ? "jippoPulse 1.2s var(--ease-in-out) infinite" : "none",
          }}
        />
      )}
      {children}
      <style>{`@keyframes jippoPulse{0%,100%{opacity:1}50%{opacity:.35}}`}</style>
    </span>
  );
}
