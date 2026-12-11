// JIPPO site header — crest lockup, nav, ticket CTA. Exports to window.
function JippoHeader({ active, onNav }) {
  const { Crest, Button } = window.JIPPODesignSystem_cef23b;
  const items = [
    { id: "home", label: "Etusivu" },
    { id: "fixtures", label: "Ottelut" },
    { id: "live", label: "Live" },
    { id: "team", label: "Joukkue" },
  ];
  return (
    <header style={{
      display: "flex", alignItems: "center", justifyContent: "space-between",
      padding: "16px 32px", background: "var(--jippo-black)",
      borderBottom: "var(--rule-width) solid var(--jippo-red)", position: "sticky", top: 0, zIndex: 20,
    }}>
      <div style={{ display: "flex", alignItems: "center", gap: "14px", cursor: "pointer" }} onClick={() => onNav("home")}>
        <Crest mark="shield" size={40} />
        <Crest mark="logo-vaaka-white" size={24} />
      </div>
      <nav style={{ display: "flex", gap: "4px" }}>
        {items.map((it) => (
          <button key={it.id} onClick={() => onNav(it.id)} style={{
            fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase",
            fontSize: "14px", letterSpacing: "0.04em",
            color: active === it.id ? "var(--jippo-red)" : "#fff",
            background: "transparent", border: "none", padding: "8px 14px", cursor: "pointer",
            transition: "color var(--dur-fast) var(--ease-out)",
          }}>{it.label}</button>
        ))}
      </nav>
      <Button variant="primary" size="sm" onClick={() => onNav("fixtures")}>Osta liput</Button>
    </header>
  );
}
window.JippoHeader = JippoHeader;
