/* @ds-bundle: {"format":3,"namespace":"JIPPODesignSystem_cef23b","components":[{"name":"Crest","sourcePath":"components/brand/Crest.jsx"},{"name":"Badge","sourcePath":"components/core/Badge.jsx"},{"name":"Card","sourcePath":"components/core/Card.jsx"},{"name":"SectionRule","sourcePath":"components/core/SectionRule.jsx"},{"name":"Button","sourcePath":"components/forms/Button.jsx"},{"name":"Input","sourcePath":"components/forms/Input.jsx"},{"name":"ScoreLine","sourcePath":"components/sport/ScoreLine.jsx"},{"name":"StatBlock","sourcePath":"components/sport/StatBlock.jsx"}],"sourceHashes":{"components/brand/Crest.jsx":"840fb4f599bf","components/core/Badge.jsx":"9f4b7b49743d","components/core/Card.jsx":"f8f9d6b4ff51","components/core/SectionRule.jsx":"3cf6d4f44bbf","components/forms/Button.jsx":"2eeaf1d3d2fe","components/forms/Input.jsx":"e1a845835b9c","components/sport/ScoreLine.jsx":"7b608c42dbe1","components/sport/StatBlock.jsx":"589d78ae74ff","ui_kits/matchday/FixturesScreen.jsx":"bbf1b35c1c58","ui_kits/matchday/Header.jsx":"5e01f2de7d68","ui_kits/matchday/HomeScreen.jsx":"8f5c0bb5ebb8","ui_kits/matchday/LiveScreen.jsx":"c3c4d5d201ea"},"inlinedExternals":[],"unexposedExports":[]} */

(() => {

const __ds_ns = (window.JIPPODesignSystem_cef23b = window.JIPPODesignSystem_cef23b || {});

const __ds_scope = {};

(__ds_ns.__errors = __ds_ns.__errors || []);

// components/brand/Crest.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO Crest — the primary mark. Renders the shield (with the angular J) or
 * a full logo lockup at a chosen size. Uses asset tokens so it resolves from
 * any page that links styles.css.
 * mark: "shield" | "shield-black" | "logo-vaaka" | "logo-pysty"
 */
function Crest({
  mark = "shield",
  size = 48,
  title = "JIPPO",
  style,
  ...rest
}) {
  const tokens = {
    shield: {
      img: "var(--asset-shield)",
      ratio: 1142 / 1392
    },
    "shield-black": {
      img: "var(--asset-shield-black)",
      ratio: 1142 / 1392
    },
    "logo-vaaka": {
      img: "var(--asset-logo-vaaka)",
      ratio: 2681 / 1262
    },
    "logo-vaaka-white": {
      img: "var(--asset-logo-vaaka-white)",
      ratio: 2681 / 1262
    },
    "logo-pysty": {
      img: "var(--asset-logo-pysty)",
      ratio: 1172 / 1925
    },
    "logo-pysty-white": {
      img: "var(--asset-logo-pysty-white)",
      ratio: 1172 / 1925
    }
  };
  const t = tokens[mark] || tokens.shield;
  return /*#__PURE__*/React.createElement("span", _extends({
    role: "img",
    "aria-label": title,
    title: title,
    style: {
      display: "inline-block",
      height: typeof size === "number" ? `${size}px` : size,
      width: `calc(${typeof size === "number" ? `${size}px` : size} * ${t.ratio})`,
      backgroundImage: t.img,
      backgroundSize: "contain",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat",
      flex: "none",
      ...style
    }
  }, rest));
}
Object.assign(__ds_scope, { Crest });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/brand/Crest.jsx", error: String((e && e.message) || e) }); }

// components/core/Badge.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO Badge — compact status marker. Use for LIVE, scores, win/draw/loss,
 * counts, and short uppercase labels.
 * tone: red | dark | win | draw | loss | live | silver | outline
 */
function Badge({
  children,
  tone = "red",
  dot = false,
  style,
  ...rest
}) {
  const tones = {
    red: {
      background: "var(--jippo-red)",
      color: "#fff"
    },
    dark: {
      background: "var(--jippo-black)",
      color: "#fff"
    },
    win: {
      background: "var(--status-win)",
      color: "#fff"
    },
    draw: {
      background: "var(--jippo-silver)",
      color: "var(--jippo-black)"
    },
    loss: {
      background: "var(--jippo-red)",
      color: "#fff"
    },
    live: {
      background: "var(--jippo-red)",
      color: "#fff"
    },
    silver: {
      background: "var(--gray-200)",
      color: "var(--jippo-black)"
    },
    outline: {
      background: "transparent",
      color: "var(--jippo-black)",
      border: "var(--border-width) solid var(--jippo-black)"
    }
  };
  const t = tones[tone] || tones.red;
  return /*#__PURE__*/React.createElement("span", _extends({
    style: {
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
      ...style
    }
  }, rest), dot && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "7px",
      height: "7px",
      borderRadius: "50%",
      background: "currentColor",
      animation: tone === "live" ? "jippoPulse 1.2s var(--ease-in-out) infinite" : "none"
    }
  }), children, /*#__PURE__*/React.createElement("style", null, `@keyframes jippoPulse{0%,100%{opacity:1}50%{opacity:.35}}`));
}
Object.assign(__ds_scope, { Badge });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Badge.jsx", error: String((e && e.message) || e) }); }

