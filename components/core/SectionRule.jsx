import React from "react";

/**
 * JIPPO SectionRule — the signature hairline rule with a label and/or crest
 * parked at one end. Header and divider device.
 * align: "left" places the label left, rule extends right (and vice-versa).
 */
export function SectionRule({
  label,
  align = "left",
  color = "red",
  crest = false,
  style,
  ...rest
}) {
  const lineColor = color === "white" ? "var(--jippo-white)" : color === "black" ? "var(--jippo-black)" : "var(--jippo-red)";
  const labelColor = color === "white" ? "var(--jippo-white)" : "var(--text-strong)";

  const Line = () => (
    <span style={{ flex: 1, height: "var(--rule-width)", background: lineColor }} />
  );
  const Label = () =>
    label ? (
      <span
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 800,
          textTransform: "uppercase",
          fontSize: "var(--text-subtitle)",
          letterSpacing: "0.02em",
          color: labelColor,
          whiteSpace: "nowrap",
        }}
      >
        {label}
      </span>
    ) : null;
  const Crest = () =>
    crest ? (
      <span
        role="img"
        aria-label="JIPPO"
        style={{
          width: "30px",
          height: "34px",
          flex: "none",
          backgroundImage: "var(--asset-shield)",
          backgroundSize: "contain",
          backgroundPosition: "center",
          backgroundRepeat: "no-repeat",
        }}
      />
    ) : null;

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "16px", width: "100%", ...style }} {...rest}>
      {align === "left" ? (
        <>
          <Label />
          <Line />
          <Crest />
        </>
      ) : (
        <>
          <Crest />
          <Line />
          <Label />
        </>
      )}
    </div>
  );
}
