// JIPPO fixtures + ticket screen — list of upcoming/past matches and a
// simple ticket selector (interactive).
function JippoFixtures({ onNav }) {
  const { Button, Badge, Card, SectionRule, ScoreLine } = window.JIPPODesignSystem_cef23b;
  const [qty, setQty] = React.useState(2);
  const [type, setType] = React.useState("aikuinen");
  const prices = { aikuinen: 15, opiskelija: 10, lapsi: 0 };
  const total = prices[type] * qty;

  return (
    <div style={{ background: "var(--surface-base)", minHeight: "640px", padding: "40px 48px 56px" }}>
      <div style={{ marginBottom: "24px" }}>
        <SectionRule label="Ottelut 2025" crest />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: "32px", alignItems: "start" }}>
        {/* fixtures list */}
        <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
          <ScoreLine dark={false} home="JIPPO" away="PK-35" kickoff="KE 19.6. 18:30" live status="Liput myynnissä" />
          <ScoreLine dark={false} home="TPS" away="JIPPO" kickoff="LA 28.6. 16:00" status="Tulossa" />
          <ScoreLine dark={false} home="JIPPO" away="EIF" kickoff="KE 9.7. 18:30" status="Tulossa" />
          <ScoreLine dark={false} home="JIPPO" away="KuPS" homeScore={2} awayScore={1} status="Päättynyt" />
          <ScoreLine dark={false} home="MP" away="JIPPO" homeScore={0} awayScore={3} status="Päättynyt" />
        </div>

        {/* ticket card */}
        <Card accent padding="0" style={{ position: "sticky", top: "92px", overflow: "hidden" }}>
          <div style={{ background: "var(--jippo-black)", padding: "22px 22px 18px" }}>
            <Badge tone="live" dot>Seuraava kotiottelu</Badge>
            <h2 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", color: "#fff", fontSize: "30px", lineHeight: 0.95, margin: "12px 0 4px" }}>JIPPO – PK-35</h2>
            <div style={{ fontFamily: "var(--font-mono)", fontSize: "13px", color: "var(--jippo-red)", letterSpacing: "0.08em" }}>KE 19.6. KLO 18:30 · MEHTIMÄKI</div>
          </div>
          <div style={{ padding: "20px 22px 24px" }}>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-strong)", marginBottom: "10px" }}>Lipputyyppi</div>
            <div style={{ display: "flex", gap: "8px", marginBottom: "20px" }}>
              {Object.keys(prices).map((t) => (
                <button key={t} onClick={() => setType(t)} style={{
                  flex: 1, fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "13px", textTransform: "capitalize",
                  padding: "10px 6px", cursor: "pointer", borderRadius: "var(--radius-sm)",
                  border: `var(--border-width) solid ${type === t ? "var(--jippo-red)" : "var(--border-subtle)"}`,
                  background: type === t ? "rgba(234,11,42,.08)" : "#fff",
                  color: type === t ? "var(--jippo-red)" : "var(--text-body)",
                }}>{t}<br/><span style={{ fontFamily: "var(--font-mono)", fontSize: "11px", opacity: .8 }}>{prices[t]} €</span></button>
              ))}
            </div>
            <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "20px" }}>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.12em", textTransform: "uppercase", color: "var(--text-strong)" }}>Määrä</span>
              <div style={{ display: "flex", alignItems: "center", gap: "14px" }}>
                <button onClick={() => setQty(Math.max(1, qty - 1))} style={qtyBtn}>–</button>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: "18px", fontWeight: 600, minWidth: "20px", textAlign: "center" }}>{qty}</span>
                <button onClick={() => setQty(qty + 1)} style={qtyBtn}>+</button>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "baseline", justifyContent: "space-between", borderTop: "1px solid var(--border-subtle)", paddingTop: "16px", marginBottom: "16px" }}>
              <span style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "13px", textTransform: "uppercase", letterSpacing: "0.08em" }}>Yhteensä</span>
              <span style={{ fontFamily: "var(--font-display)", fontWeight: 900, fontSize: "30px", color: "var(--jippo-red)" }}>{total} €</span>
            </div>
            <Button variant="primary" size="lg" block>Osta liput</Button>
          </div>
        </Card>
      </div>
    </div>
  );
}
const qtyBtn = {
  width: "32px", height: "32px", borderRadius: "var(--radius-sm)", cursor: "pointer",
  border: "var(--border-width) solid var(--jippo-black)", background: "#fff",
  fontSize: "18px", fontWeight: 700, lineHeight: 1, color: "var(--jippo-black)",
};
window.JippoFixtures = JippoFixtures;