// components/core/Card.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO Card — flat surface block with a sharp edge and optional red top
 * accent rule. Light or dark. Use for content tiles, fixtures, news.
 */
function Card({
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
  return /*#__PURE__*/React.createElement("div", _extends({
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => setHover(false),
    style: {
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
      ...style
    }
  }, rest), accent && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 0,
      left: 0,
      right: 0,
      height: "var(--border-width-thick)",
      background: "var(--jippo-red)"
    }
  }), pattern && /*#__PURE__*/React.createElement("span", {
    style: {
      position: "absolute",
      top: 0,
      right: 0,
      width: "44%",
      height: "100%",
      background: `${pattern === true ? "var(--asset-pattern-redblack)" : pattern} center/cover`,
      clipPath: "polygon(28% 0, 100% 0, 100% 100%, 0 100%)",
      opacity: 0.9,
      pointerEvents: "none"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, children));
}
Object.assign(__ds_scope, { Card });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/Card.jsx", error: String((e && e.message) || e) }); }

// components/core/SectionRule.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO SectionRule — the signature hairline rule with a label and/or crest
 * parked at one end. Header and divider device.
 * align: "left" places the label left, rule extends right (and vice-versa).
 */
function SectionRule({
  label,
  align = "left",
  color = "red",
  crest = false,
  style,
  ...rest
}) {
  const lineColor = color === "white" ? "var(--jippo-white)" : color === "black" ? "var(--jippo-black)" : "var(--jippo-red)";
  const labelColor = color === "white" ? "var(--jippo-white)" : "var(--text-strong)";
  const Line = () => /*#__PURE__*/React.createElement("span", {
    style: {
      flex: 1,
      height: "var(--rule-width)",
      background: lineColor
    }
  });
  const Label = () => label ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      fontSize: "var(--text-subtitle)",
      letterSpacing: "0.02em",
      color: labelColor,
      whiteSpace: "nowrap"
    }
  }, label) : null;
  const Crest = () => crest ? /*#__PURE__*/React.createElement("span", {
    role: "img",
    "aria-label": "JIPPO",
    style: {
      width: "30px",
      height: "34px",
      flex: "none",
      backgroundImage: "var(--asset-shield)",
      backgroundSize: "contain",
      backgroundPosition: "center",
      backgroundRepeat: "no-repeat"
    }
  }) : null;
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      width: "100%",
      ...style
    }
  }, rest), align === "left" ? /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Label, null), /*#__PURE__*/React.createElement(Line, null), /*#__PURE__*/React.createElement(Crest, null)) : /*#__PURE__*/React.createElement(React.Fragment, null, /*#__PURE__*/React.createElement(Crest, null), /*#__PURE__*/React.createElement(Line, null), /*#__PURE__*/React.createElement(Label, null)));
}
Object.assign(__ds_scope, { SectionRule });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/core/SectionRule.jsx", error: String((e && e.message) || e) }); }

// components/forms/Button.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO Button — sharp, athletic, decisive.
 * Variants: primary (red), dark (black), outline, ghost.
 * Sizes: sm, md, lg. Optional full-width and uppercase display label.
 */
