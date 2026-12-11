import React from "react";

/**
 * JIPPO Card — flat surface block with a sharp edge and optional red top
 * accent rule. Light or dark. Use for content tiles, fixtures, news.
 */
export function Card({
  children,
  dark = false,
  accent = false,
  pattern = false,
  padding = "24px",
  interactive = false,
  style,
  ...rest
}) {
  const [hover, setHover] = React.useState(false);
  const bg = dark ? "var(--surface-card-dark)" : "var(--surface-card)";

  return (
    <div
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => setHover(false)}
      style={{
        position: "relative",
        background: bg,
        color: dark ? "var(--text-on-dark)" : "var(--text-body)",
        border: dark ? "1px solid var(--border-on-dark)" : "1px solid var(--border-subtle)",
        borderRadius: "var(--radius-md)",
        padding,
        overflow: "hidden",
        boxShadow: interactive && hover ? "var(--shadow-raised)" : "var(--shadow-card)",
        transform: interactive && hover ? "translateY(-2px)" : "none",
        transition: "transform var(--dur-base) var(--ease-out), box-shadow var(--dur-base) var(--ease-out)",
        cursor: interactive ? "pointer" : "default",
        ...style,
      }}
      {...rest}
    >
      {accent && (
        <span
          style={{
            position: "absolute",
            top: 0,
            left: 0,
            right: 0,
            height: "var(--border-width-thick)",
            background: "var(--jippo-red)",
          }}
        />
      )}
      {pattern && (
        <span
          style={{
            position: "absolute",
            top: 0,
            right: 0,
            width: "44%",
            height: "100%",
            background: `${pattern === true ? "var(--asset-pattern-redblack)" : pattern} center/cover`,
            clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)",
            opacity: 0.9,
            pointerEvents: "none",
          }}
        />
      )}
      <div style={{ position: "relative" }}>{children}</div>
    </div>
  );
}
