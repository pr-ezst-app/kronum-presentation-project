import Icon from "@/components/ui/icon";

const HERO_IMG = "https://cdn.ezst.app/projects/5e8cf2f6-3da3-4795-8941-b9cb3fb364d0/files/5a3e3a8b-8cb4-4cbf-bc38-1d6bd9bbcaac.jpg";
const FIELD_IMG = "https://cdn.ezst.app/projects/5e8cf2f6-3da3-4795-8941-b9cb3fb364d0/files/dbeaa50c-d8ac-4db4-86c4-6eff44ddea48.jpg";
const PLAYER_IMG = "https://cdn.ezst.app/projects/5e8cf2f6-3da3-4795-8941-b9cb3fb364d0/files/096f1022-706e-4dad-a71b-3faff0485dd9.jpg";

const sections = [
  { id: "intro", label: "Introduction" },
  { id: "rules", label: "Règles" },
  { id: "terrain", label: "Terrain" },
  { id: "joueurs", label: "Joueurs" },
  { id: "tournois", label: "Tournois" },
  { id: "star", label: "Star" },
];

export default function Index() {
  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="kronum-app">
      {/* NAV */}
      <nav className="kronum-nav">
        <div className="kronum-nav-logo">KRONUM</div>
        <div className="kronum-nav-links">
          {sections.map((s) => (
            <button key={s.id} onClick={() => scrollTo(s.id)} className="kronum-nav-link">
              {s.label}
            </button>
          ))}
        </div>
      </nav>

      {/* HERO */}
      <section id="intro" className="kronum-hero">
        <div className="kronum-hero-bg" style={{ backgroundImage: `url(${HERO_IMG})` }} />
        <div className="kronum-hero-overlay" />
        <div className="kronum-hero-content">
          <span className="kronum-tag">SPORT — STRATÉGIE — PASSION</span>
          <h1 className="kronum-hero-title">KRONUM</h1>
          <p className="kronum-hero-sub">Le sport hybride qui fusionne football et basketball dans une arène circulaire unique au monde</p>
          <div className="kronum-hero-stats">
            <div className="kronum-stat"><span className="kronum-stat-num">2008</span><span className="kronum-stat-label">Année de création</span></div>
            <div className="kronum-stat-divider" />
            <div className="kronum-stat"><span className="kronum-stat-num">70+</span><span className="kronum-stat-label">Pays pratiquants</span></div>
            <div className="kronum-stat-divider" />
            <div className="kronum-stat"><span className="kronum-stat-num">7</span><span className="kronum-stat-label">Joueurs par équipe</span></div>
          </div>
        </div>
        <button className="kronum-scroll-btn" onClick={() => scrollTo("rules")}>
          <Icon name="ChevronDown" size={28} />
        </button>
      </section>

      {/* ORIGINES */}
      <section className="kronum-origins">
        <div className="kronum-origins-inner">
          <div className="kronum-section-tag">01 — ORIGINES</div>
          <h2 className="kronum-section-title">Un sport né d'une vision</h2>
          <div className="kronum-origins-grid">
            <div className="kronum-origins-text">
              <p>Le Kronum a été inventé par <strong>Jonathon Schottland</strong> en <strong>2008</strong> à Philadelphie, Pennsylvanie. Frustré par les limites des sports traditionnels, il a conçu un jeu entièrement nouveau qui combine des éléments du football, du basketball, du water-polo et du handball.</p>
              <p>Le nom "Kronum" vient du grec <em>kronos</em> (temps) et <em>nomos</em> (loi), symbolisant un jeu régi par des règles temporelles précises et une stratégie constante.</p>
              <p>En seulement quelques années, ce sport unique a conquis des millions de fans à travers le monde, avec des ligues officielles sur plusieurs continents.</p>
            </div>
            <div className="kronum-timeline">
              <div className="kronum-timeline-item">
                <div className="kronum-timeline-year">2008</div>
                <div className="kronum-timeline-desc">Invention du Kronum par Jonathon Schottland à Philadelphie</div>
              </div>
              <div className="kronum-timeline-item">
                <div className="kronum-timeline-year">2010</div>
                <div className="kronum-timeline-desc">Première ligue officielle créée aux États-Unis</div>
              </div>
              <div className="kronum-timeline-item">
                <div className="kronum-timeline-year">2013</div>
                <div className="kronum-timeline-desc">Expansion internationale — Europe et Asie</div>
              </div>
              <div className="kronum-timeline-item">
                <div className="kronum-timeline-year">2018</div>
                <div className="kronum-timeline-desc">Premier Championnat du Monde de Kronum</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* RÈGLES */}
      <section id="rules" className="kronum-rules">
        <div className="kronum-rules-bg" style={{ backgroundImage: `url(${FIELD_IMG})` }} />
        <div className="kronum-rules-overlay" />
        <div className="kronum-rules-inner">
          <div className="kronum-section-tag light">02 — RÈGLES DU JEU</div>
          <h2 className="kronum-section-title light">Comment joue-t-on ?</h2>
          <div className="kronum-rules-grid">
            {[
              { icon: "Clock", title: "Durée", desc: "4 périodes de 15 minutes chacune, avec des pauses stratégiques entre les périodes" },
              { icon: "Target", title: "Objectif", desc: "Marquer des points en envoyant le ballon dans les zones de but adverses — plus la zone est difficile, plus elle rapporte" },
              { icon: "Zap", title: "Points", desc: "Zone 1 = 1 pt · Zone 2 = 2 pts · Zone 3 = 3 pts · Cercle central = 5 pts bonus" },
              { icon: "Shield", title: "Défense", desc: "Les joueurs peuvent bloquer, intercepter et tacler selon des zones définies sur le terrain circulaire" },
              { icon: "RefreshCw", title: "Possession", desc: "L'équipe a 30 secondes pour tenter une attaque, sinon la possession change" },
              { icon: "AlertTriangle", title: "Fautes", desc: "Les fautes graves entraînent des pénalités de 2 à 5 minutes d'exclusion temporaire" },
            ].map((r) => (
              <div key={r.title} className="kronum-rule-card">
                <div className="kronum-rule-icon">
                  <Icon name={r.icon} fallback="Circle" size={28} />
                </div>
                <h3 className="kronum-rule-title">{r.title}</h3>
                <p className="kronum-rule-desc">{r.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TERRAIN */}
      <section id="terrain" className="kronum-terrain">
        <div className="kronum-terrain-inner">
          <div className="kronum-section-tag">03 — TERRAIN & ÉQUIPEMENTS</div>
          <h2 className="kronum-section-title">L'arène circulaire</h2>
          <div className="kronum-terrain-content">
            <div className="kronum-field-diagram">
              <div className="kronum-field-outer">
                <div className="kronum-field-zone z3">
                  <div className="kronum-field-zone z2">
                    <div className="kronum-field-zone z1">
                      <div className="kronum-field-center">⚽</div>
                    </div>
                  </div>
                </div>
                <div className="kronum-goal gtop">🥅</div>
                <div className="kronum-goal gbottom">🥅</div>
                <div className="kronum-goal gleft">🥅</div>
                <div className="kronum-goal gright">🥅</div>
              </div>
              <div className="kronum-field-legend">
                <div className="kronum-legend-item"><span className="kronum-legend-dot dot-red" />Zone 3 — 3 points</div>
                <div className="kronum-legend-item"><span className="kronum-legend-dot dot-yellow" />Zone 2 — 2 points</div>
                <div className="kronum-legend-item"><span className="kronum-legend-dot dot-green" />Zone 1 — 1 point</div>
                <div className="kronum-legend-item"><span className="kronum-legend-dot dot-blue" />Centre — 5 pts bonus</div>
              </div>
            </div>
            <div className="kronum-terrain-specs">
              <h3 className="kronum-specs-title">Spécifications officielles</h3>
              {[
                { label: "Diamètre du terrain", value: "55 mètres" },
                { label: "Surface", value: "Gazon synthétique haute performance" },
                { label: "Nombre de buts", value: "4 buts (un par côté)" },
                { label: "Ballon", value: "Ballon Kronum officiel (taille 5)" },
                { label: "Protections", value: "Genouillères et jambières obligatoires" },
                { label: "Chaussures", value: "Crampons multi-directionnels" },
                { label: "Éclairage", value: "LED haute intensité 2000 lux" },
                { label: "Capacité arène", value: "5 000 à 80 000 spectateurs" },
              ].map((s) => (
                <div key={s.label} className="kronum-spec-row">
                  <span className="kronum-spec-label">{s.label}</span>
                  <span className="kronum-spec-value">{s.value}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* JOUEURS */}
      <section id="joueurs" className="kronum-players">
        <div className="kronum-players-inner">
          <div className="kronum-section-tag light">04 — JOUEURS & POSITIONS</div>
          <h2 className="kronum-section-title light">7 joueurs, une équipe</h2>
          <p className="kronum-players-sub">Chaque équipe est composée de 7 joueurs sur le terrain, avec 4 remplaçants sur le banc</p>
          <div className="kronum-positions-grid">
            {[
              { emoji: "🧤", pos: "Gardien", num: "×1", desc: "Protège la zone de but principale. Seul joueur autorisé à bloquer avec les bras dans la zone restrictive." },
              { emoji: "🛡️", pos: "Défenseurs", num: "×2", desc: "Couvrent les flancs, interceptent les passes et repoussent les attaques adverses." },
              { emoji: "⚡", pos: "Milieux", num: "×2", desc: "Cœur de l'équipe — transition rapide entre défense et attaque, contrôle du ballon." },
              { emoji: "🎯", pos: "Attaquants", num: "×2", desc: "Spécialistes du tir, ils cherchent les angles difficiles pour maximiser les points." },
            ].map((p) => (
              <div key={p.pos} className="kronum-position-card">
                <div className="kronum-position-emoji">{p.emoji}</div>
                <div className="kronum-position-num">{p.num}</div>
                <h3 className="kronum-position-name">{p.pos}</h3>
                <p className="kronum-position-desc">{p.desc}</p>
              </div>
            ))}
          </div>
          <div className="kronum-team-note">
            <Icon name="Info" size={16} />
            <span>Les remplacements sont illimités et peuvent s'effectuer à la volée (comme au hockey sur glace)</span>
          </div>
        </div>
      </section>

      {/* TOURNOIS */}
      <section id="tournois" className="kronum-tournaments">
        <div className="kronum-tournaments-inner">
          <div className="kronum-section-tag">05 — TOURNOIS & ÉVÉNEMENTS</div>
          <h2 className="kronum-section-title">Les grands rendez-vous</h2>
          <div className="kronum-tournaments-grid">
            {[
              { rank: "01", name: "Kronum World Championship", freq: "Tous les 2 ans", teams: "32 équipes nationales", prize: "2 000 000 $", highlight: true },
              { rank: "02", name: "Premier Kronum League", freq: "Annuel (saison complète)", teams: "16 clubs professionnels", prize: "500 000 $", highlight: false },
              { rank: "03", name: "Champions Kronum Cup", freq: "Annuel (élimination directe)", teams: "64 clubs continentaux", prize: "750 000 $", highlight: false },
              { rank: "04", name: "Kronum Grand Prix Series", freq: "6 étapes par an", teams: "Équipes régionales", prize: "200 000 $ / étape", highlight: false },
            ].map((t) => (
              <div key={t.rank} className={`kronum-tournament-card ${t.highlight ? "highlight" : ""}`}>
                <div className="kronum-tournament-rank">{t.rank}</div>
                <h3 className="kronum-tournament-name">{t.name}</h3>
                <div className="kronum-tournament-details">
                  <div className="kronum-tournament-detail"><Icon name="Calendar" size={14} />{t.freq}</div>
                  <div className="kronum-tournament-detail"><Icon name="Users" size={14} />{t.teams}</div>
                  <div className="kronum-tournament-detail kronum-prize"><Icon name="Trophy" size={14} />{t.prize}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* STAR */}
      <section id="star" className="kronum-star">
        <div className="kronum-star-bg" style={{ backgroundImage: `url(${PLAYER_IMG})` }} />
        <div className="kronum-star-overlay" />
        <div className="kronum-star-inner">
          <div className="kronum-section-tag light">06 — JOUEUR EMBLÉMATIQUE</div>
          <div className="kronum-star-content">
            <div className="kronum-star-text">
              <h2 className="kronum-star-name">Marcus "Blaze" Elroy</h2>
              <p className="kronum-star-role">Attaquant — Premier Kronum League</p>
              <p className="kronum-star-bio">Considéré comme le meilleur joueur de l'histoire du Kronum, Marcus Elroy a révolutionné le sport avec sa technique de tir en rotation à 360°, connue sous le nom de "Blaze Spin". Né à Atlanta en 1994, il est devenu professionnel à 19 ans.</p>
              <div className="kronum-star-stats">
                {[
                  { num: "847", label: "Buts marqués" },
                  { num: "12", label: "Titres remportés" },
                  { num: "3×", label: "MVP Mondial" },
                ].map((s) => (
                  <div key={s.label} className="kronum-star-stat">
                    <span className="kronum-star-stat-num">{s.num}</span>
                    <span className="kronum-star-stat-label">{s.label}</span>
                  </div>
                ))}
              </div>
              <blockquote className="kronum-quote">
                "Le Kronum n'est pas juste un sport. C'est une façon de penser, de vivre, de voir le monde différemment."
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="kronum-footer">
        <div className="kronum-footer-logo">KRONUM</div>
        <p className="kronum-footer-sub">Le sport du futur — né en 2008, conquérant le monde</p>
        <div className="kronum-footer-links">
          {sections.map((s) => (
            <button key={s.id} onClick={() => scrollTo(s.id)} className="kronum-footer-link">{s.label}</button>
          ))}
        </div>
      </footer>
    </div>
  );
}