function Button({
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
    sm: {
      padding: "8px 16px",
      font: "13px"
    },
    md: {
      padding: "12px 24px",
      font: "15px"
    },
    lg: {
      padding: "16px 34px",
      font: "17px"
    }
  };
  const s = sizes[size] || sizes.md;
  const base = {
    display: block ? "flex" : "inline-flex",
    width: block ? "100%" : "auto",
    alignItems: "center",
    justifyContent: "center",
    gap: "8px",
    fontFamily: uppercase ? "var(--font-display)" : "var(--font-body)",
    fontWeight: uppercase ? 800 : 600,
    textTransform: uppercase ? "uppercase" : "none",
    letterSpacing: uppercase ? "0.03em" : "0",
    fontSize: s.font,
    padding: s.padding,
    border: "var(--border-width) solid transparent",
    borderRadius: "var(--radius-md)",
    cursor: disabled ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "background var(--dur-fast) var(--ease-out), color var(--dur-fast) var(--ease-out), transform var(--dur-fast) var(--ease-out), border-color var(--dur-fast) var(--ease-out)",
    lineHeight: 1,
    whiteSpace: "nowrap"
  };
  const variants = {
    primary: {
      background: "var(--jippo-red)",
      color: "var(--jippo-white)"
    },
    dark: {
      background: "var(--jippo-black)",
      color: "var(--jippo-white)"
    },
    outline: {
      background: "transparent",
      color: "var(--jippo-black)",
      borderColor: "var(--jippo-black)"
    },
    ghost: {
      background: "transparent",
      color: "var(--jippo-red)"
    }
  };
  const hovers = {
    primary: {
      background: "var(--jippo-red-dark)"
    },
    dark: {
      background: "var(--gray-800)"
    },
    outline: {
      background: "var(--jippo-black)",
      color: "var(--jippo-white)"
    },
    ghost: {
      background: "rgba(234,11,42,0.10)"
    }
  };
  const [hover, setHover] = React.useState(false);
  const [press, setPress] = React.useState(false);
  return /*#__PURE__*/React.createElement("button", _extends({
    type: type,
    disabled: disabled,
    onClick: onClick,
    onMouseEnter: () => setHover(true),
    onMouseLeave: () => {
      setHover(false);
      setPress(false);
    },
    onMouseDown: () => setPress(true),
    onMouseUp: () => setPress(false),
    style: {
      ...base,
      ...variants[variant],
      ...(hover && !disabled ? hovers[variant] : null),
      transform: press && !disabled ? "translateY(1px) scale(0.99)" : "none",
      ...style
    }
  }, rest), children);
}
Object.assign(__ds_scope, { Button });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Button.jsx", error: String((e && e.message) || e) }); }

// components/forms/Input.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO Input — crisp text field with an uppercase overline label and a
 * red focus rule. Pairs with Button on forms (ticket signup, contact).
 */
function Input({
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
  const borderColor = invalid ? "var(--jippo-red)" : focus ? "var(--jippo-black)" : "var(--border-subtle)";
  return /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "6px",
      ...style
    }
  }, label && /*#__PURE__*/React.createElement("label", {
    htmlFor: inputId,
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--text-strong)"
    }
  }, label), /*#__PURE__*/React.createElement("input", _extends({
    id: inputId,
    type: type,
    placeholder: placeholder,
    value: value,
    defaultValue: defaultValue,
    onChange: onChange,
    disabled: disabled,
    onFocus: () => setFocus(true),
    onBlur: () => setFocus(false),
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "15px",
      color: "var(--text-strong)",
      background: disabled ? "var(--gray-100)" : "var(--jippo-white)",
      border: `var(--border-width) solid ${borderColor}`,
      borderRadius: "var(--radius-md)",
      padding: "11px 14px",
      outline: "none",
      boxShadow: focus && !invalid ? "0 0 0 3px rgba(234,11,42,0.16)" : "none",
      transition: "border-color var(--dur-fast) var(--ease-out), box-shadow var(--dur-fast) var(--ease-out)"
    }
  }, rest)), hint && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "12px",
      color: invalid ? "var(--jippo-red)" : "var(--text-muted)"
    }
  }, hint));
}
Object.assign(__ds_scope, { Input });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/forms/Input.jsx", error: String((e && e.message) || e) }); }

// components/sport/ScoreLine.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO ScoreLine — a matchday score / fixture row. Shows two teams, the
 * score (or kickoff time for upcoming), and an optional status badge.
 * Built for dark surfaces (scoreboard) by default.
 */
