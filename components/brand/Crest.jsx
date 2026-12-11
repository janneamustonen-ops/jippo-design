import React from "react";

/**
 * JIPPO Crest — the primary mark. Renders the shield (with the angular J) or
 * a full logo lockup at a chosen size. Uses asset tokens so it resolves from
 * any page that links styles.css.
 * mark: "shield" | "shield-black" | "logo-vaaka" | "logo-pysty"
 */
export function Crest({ mark = "shield", size = 48, title = "JIPPO", style, ...rest }) {
  const tokens = {
    shield: { img: "var(--asset-shield)", ratio: 1142 / 1392 },
    "shield-black": { img: "var(--asset-shield-black)", ratio: 1142 / 1392 },
    "logo-vaaka": { img: "var(--asset-logo-vaaka)", ratio: 2681 / 1262 },
    "logo-vaaka-white": { img: "var(--asset-logo-vaaka-white)", ratio: 2681 / 1262 },
    "logo-pysty": { img: "var(--asset-logo-pysty)", ratio: 1172 / 1925 },
    "logo-pysty-white": { img: "var(--asset-logo-pysty-white)", ratio: 1172 / 1925 },
  };
  const t = tokens[mark] || tokens.shield;

  return (
    <span
      role="img"
      aria-label={title}
      title={title}
      style={{
        display: "inline-block",
        height: typeof size === "number" ? `${size}px` : size,
        width: `calc(${typeof size === "number" ? `${size}px` : size} * ${t.ratio})`,
        backgroundImage: t.img,
        backgroundSize: "contain",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        flex: "none",
        ...style,
      }}
      {...rest}
    />
  );
}
