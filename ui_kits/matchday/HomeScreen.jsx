// JIPPO home screen — hero with next match over b&w photo + slash pattern,
// results strip, season stats, news cards.
function JippoHome({ onNav }) {
  const { Crest, Button, Badge, Card, SectionRule, ScoreLine, StatBlock } = window.JIPPODesignSystem_cef23b;

  return (
    <div>
      {/* ── Hero ─────────────────────────────────────────── */}
      <section style={{ position: "relative", minHeight: "520px", background: "var(--jippo-black)", overflow: "hidden", display: "flex", alignItems: "flex-end" }}>
        <div style={{ position: "absolute", inset: 0, backgroundImage: "url(../../assets/photo-celebration-clean.jpg)", backgroundSize: "cover", backgroundPosition: "center 24%", filter: "grayscale(1) contrast(1.06)" }} />
        <div style={{ position: "absolute", inset: 0, background: "linear-gradient(180deg, rgba(10,10,10,.25) 0%, rgba(10,10,10,.55) 50%, rgba(10,10,10,.92) 100%)" }} />
        <div style={{ position: "absolute", top: 0, right: 0, bottom: 0, width: "340px", backgroundImage: "url(../../assets/pattern-red.jpg)", backgroundSize: "cover", clipPath: "polygon(38% 0, 100% 0, 100% 100%, 0 100%)", opacity: 0.95 }} />
        <div style={{ position: "relative", padding: "0 48px 48px", maxWidth: "760px" }}>
          <div style={{ display: "inline-flex", marginBottom: "16px" }}>
            <Badge tone="live" dot>Seuraava kotiottelu</Badge>
          </div>
          <h1 style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", color: "#fff", fontSize: "76px", lineHeight: 0.9, letterSpacing: "-0.01em", margin: 0 }}>
            Asenne<br/>punaisella
          </h1>
          <p style={{ fontFamily: "var(--font-body)", color: "rgba(255,255,255,.82)", fontSize: "18px", maxWidth: "440px", margin: "18px 0 26px", lineHeight: 1.55 }}>
            JIPPO kohtaa PK-35:n Mehtimäen stadionilla. Tule mukaan täyttämään katsomo punaisella.
          </p>
          <div style={{ display: "flex", gap: "12px", alignItems: "center" }}>
            <Button variant="primary" size="lg" onClick={() => onNav("fixtures")}>Osta liput</Button>
            <Button variant="outline" size="lg" onClick={() => onNav("live")} style={{ color: "#fff", borderColor: "#fff" }}>Ottelukeskus</Button>
          </div>
        </div>
      </section>

      {/* ── Results / fixtures strip ─────────────────────── */}
      <section style={{ background: "var(--jippo-black)", padding: "8px 48px 40px" }}>
        <div style={{ marginBottom: "18px" }}>
          <SectionRule label="Viimeisimmät" color="white" crest />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "14px" }}>
          <ScoreLine home="JIPPO" away="KuPS" homeScore={2} awayScore={1} status="Päättynyt" />
          <ScoreLine home="MP" away="JIPPO" homeScore={0} awayScore={3} status="Päättynyt" />
          <ScoreLine home="JIPPO" away="PK-35" kickoff="KE 19.6. 18:30" live status="Tulossa" />
        </div>
      </section>

      {/* ── Season stats ─────────────────────────────────── */}
      <section style={{ background: "var(--jippo-red)", padding: "44px 48px" }}>
        <div style={{ display: "flex", gap: "56px", flexWrap: "wrap", alignItems: "center" }}>
          <div style={{ flex: "0 0 auto" }}>
            <div style={{ fontFamily: "var(--font-body)", fontWeight: 700, fontSize: "12px", letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,.8)" }}>Kausi 2025</div>
            <div style={{ fontFamily: "var(--font-display)", fontWeight: 900, textTransform: "uppercase", color: "#fff", fontSize: "40px", lineHeight: 1 }}>Ykkösliiga</div>
          </div>
          <StatBlock value={14} label="Voittoa" dark />
          <StatBlock value={5} label="Tasapeliä" dark />
          <StatBlock value={42} label="Maalia" dark />
          <StatBlock value="2." label="Sarjassa" dark />
        </div>
      </section>

      {/* ── News ─────────────────────────────────────────── */}
      <section style={{ background: "var(--surface-base)", padding: "44px 48px 56px" }}>
        <div style={{ marginBottom: "22px" }}>
          <SectionRule label="Uutiset" crest />
        </div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
          {[
            { tag: "Ottelu", title: "JIPPO kaatoi KuPS:n kotikentällä", date: "12.6.2025", img: "../../assets/photo-celebration-clean.jpg" },
            { tag: "Seura", title: "Kausikortit nyt myynnissä — varaa paikkasi", date: "8.6.2025", img: "../../assets/photo-action.jpg" },
            { tag: "Joukkue", title: "Uusi hyökkääjä vahvistaa rivejä", date: "3.6.2025", img: "../../assets/jersey-crest.jpg" },
          ].map((n, i) => (
            <Card key={i} interactive padding="0" style={{ overflow: "hidden" }}>
              <div style={{ height: "160px", backgroundImage: `url(${n.img})`, backgroundSize: "cover", backgroundPosition: "center", filter: "grayscale(1) contrast(1.05)" }} />
              <div style={{ padding: "16px 18px 20px" }}>
                <Badge tone="red">{n.tag}</Badge>
                <h3 style={{ fontFamily: "var(--font-display)", fontWeight: 800, textTransform: "uppercase", fontSize: "19px", lineHeight: 1.05, color: "var(--text-strong)", margin: "12px 0 8px" }}>{n.title}</h3>
                <div style={{ fontFamily: "var(--font-mono)", fontSize: "12px", color: "var(--text-muted)" }}>{n.date}</div>
              </div>
            </Card>
          ))}
        </div>
      </section>
    </div>
  );
}
window.JippoHome = JippoHome;
