// JIPPO matchday / live screen — big scoreboard, event timeline, lineup.
function JippoLive() {
  const { Crest, Badge, Card, SectionRule, StatBlock } = window.JIPPODesignSystem_cef23b;
  const events = [
    { min: "78'", type: "Maali", team: "JIPPO", who: "M. Korhonen", red: true },
    { min: "64'", type: "Vaihto", team: "JIPPO", who: "Saarinen → Niemi" },
    { min: "51'", type: "Maali", team: "PK-35", who: "A. Virtanen" },
    { min: "23'", type: "Keltainen", team: "PK-35", who: "L. Mäkelä" },
    { min: "12'", type: "Maali", team: "JIPPO", who: "J. Laine", red: true },
  ];
  return (
    <div style={{ background: "var(--jippo-black)", minHeight: "640px" }}>
      {/* scoreboard */}
      <section style={{ position: "relative", overflow: "hidden", padding: "40px 48px 36px", borderBottom: "var(--rule-width) solid var(--jippo-red)" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(../../assets/pattern-black.jpg)", backgroundSize: "cover", opacity: 0.5 }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "flex", justifyContent: "center", marginBottom: "18px" }}>
            <Badge tone="live" dot>Live · 78:42</Badge>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", alignItems: "center", gap: "24px" }}>
            <div style={{ textAlign: "right", display: "flex", flexDirection: "column", alignItems: "flex-end", gap: "10px" }}>
              <Crest mark="shield" size={68} />
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", color: "#fff", fontSize: "34px", lineHeight: 1 }}>JIPPO</span>
            </div>
            <div style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: "72px", color: "#fff", letterSpacing: "0.02em", lineHeight: 1 }}>
              2 <span style={{ color: "var(--jippo-red)" }}>–</span> 1
            </div>
            <div style={{ textAlign: "left", display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "10px" }}>
              <div style={{ width: "68px", height: "68px", borderRadius: "var(--radius-md)", border: "var(--border-width) solid var(--border-on-dark)", display: "flex", alignItems: "center", justifyContent: "center", fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "26px", color: "var(--jippo-silver)" }}>PK</div>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", color: "#fff", fontSize: "34px", lineHeight: 1 }}>PK-35</span>
            </div>
          </div>
        </div>
      </section>

      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr", gap: "32px", padding: "32px 48px 48px" }}>
        {/* timeline */}
        <div>
          <div style={{ marginBottom: "18px" }}><SectionRule label="Tapahtumat" color="white" /></div>
          <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
            {events.map((e, i) => (
              <div key={i} style={{ display: "flex", alignItems: "center", gap: "16px", padding: "12px 4px", borderBottom: "1px solid var(--border-on-dark)" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontWeight: 600, fontSize: "15px", color: "var(--jippo-red)", minWidth: "38px" }}>{e.min}</span>
                <Badge tone={e.type === "Maali" ? (e.red ? "red" : "silver") : "outline"} style={e.type !== "Maali" ? { color: "#fff", borderColor: "var(--border-on-dark)" } : null}>{e.type}</Badge>
                <span style={{ fontFamily: "var(--font-body)", fontWeight: 600, fontSize: "15px", color: "#fff", flex: 1 }}>{e.who}</span>
                <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.08em", textTransform: "uppercase", color: "var(--text-on-dark-muted)" }}>{e.team}</span>
              </div>
            ))}
          </div>
        </div>

        {/* match stats */}
        <div>
          <div style={{ marginBottom: "18px" }}><SectionRule label="Tilastot" color="white" /></div>
          <div style={{ display: "flex", gap: "28px", marginBottom: "24px" }}>
            <StatBlock value="58%" label="Pallonhallinta" accent dark />
            <StatBlock value={11} label="Laukausta" dark />
            <StatBlock value={6} label="Kulmaa" dark />
          </div>
          <Card dark pattern>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-on-dark-muted)", marginBottom: "6px" }}>Yleisö</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "44px", color: "#fff", lineHeight: 1 }}>2 847</div>
            <div style={{ fontFamily: "var(--font-body)", fontSize: "13px", color: "var(--text-on-dark-muted)", marginTop: "4px" }}>Mehtimäen stadion</div>
          </Card>
        </div>
      </div>
    </div>
  );
}
window.JippoLive = JippoLive;
