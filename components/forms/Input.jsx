import React from "react";

/**
 * JIPPO Input — crisp text field with an uppercase overline label and a
 * red focus rule. Pairs with Button on forms (ticket signup, contact).
 */
export function Input({
  label,
  id,
  type = "text",
  placeholder,
  value,
  defaultValue,
  onChange,
  hint,
  invalid = false,
  disabled = false,
  style,
  ...rest
}) {
  const [focus, setFocus] = React.useState(false);
  const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, "-") : undefined);
  const borderColor = invalid
    ? "var(--jippo-red)"
    : focus
    ? "var(--jippo-black)"
    : "var(--border-subtle)";

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: "6px", ...style }}>
      {label && (
        <label
          htmlFor={inputId}
          style={{
            fontFamily: "var(--font-body)",
            fontWeight: 700,
            fontSize: "12px",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            color: "var(--text-strong)",
          }}
        >
          {label}
        </label>
      )}
      <input
        id={inputId}
        type={type}
        placeholder={placeholder}
        value={value}
        defaultValue={defaultValue}
        onChange={onChange}
        disabled={disabled}
        onFocus={() => setFocus(true)}
        onBlur={() => setFocus(false)}
        style={{
          fontFamily: "var(--font-body)",
          fontSize: "15px",
          color: "var(--text-strong)",
          background: disabled ? "var(--gray-100)" : "var(--jippo-white)",
          border: `var(--border-width) solid ${borderColor}`,
          borderRadius: "var(--radius-md)",
          padding: "11px 14px",
          outline: "none",
          boxShadow: focus && !invalid ? "0 0 0 3px rgba(234,11,42,0.16)" : "none",
          transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)",
        }}
        {...rest}
      />
      {hint && (
        <span
          style={{
            fontFamily: "var(--font-body)",
            fontSize: "12px",
            color: invalid ? "var(--jippo-red)" : "var(--text-muted)",
          }}
        >
          {hint}
        </span>
      )}
    </div>
  );
}