function ScoreLine({
  home = "JIPPO",
  away = "Vieras",
  homeScore,
  awayScore,
  status,
  // e.g. "LIVE", "PÄÄTTYNYT"
  live = false,
  kickoff,
  // shown when no score yet, e.g. "KE 19.6. 18:30"
  dark = true,
  style,
  ...rest
}) {
  const hasScore = homeScore != null && awayScore != null;
  const fg = dark ? "#fff" : "var(--jippo-black)";
  const muted = dark ? "var(--text-on-dark-muted)" : "var(--text-muted)";
  const Team = ({
    name,
    align
  }) => /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      fontSize: "20px",
      letterSpacing: "-0.005em",
      color: fg,
      flex: 1,
      textAlign: align
    }
  }, name);
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      background: dark ? "var(--jippo-black)" : "var(--jippo-white)",
      border: dark ? "1px solid var(--border-on-dark)" : "1px solid var(--border-subtle)",
      borderLeft: "var(--border-width-thick) solid var(--jippo-red)",
      borderRadius: "var(--radius-md)",
      padding: "16px 20px",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement(Team, {
    name: home,
    align: "right"
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      alignItems: "center",
      gap: "4px",
      minWidth: "92px"
    }
  }, hasScore ? /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: "30px",
      color: fg,
      letterSpacing: "0.02em",
      lineHeight: 1
    }
  }, homeScore, " ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--jippo-red)"
    }
  }, "\u2013"), " ", awayScore) : /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: "15px",
      color: fg,
      lineHeight: 1.2,
      textAlign: "center"
    }
  }, kickoff || "vs"), (status || live) && /*#__PURE__*/React.createElement("span", {
    style: {
      display: "inline-flex",
      alignItems: "center",
      gap: "5px",
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "10px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: live ? "var(--jippo-red)" : muted
    }
  }, live && /*#__PURE__*/React.createElement("span", {
    style: {
      width: "6px",
      height: "6px",
      borderRadius: "50%",
      background: "var(--jippo-red)",
      animation: "jippoScorePulse 1.2s var(--ease-in-out) infinite"
    }
  }), status || "LIVE")), /*#__PURE__*/React.createElement(Team, {
    name: away,
    align: "left"
  }), /*#__PURE__*/React.createElement("style", null, `@keyframes jippoScorePulse{0%,100%{opacity:1}50%{opacity:.3}}`));
}
Object.assign(__ds_scope, { ScoreLine });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sport/ScoreLine.jsx", error: String((e && e.message) || e) }); }

// components/sport/StatBlock.jsx
try { (() => {
function _extends() { return _extends = Object.assign ? Object.assign.bind() : function (n) { for (var e = 1; e < arguments.length; e++) { var t = arguments[e]; for (var r in t) ({}).hasOwnProperty.call(t, r) && (n[r] = t[r]); } return n; }, _extends.apply(null, arguments); }
/**
 * JIPPO StatBlock — a single big number with an uppercase label. Use for
 * season stats, attendance, goals, standings. Optional red accent.
 */
function StatBlock({
  value,
  label,
  sub,
  accent = false,
  dark = false,
  align = "left",
  style,
  ...rest
}) {
  const fg = dark ? "#fff" : "var(--text-strong)";
  const muted = dark ? "var(--text-on-dark-muted)" : "var(--text-muted)";
  return /*#__PURE__*/React.createElement("div", _extends({
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "2px",
      textAlign: align,
      alignItems: align === "center" ? "center" : "flex-start",
      ...style
    }
  }, rest), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "52px",
      lineHeight: 0.9,
      letterSpacing: "-0.01em",
      color: accent ? "var(--jippo-red)" : fg
    }
  }, value), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: muted,
      marginTop: "6px"
    }
  }, label), sub && /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "13px",
      color: muted
    }
  }, sub));
}
Object.assign(__ds_scope, { StatBlock });
})(); } catch (e) { __ds_ns.__errors.push({ path: "components/sport/StatBlock.jsx", error: String((e && e.message) || e) }); }

