import React from "react";

/**
 * JIPPO StatBlock — a single big number with an uppercase label. Use for
 * season stats, attendance, goals, standings. Optional red accent.
 */
export function StatBlock({ value, label, sub, accent = false, dark = false, align = "left", style, ...rest }) {
  const fg = dark ? "#fff" : "var(--text-strong)";
  const muted = dark ? "var(--text-on-dark-muted)" : "var(--text-muted)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "2px", textAlign: align, alignItems: align === "center" ? "center" : "flex-start", ...style }} {...rest}>
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 900,
          fontSize: "52px",
          lineHeight: 0.9,
          letterSpacing: "-0.01em",
          color: accent ? "var(--jippo-red)" : fg,
        }}
      >
        {value}
      </span>
      <span
        style={{
          fontFamily: "var(--font-body)",
          fontWeight: 700,
          fontSize: "12px",
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: muted,
          marginTop: "6px",
        }}
      >
        {label}
      </span>
      {sub && (
        <span style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: muted }}>{sub}</span>
      )}
    </div>
  );
}
