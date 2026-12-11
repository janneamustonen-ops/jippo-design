import React from "react";

/**
 * JIPPO Button — sharp, athletic, decisive.
 * Variants: primary (red), dark (black), outline, ghost.
 * Sizes: sm, md, lg. Optional full-width and uppercase display label.
 */
export function Button({
  children,
  variant = "primary",
  size = "md",
  uppercase = true,
  block = false,
  type = "button",
  disabled = false,
  onClick,
  style,
  ...rest
}) {
  const sizes = {
    sm: { padding: "8px 16px", font: "13px" },
    md: { padding: "12px 24px", font: "15px" },
    lg: { padding: "16px 34px", font: "17px" },
  };
  const s = sizes[size] || sizes.md;

  const base = {
    display: block ? "flex" : "inline-flex",
    width: block ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontFamily: uppercase
      ? "var(--font-display)"
      : "var(--font-body)",
    fontWeight: uppercase ? 800 : 600,
    textTransform: uppercase ? "uppercase" : "none",
    letterSpacing: uppercase ? "0.03em" : "0",
    fontSize: s.font,
    padding: s.padding,
    border: "var(--border-width) solid transparent",
    borderRadius: "var(--radius-md)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition:
      "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)",
    lineHeight: 1,
    whiteSpace: "nowrap",
  };

  const variants = {
    primary: { background: "var(--jippo-red)", color: "var(--jippo-white)" },
    dark: { background: "var(--jippo-black)", color: "var(--jippo-white)" },
    outline: {
      background: "transparent",
      color: "var(--jippo-black)",
      borderColor: "var(--jippo-black)",
    },
    ghost: { background: "transparent", color: "var(--jippo-red)" },
  };

  const hovers = {
    primary: { background: "var(--jippo-red-dark)" },
    dark: { background: "var(--gray-800)" },
    outline: { background: "var(--jippo-black)", color: "var(--jippo-white)" },
    ghost: { background: "rgba(234,11,42,0.10)" },
  };

  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);

  return (
    <button
      type={type}
      disabled={disabled}
      onClick={onClick}
      onMouseEnter={() => setHover(true)}
      onMouseLeave={() => { setHover(false); setPress(false); }}
      onMouseDown={() => setPress(true)}
      onMouseUp={() => setPress(false)}
      style={{
        ...base,
        ...variants[variant],
        ...(hover && !disabled ? hovers[variant] : null),
        transform: press && !disabled ? "translateY(1px) scale(0.99)" : "none",
        ...style,
      }}
      {...rest}
    >
      {children}
    </button>
  );
}