// ui_kits/matchday/FixturesScreen.jsx
try { (() => {
// JIPPO fixtures + ticket screen — list of upcoming/past matches and a
// simple ticket selector (interactive).
function JippoFixtures({
  onNav
}) {
  const {
    Button,
    Badge,
    Card,
    SectionRule,
    ScoreLine
  } = window.JIPPODesignSystem_cef23b;
  const [qty, setQty] = React.useState(2);
  const [type, setType] = React.useState("aikuinen");
  const prices = {
    aikuinen: 15,
    opiskelija: 10,
    lapsi: 0
  };
  const total = prices[type] * qty;
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--surface-base)",
      minHeight: "640px",
      padding: "40px 48px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "24px"
    }
  }, /*#__PURE__*/React.createElement(SectionRule, {
    label: "Ottelut 2025",
    crest: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.4fr 1fr",
      gap: "32px",
      alignItems: "start"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "12px"
    }
  }, /*#__PURE__*/React.createElement(ScoreLine, {
    dark: false,
    home: "JIPPO",
    away: "PK-35",
    kickoff: "KE 19.6. 18:30",
    live: true,
    status: "Liput myynniss\xE4"
  }), /*#__PURE__*/React.createElement(ScoreLine, {
    dark: false,
    home: "TPS",
    away: "JIPPO",
    kickoff: "LA 28.6. 16:00",
    status: "Tulossa"
  }), /*#__PURE__*/React.createElement(ScoreLine, {
    dark: false,
    home: "JIPPO",
    away: "EIF",
    kickoff: "KE 9.7. 18:30",
    status: "Tulossa"
  }), /*#__PURE__*/React.createElement(ScoreLine, {
    dark: false,
    home: "JIPPO",
    away: "KuPS",
    homeScore: 2,
    awayScore: 1,
    status: "P\xE4\xE4ttynyt"
  }), /*#__PURE__*/React.createElement(ScoreLine, {
    dark: false,
    home: "MP",
    away: "JIPPO",
    homeScore: 0,
    awayScore: 3,
    status: "P\xE4\xE4ttynyt"
  })), /*#__PURE__*/React.createElement(Card, {
    accent: true,
    padding: "0",
    style: {
      position: "sticky",
      top: "92px",
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--jippo-black)",
      padding: "22px 22px 18px"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "live",
    dot: true
  }, "Seuraava kotiottelu"), /*#__PURE__*/React.createElement("h2", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      textTransform: "uppercase",
      color: "#fff",
      fontSize: "30px",
      lineHeight: 0.95,
      margin: "12px 0 4px"
    }
  }, "JIPPO \u2013 PK-35"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "13px",
      color: "var(--jippo-red)",
      letterSpacing: "0.08em"
    }
  }, "KE 19.6. KLO 18:30 \xB7 MEHTIM\xC4KI")), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "20px 22px 24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--text-strong)",
      marginBottom: "10px"
    }
  }, "Lipputyyppi"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "8px",
      marginBottom: "20px"
    }
  }, Object.keys(prices).map(t => /*#__PURE__*/React.createElement("button", {
    key: t,
    onClick: () => setType(t),
    style: {
      flex: 1,
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "13px",
      textTransform: "capitalize",
      padding: "10px 6px",
      cursor: "pointer",
      borderRadius: "var(--radius-sm)",
      border: `var(--border-width) solid ${type === t ? "var(--jippo-red)" : "var(--border-subtle)"}`,
      background: type === t ? "rgba(234,11,42,.08)" : "#fff",
      color: type === t ? "var(--jippo-red)" : "var(--text-body)"
    }
  }, t, /*#__PURE__*/React.createElement("br", null), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "11px",
      opacity: .8
    }
  }, prices[t], " \u20AC")))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      marginBottom: "20px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--text-strong)"
    }
  }, "M\xE4\xE4r\xE4"), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement("button", {
    onClick: () => setQty(Math.max(1, qty - 1)),
    style: qtyBtn
  }, "\u2013"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "18px",
      fontWeight: 600,
      minWidth: "20px",
      textAlign: "center"
    }
  }, qty), /*#__PURE__*/React.createElement("button", {
    onClick: () => setQty(qty + 1),
    style: qtyBtn
  }, "+"))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "baseline",
      justifyContent: "space-between",
      borderTop: "1px solid var(--border-subtle)",
      paddingTop: "16px",
      marginBottom: "16px"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "13px",
      textTransform: "uppercase",
      letterSpacing: "0.08em"
    }
  }, "Yhteens\xE4"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "30px",
      color: "var(--jippo-red)"
    }
  }, total, " \u20AC")), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    block: true
  }, "Osta liput")))));
}
const qtyBtn = {
  width: "32px",
  height: "32px",
  borderRadius: "var(--radius-sm)",
  cursor: "pointer",
  border: "var(--border-width) solid var(--jippo-black)",
  background: "#fff",
  fontSize: "18px",
  fontWeight: 700,
  lineHeight: 1,
  color: "var(--jippo-black)"
};
window.JippoFixtures = JippoFixtures;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/matchday/FixturesScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/matchday/Header.jsx
try { (() => {
// JIPPO site header — crest lockup, nav, ticket CTA. Exports to window.
function JippoHeader({
  active,
  onNav
}) {
  const {
    Crest,
    Button
  } = window.JIPPODesignSystem_cef23b;
  const items = [{
    id: "home",
    label: "Etusivu"
  }, {
    id: "fixtures",
    label: "Ottelut"
  }, {
    id: "live",
    label: "Live"
  }, {
    id: "team",
    label: "Joukkue"
  }];
  return /*#__PURE__*/React.createElement("header", {
    style: {
      display: "flex",
      alignItems: "center",
      justifyContent: "space-between",
      padding: "16px 32px",
      background: "var(--jippo-black)",
      borderBottom: "var(--rule-width) solid var(--jippo-red)",
      position: "sticky",
      top: 0,
      zIndex: 20
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      alignItems: "center",
      gap: "14px",
      cursor: "pointer"
    },
    onClick: () => onNav("home")
  }, /*#__PURE__*/React.createElement(Crest, {
    mark: "shield",
    size: 40
  }), /*#__PURE__*/React.createElement(Crest, {
    mark: "logo-vaaka-white",
    size: 24
  })), /*#__PURE__*/React.createElement("nav", {
    style: {
      display: "flex",
      gap: "4px"
    }
  }, items.map(it => /*#__PURE__*/React.createElement("button", {
    key: it.id,
    onClick: () => onNav(it.id),
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      fontSize: "14px",
      letterSpacing: "0.04em",
      color: active === it.id ? "var(--jippo-red)" : "#fff",
      background: "transparent",
      border: "none",
      padding: "8px 14px",
      cursor: "pointer",
      transition: "color var(--dur-fast) var(--ease-out)"
    }
  }, it.label))), /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "sm",
    onClick: () => onNav("fixtures")
  }, "Osta liput"));
}
window.JippoHeader = JippoHeader;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/matchday/Header.jsx", error: String((e && e.message) || e) }); }

// ui_kits/matchday/HomeScreen.jsx
try { (() => {
// JIPPO home screen — hero with next match over b&w photo + slash pattern,
// results strip, season stats, news cards.
function JippoHome({
  onNav
}) {
  const {
    Crest,
    Button,
    Badge,
    Card,
    SectionRule,
    ScoreLine,
    StatBlock
  } = window.JIPPODesignSystem_cef23b;
  return /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      minHeight: "520px",
      background: "var(--jippo-black)",
      overflow: "hidden",
      display: "flex",
      alignItems: "flex-end"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "url(../../assets/photo-celebration-clean.jpg)",
      backgroundSize: "cover",
      backgroundPosition: "center 24%",
      filter: "grayscale(1) contrast(1.06)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      background: "linear-gradient(180deg, rgba(10,10,10,.25) 0%, rgba(10,10,10,.55) 50%, rgba(10,10,10,.92) 100%)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      top: 0,
      right: 0,
      bottom: 0,
      width: "340px",
      backgroundImage: "url(../../assets/pattern-red.jpg)",
      backgroundSize: "cover",
      clipPath: "polygon(38% 0, 100% 0, 100% 100%, 0 100%)",
      opacity: 0.95
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative",
      padding: "0 48px 48px",
      maxWidth: "760px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "inline-flex",
      marginBottom: "16px"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "live",
    dot: true
  }, "Seuraava kotiottelu")), /*#__PURE__*/React.createElement("h1", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      textTransform: "uppercase",
      color: "#fff",
      fontSize: "76px",
      lineHeight: 0.9,
      letterSpacing: "-0.01em",
      margin: 0
    }
  }, "Asenne", /*#__PURE__*/React.createElement("br", null), "punaisella"), /*#__PURE__*/React.createElement("p", {
    style: {
      fontFamily: "var(--font-body)",
      color: "rgba(255,255,255,.82)",
      fontSize: "18px",
      maxWidth: "440px",
      margin: "18px 0 26px",
      lineHeight: 1.55
    }
  }, "JIPPO kohtaa PK-35:n Mehtim\xE4en stadionilla. Tule mukaan t\xE4ytt\xE4m\xE4\xE4n katsomo punaisella."), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "12px",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement(Button, {
    variant: "primary",
    size: "lg",
    onClick: () => onNav("fixtures")
  }, "Osta liput"), /*#__PURE__*/React.createElement(Button, {
    variant: "outline",
    size: "lg",
    onClick: () => onNav("live"),
    style: {
      color: "#fff",
      borderColor: "#fff"
    }
  }, "Ottelukeskus")))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--jippo-black)",
      padding: "8px 48px 40px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "18px"
    }
  }, /*#__PURE__*/React.createElement(SectionRule, {
    label: "Viimeisimm\xE4t",
    color: "white",
    crest: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr 1fr 1fr",
      gap: "14px"
    }
  }, /*#__PURE__*/React.createElement(ScoreLine, {
    home: "JIPPO",
    away: "KuPS",
    homeScore: 2,
    awayScore: 1,
    status: "P\xE4\xE4ttynyt"
  }), /*#__PURE__*/React.createElement(ScoreLine, {
    home: "MP",
    away: "JIPPO",
    homeScore: 0,
    awayScore: 3,
    status: "P\xE4\xE4ttynyt"
  }), /*#__PURE__*/React.createElement(ScoreLine, {
    home: "JIPPO",
    away: "PK-35",
    kickoff: "KE 19.6. 18:30",
    live: true,
    status: "Tulossa"
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--jippo-red)",
      padding: "44px 48px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "56px",
      flexWrap: "wrap",
      alignItems: "center"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      flex: "0 0 auto"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.14em",
      textTransform: "uppercase",
      color: "rgba(255,255,255,.8)"
    }
  }, "Kausi 2025"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      textTransform: "uppercase",
      color: "#fff",
      fontSize: "40px",
      lineHeight: 1
    }
  }, "Ykk\xF6sliiga")), /*#__PURE__*/React.createElement(StatBlock, {
    value: 14,
    label: "Voittoa",
    dark: true
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: 5,
    label: "Tasapeli\xE4",
    dark: true
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: 42,
    label: "Maalia",
    dark: true
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: "2.",
    label: "Sarjassa",
    dark: true
  }))), /*#__PURE__*/React.createElement("section", {
    style: {
      background: "var(--surface-base)",
      padding: "44px 48px 56px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "22px"
    }
  }, /*#__PURE__*/React.createElement(SectionRule, {
    label: "Uutiset",
    crest: true
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "repeat(3, 1fr)",
      gap: "20px"
    }
  }, [{
    tag: "Ottelu",
    title: "JIPPO kaatoi KuPS:n kotikentällä",
    date: "12.6.2025",
    img: "../../assets/photo-celebration-clean.jpg"
  }, {
    tag: "Seura",
    title: "Kausikortit nyt myynnissä — varaa paikkasi",
    date: "8.6.2025",
    img: "../../assets/photo-action.jpg"
  }, {
    tag: "Joukkue",
    title: "Uusi hyökkääjä vahvistaa rivejä",
    date: "3.6.2025",
    img: "../../assets/jersey-crest.jpg"
  }].map((n, i) => /*#__PURE__*/React.createElement(Card, {
    key: i,
    interactive: true,
    padding: "0",
    style: {
      overflow: "hidden"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      height: "160px",
      backgroundImage: `url(${n.img})`,
      backgroundSize: "cover",
      backgroundPosition: "center",
      filter: "grayscale(1) contrast(1.05)"
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      padding: "16px 18px 20px"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "red"
  }, n.tag), /*#__PURE__*/React.createElement("h3", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 800,
      textTransform: "uppercase",
      fontSize: "19px",
      lineHeight: 1.05,
      color: "var(--text-strong)",
      margin: "12px 0 8px"
    }
  }, n.title), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontSize: "12px",
      color: "var(--text-muted)"
    }
  }, n.date)))))));
}
window.JippoHome = JippoHome;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/matchday/HomeScreen.jsx", error: String((e && e.message) || e) }); }

// ui_kits/matchday/LiveScreen.jsx
try { (() => {
// JIPPO matchday / live screen — big scoreboard, event timeline, lineup.
function JippoLive() {
  const {
    Crest,
    Badge,
    Card,
    SectionRule,
    StatBlock
  } = window.JIPPODesignSystem_cef23b;
  const events = [{
    min: "78'",
    type: "Maali",
    team: "JIPPO",
    who: "M. Korhonen",
    red: true
  }, {
    min: "64'",
    type: "Vaihto",
    team: "JIPPO",
    who: "Saarinen → Niemi"
  }, {
    min: "51'",
    type: "Maali",
    team: "PK-35",
    who: "A. Virtanen"
  }, {
    min: "23'",
    type: "Keltainen",
    team: "PK-35",
    who: "L. Mäkelä"
  }, {
    min: "12'",
    type: "Maali",
    team: "JIPPO",
    who: "J. Laine",
    red: true
  }];
  return /*#__PURE__*/React.createElement("div", {
    style: {
      background: "var(--jippo-black)",
      minHeight: "640px"
    }
  }, /*#__PURE__*/React.createElement("section", {
    style: {
      position: "relative",
      overflow: "hidden",
      padding: "40px 48px 36px",
      borderBottom: "var(--rule-width) solid var(--jippo-red)"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      position: "absolute",
      inset: 0,
      backgroundImage: "url(../../assets/pattern-black.jpg)",
      backgroundSize: "cover",
      opacity: 0.5
    }
  }), /*#__PURE__*/React.createElement("div", {
    style: {
      position: "relative"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      justifyContent: "center",
      marginBottom: "18px"
    }
  }, /*#__PURE__*/React.createElement(Badge, {
    tone: "live",
    dot: true
  }, "Live \xB7 78:42")), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1fr auto 1fr",
      alignItems: "center",
      gap: "24px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "right",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-end",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement(Crest, {
    mark: "shield",
    size: 68
  }), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      textTransform: "uppercase",
      color: "#fff",
      fontSize: "34px",
      lineHeight: 1
    }
  }, "JIPPO")), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: "72px",
      color: "#fff",
      letterSpacing: "0.02em",
      lineHeight: 1
    }
  }, "2 ", /*#__PURE__*/React.createElement("span", {
    style: {
      color: "var(--jippo-red)"
    }
  }, "\u2013"), " 1"), /*#__PURE__*/React.createElement("div", {
    style: {
      textAlign: "left",
      display: "flex",
      flexDirection: "column",
      alignItems: "flex-start",
      gap: "10px"
    }
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      width: "68px",
      height: "68px",
      borderRadius: "var(--radius-md)",
      border: "var(--border-width) solid var(--border-on-dark)",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "26px",
      color: "var(--jippo-silver)"
    }
  }, "PK"), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      textTransform: "uppercase",
      color: "#fff",
      fontSize: "34px",
      lineHeight: 1
    }
  }, "PK-35"))))), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "grid",
      gridTemplateColumns: "1.3fr 1fr",
      gap: "32px",
      padding: "32px 48px 48px"
    }
  }, /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "18px"
    }
  }, /*#__PURE__*/React.createElement(SectionRule, {
    label: "Tapahtumat",
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      flexDirection: "column",
      gap: "2px"
    }
  }, events.map((e, i) => /*#__PURE__*/React.createElement("div", {
    key: i,
    style: {
      display: "flex",
      alignItems: "center",
      gap: "16px",
      padding: "12px 4px",
      borderBottom: "1px solid var(--border-on-dark)"
    }
  }, /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-mono)",
      fontWeight: 600,
      fontSize: "15px",
      color: "var(--jippo-red)",
      minWidth: "38px"
    }
  }, e.min), /*#__PURE__*/React.createElement(Badge, {
    tone: e.type === "Maali" ? e.red ? "red" : "silver" : "outline",
    style: e.type !== "Maali" ? {
      color: "#fff",
      borderColor: "var(--border-on-dark)"
    } : null
  }, e.type), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 600,
      fontSize: "15px",
      color: "#fff",
      flex: 1
    }
  }, e.who), /*#__PURE__*/React.createElement("span", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.08em",
      textTransform: "uppercase",
      color: "var(--text-on-dark-muted)"
    }
  }, e.team))))), /*#__PURE__*/React.createElement("div", null, /*#__PURE__*/React.createElement("div", {
    style: {
      marginBottom: "18px"
    }
  }, /*#__PURE__*/React.createElement(SectionRule, {
    label: "Tilastot",
    color: "white"
  })), /*#__PURE__*/React.createElement("div", {
    style: {
      display: "flex",
      gap: "28px",
      marginBottom: "24px"
    }
  }, /*#__PURE__*/React.createElement(StatBlock, {
    value: "58%",
    label: "Pallonhallinta",
    accent: true,
    dark: true
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: 11,
    label: "Laukausta",
    dark: true
  }), /*#__PURE__*/React.createElement(StatBlock, {
    value: 6,
    label: "Kulmaa",
    dark: true
  })), /*#__PURE__*/React.createElement(Card, {
    dark: true,
    pattern: true
  }, /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontWeight: 700,
      fontSize: "12px",
      letterSpacing: "0.12em",
      textTransform: "uppercase",
      color: "var(--text-on-dark-muted)",
      marginBottom: "6px"
    }
  }, "Yleis\xF6"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-display)",
      fontWeight: 900,
      fontSize: "44px",
      color: "#fff",
      lineHeight: 1
    }
  }, "2 847"), /*#__PURE__*/React.createElement("div", {
    style: {
      fontFamily: "var(--font-body)",
      fontSize: "13px",
      color: "var(--text-on-dark-muted)",
      marginTop: "4px"
    }
  }, "Mehtim\xE4en stadion")))));
}
window.JippoLive = JippoLive;
})(); } catch (e) { __ds_ns.__errors.push({ path: "ui_kits/matchday/LiveScreen.jsx", error: String((e && e.message) || e) }); }

__ds_ns.Crest = __ds_scope.Crest;

__ds_ns.Badge = __ds_scope.Badge;

__ds_ns.Card = __ds_scope.Card;

__ds_ns.SectionRule = __ds_scope.SectionRule;

__ds_ns.Button = __ds_scope.Button;

__ds_ns.Input = __ds_scope.Input;

__ds_ns.ScoreLine = __ds_scope.ScoreLine;

__ds_ns.StatBlock = __ds_scope.StatBlock;

})();
