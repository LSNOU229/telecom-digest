import { useState } from 'react'
import { useLang } from '../context/LangContext'
import OperatorCard from '../components/OperatorCard'
import s from './HomePage.module.css'

const BARS_MARKET = [
  { label: 'Bell Canada', cls: 'bell', pct: 37.8, val: '37,8%' },
  { label: 'Rogers Comm.', cls: 'rogers', pct: 33.2, val: '33,2%' },
  { label: 'Telus Corp.', cls: 'telus', pct: 29.0, val: '29,0%' },
  { label: 'Videotron', cls: 'video', pct: 5.8, val: '5,8%' },
  { label: 'Freedom Mobile', cls: 'freedom', pct: 4.2, val: '4,2%' },
]
const BARS_5G = [
  { label: 'Rogers 5G-Adv.', cls: 'rogers', pct: 72, val: '72% pop.' },
  { label: 'Bell 5G', cls: 'bell', pct: 68, val: '68% pop.' },
  { label: 'Telus 5G', cls: 'telus', pct: 68, val: '68% pop.' },
  { label: 'Videotron 5G', cls: 'video', pct: 52, val: '52% pop.' },
  { label: 'Freedom 5G', cls: 'freedom', pct: 38, val: '38% pop.' },
]
const BARS_REV = [
  { label: 'Bell / BCE', cls: 'bell', pct: 100, val: '23,1 G$' },
  { label: 'Rogers', cls: 'rogers', pct: 88, val: '20,4 G$' },
  { label: 'Telus', cls: 'telus', pct: 85, val: '19,7 G$' },
  { label: 'Videotron', cls: 'video', pct: 21, val: '4,9 G$' },
  { label: 'Freedom', cls: 'freedom', pct: 10, val: '2,4 G$' },
]
const TABS = [
  { key: 'market', bars: BARS_MARKET },
  { key: '5g', bars: BARS_5G },
  { key: 'rev', bars: BARS_REV },
]
const ARTICLES_FR = [
  { cat: 'reglementation', op: 'CRTC', date: '14 mai 2026', title: 'Politique 2026-43 : fin des frais de changement de forfait', body: "Le CRTC a officialisé l'interdiction des frais de résiliation pour tous les opérateurs nationaux. Cette décision modifie le modèle de rétention client de Bell, Rogers et Telus." },
  { cat: 'emploi', op: 'Bell', date: '8 mai 2026', title: 'Bell Canada conclut la suppression de 6 200 postes', body: "La vague de licenciements annoncée fin 2024 est complétée. Bell réorganise autour de l'IA opérationnelle, avec un impact significatif sur les partenaires Rogers autorisés." },
  { cat: 'technologie', op: 'Rogers', date: '6 mai 2026', title: 'Rogers déploie la 5G-Advanced dans 47 nouvelles villes — couverture à 72%', body: "Rogers confirme l'extension de son réseau 5G-Advanced ciblant les marchés industriels, visant à s'établir comme partenaire privilégié des entreprises manufacturières." },
]
const ARTICLES_EN = [
  { cat: 'regulation', op: 'CRTC', date: 'May 14, 2026', title: 'Policy 2026-43: End of plan-change fees at major operators', body: "The CRTC has formalised the ban on cancellation and plan-change fees for all national operators, changing the customer retention model at Bell, Rogers and Telus." },
  { cat: 'jobs', op: 'Bell', date: 'May 8, 2026', title: 'Bell Canada completes 6,200 job cuts', body: "The layoff wave announced in late 2024 is complete. Bell is reorganising around operational AI, with significant impact on authorised Rogers partners." },
  { cat: 'technology', op: 'Rogers', date: 'May 6, 2026', title: 'Rogers deploys 5G-Advanced in 47 new cities — coverage reaches 72%', body: "Rogers confirms the expansion of its 5G-Advanced network targeting industrial markets, aiming to establish itself as the preferred partner for Canadian manufacturers." },
]
const BRIEFS_FR = [
  { tag: 'Telus Health', text: 'Partenariat avec 3 réseaux hospitaliers québécois pour le dossier médical numérique', date: '13 mai 2026' },
  { tag: 'Videotron', text: 'Licences spectre Ontario et Alberta — expansion nationale confirmée', date: '11 mai 2026' },
  { tag: 'ISDE Canada', text: "Consultation spectre 3,8 GHz — commentaires jusqu'au 30 juin 2026", date: '10 mai 2026' },
  { tag: 'Freedom Mobile', text: 'Forfait illimité 5G à 45 par mois — pression sur les grands opérateurs', date: '7 mai 2026' },
  { tag: 'SaskTel', text: 'Fibre 1 Gbps dans 18 communautés rurales de Saskatchewan', date: '5 mai 2026' },
]
const BRIEFS_EN = [
  { tag: 'Telus Health', text: 'Partnership with 3 Quebec hospital networks for digital health records', date: 'May 13, 2026' },
  { tag: 'Videotron', text: 'Spectrum licences Ontario and Alberta — national expansion confirmed', date: 'May 11, 2026' },
  { tag: 'ISED Canada', text: '3.8 GHz spectrum consultation — comments due June 30, 2026', date: 'May 10, 2026' },
  { tag: 'Freedom Mobile', text: 'Unlimited 5G plan at $45 per month — pressure on major operators', date: 'May 7, 2026' },
  { tag: 'SaskTel', text: '1 Gbps fibre in 18 rural Saskatchewan communities', date: 'May 5, 2026' },
]
const TECH_FR = [
  { icon: '📡', title: '5G-Advanced (Rel-18)', desc: 'Rogers en tête au Canada. Débits 10x supérieurs à la 5G standard. Priorité IoT industriel et véhicules connectés.', pct: 72, color: 'var(--rogers)', sub: '72% pop.' },
  { icon: '🛰️', title: 'Constellation LEO — Telesat', desc: 'Filiale Telus. 198 satellites. Latence moins de 50ms. Couverture rurale et nordique — priorité gouvernement fédéral.', pct: 65, color: 'var(--telus)', sub: 'T4 2026' },
  { icon: '🔬', title: 'Recherche 6G — Horizon 2030', desc: "Telus et Univ. Waterloo pilotent les labs 6G Canada. Fréquences sub-THz, IA réseau natif, efficacité x100.", pct: 18, color: '#0369a1', sub: '2030+' },
  { icon: '🏥', title: 'Télésanté et connectivité médicale', desc: "Telus Health domine avec 60M+ dossiers. Marché estimé 8,2G$ d'ici 2028. Bell et Rogers investissent.", pct: 58, color: '#b45309', sub: '58%' },
  { icon: '⚡', title: 'Réseaux privés 5G industriels', desc: 'Rogers et Bell déploient des réseaux 5G dédiés pour mines, ports et manufacturiers. Contrats 3 à 10 ans.', pct: 34, color: '#15803d', sub: '34%' },
  { icon: '🤖', title: 'IA réseau et automatisation NOC', desc: "Bell, Rogers et Telus intègrent l'IA générative dans leurs centres réseau. Réduction incidents de 40%.", pct: 45, color: 'var(--red)', sub: '45%' },
]
const TECH_EN = [
  { icon: '📡', title: '5G-Advanced (Rel-18)', desc: "Rogers leads in Canada. Speeds 10x faster than standard 5G. Priority on industrial IoT and connected vehicles.", pct: 72, color: 'var(--rogers)', sub: '72% pop.' },
  { icon: '🛰️', title: 'LEO constellation — Telesat', desc: "Telus subsidiary. 198 satellites. Latency under 50ms. Rural and northern coverage — federal government priority.", pct: 65, color: 'var(--telus)', sub: 'Q4 2026' },
  { icon: '🔬', title: '6G research — 2030 horizon', desc: "Telus and Univ. of Waterloo lead Canada's 6G labs. Sub-THz frequencies, native AI networking, x100 efficiency.", pct: 18, color: '#0369a1', sub: '2030+' },
  { icon: '🏥', title: 'Telehealth and medical connectivity', desc: "Telus Health leads with 60M+ patient records. Market estimated at $8.2B by 2028. Bell and Rogers investing.", pct: 58, color: '#b45309', sub: '58%' },
  { icon: '⚡', title: 'Private 5G industrial networks', desc: "Rogers and Bell deploying dedicated 5G networks for mines, ports and manufacturers. 3 to 10 year contracts.", pct: 34, color: '#15803d', sub: '34%' },
  { icon: '🤖', title: 'Network AI and NOC automation', desc: "Bell, Rogers and Telus integrating generative AI into network operations centres. 40% reduction in incidents.", pct: 45, color: 'var(--red)', sub: '45%' },
]
const REG_FR = [
  { code: 'CRTC 2026-43', date: '1er mai 2026', status: 'done', title: 'Interdiction des frais de changement de forfait', body: "Applicable à Bell, Rogers, Telus, Videotron, Freedom. Fin d'une pratique générant 380M$/an pour les 3 grands.", tags: ['Bell','Rogers','Telus','Impact élevé'] },
  { code: 'ISDE Spectre 3,8 GHz', date: 'En consultation', status: 'active', title: 'Attribution fréquences 3,8 GHz — Consultation publique', body: "Ce bloc spectral déterminera la compétitivité 5G pour la prochaine décennie. Videotron et Freedom visent une allocation préférentielle.", tags: ['Décision T4 2026','Tous opérateurs'] },
  { code: 'CRTC Portabilité PME', date: '1 sept. 2026', status: 'pending', title: 'Portabilité des numéros — segment entreprises', body: "Extension aux lignes fixes multi-sites. Délai réduit de 30 à 5 jours. Opportunité directe pour les Corporate Accounts Managers.", tags: ['Comptes corporatifs','Opportunité'] },
  { code: 'CRTC Accès MVNO', date: 'T1 2027', status: 'pending', title: "Révision des tarifs d'accès MVNO", body: "Reconsidération des tarifs imposés aux grands opérateurs. Potentiellement favorable à une nouvelle vague d'opérateurs discount.", tags: ['Concurrence accrue'] },
]
const REG_EN = [
  { code: 'CRTC 2026-43', date: 'May 1, 2026', status: 'done', title: 'Ban on plan-change fees', body: "Applies to Bell, Rogers, Telus, Videotron, Freedom. End of a practice generating $380M per year for the Big 3.", tags: ['Bell','Rogers','Telus','High impact'] },
  { code: 'ISED 3.8 GHz Spectrum', date: 'Under consultation', status: 'active', title: '3.8 GHz spectrum allocation — Public consultation', body: "This spectrum block will determine 5G competitiveness for the next decade. Videotron and Freedom seeking preferential allocation.", tags: ['Decision Q4 2026','All operators'] },
  { code: 'CRTC Business portability', date: 'Sept 1, 2026', status: 'pending', title: 'Number portability — business segment', body: "Extended to multi-site fixed lines. Timeline reduced from 30 to 5 days. Direct opportunity for Corporate Accounts Managers.", tags: ['Corporate accounts','Opportunity'] },
  { code: 'CRTC MVNO access', date: 'Q1 2027', status: 'pending', title: "Review of MVNO access rates", body: "Reconsidering rates charged to major operators. Potentially favourable to a new wave of discount operators.", tags: ['Increased competition'] },
]
const MA_FR = [
  { type: 'acq', typeLabel: 'Acquisition', val: '26 G$', valSub: 'valeur transaction', title: 'Rogers acquiert Shaw — Intégration Freedom complétée', body: "Transaction la plus importante de l'histoire télécoms canadiennes. Freedom Mobile repositionné comme marque challenger nationale.", from: 'Rogers', to: 'Shaw/Freedom', arrow: 'acquiert', status: 'Intégration complétée', ok: true },
  { type: 'part', typeLabel: 'Partenariat', val: '3,2 G$', valSub: 'investissement', title: 'Telus — Financement gouvernemental Telesat Lightspeed', body: "Gouvernements fédéral et provinciaux s'associent à Telus pour la constellation Lightspeed. 298 satellites prévus.", from: 'Telus/Telesat', to: 'Gouv. Canada', arrow: '+', status: 'En cours — T4 2026', ok: true },
  { type: 'rst', typeLabel: 'Restructuration', val: '1,1 G$', valSub: 'économies visées', title: 'Bell — Cession Bell Média partielle, réduction effectifs', body: "BCE cède stations radio et chaînes TV locales, supprime 6 200 postes. Recentrage sur infrastructure réseau et services entreprises.", from: 'Bell/BCE', to: 'Actifs médias', arrow: 'cède', status: 'En cours — T2 2026', ok: false },
  { type: 'exp', typeLabel: 'Expansion', val: '780 M$', valSub: 'acquisition', title: "Videotron — Licences spectre et entrée Ontario/Alberta", body: "Québecor confirme l'expansion nationale. Licences acquises dans 3 nouvelles provinces. Offensive directe sur les marchés de Bell et Rogers.", from: 'Videotron', to: 'ON · AB · CB', arrow: 'entre dans', status: 'Déploiement 2026–2027', ok: true },
]
const MA_EN = [
  { type: 'acq', typeLabel: 'Acquisition', val: '$26B', valSub: 'transaction value', title: 'Rogers acquires Shaw — Freedom integration complete', body: "Largest transaction in Canadian telecom history. Freedom Mobile repositioned as a national challenger brand.", from: 'Rogers', to: 'Shaw/Freedom', arrow: 'acquires', status: 'Integration complete', ok: true },
  { type: 'part', typeLabel: 'Partnership', val: '$3.2B', valSub: 'investment', title: 'Telus — Government funding for Telesat Lightspeed', body: "Federal and provincial governments partner with Telus for the Lightspeed constellation. 298 satellites planned.", from: 'Telus/Telesat', to: 'Gov. Canada', arrow: '+', status: 'Ongoing — Q4 2026', ok: true },
  { type: 'rst', typeLabel: 'Restructuring', val: '$1.1B', valSub: 'targeted savings', title: 'Bell — Partial Bell Media divestiture, job cuts', body: "BCE divests radio stations and local TV channels, cuts 6,200 jobs. Refocusing on network infrastructure and enterprise services.", from: 'Bell/BCE', to: 'Media assets', arrow: 'divests', status: 'Ongoing — Q2 2026', ok: false },
  { type: 'exp', typeLabel: 'Expansion', val: '$780M', valSub: 'acquisition', title: 'Videotron — Spectrum licences and entry into Ontario/Alberta', body: "Québecor confirms national expansion. Licences acquired in 3 new provinces. Direct offensive on Bell and Rogers markets.", from: 'Videotron', to: 'ON · AB · BC', arrow: 'enters', status: 'Deployment 2026–2027', ok: true },
]
const CAT_COLORS = { reglementation: 'cp-regl', technologie: 'cp-tech', emploi: 'cp-emp', regulation: 'cp-regl', technology: 'cp-tech', jobs: 'cp-emp', ma: 'cp-ma' }
const CAT_ACC = { acq: 'acq', part: 'par', rst: 'rst', exp: 'exp' }

export default function HomePage() {
  const { lang, t } = useLang()
  const [activeTab, setActiveTab] = useState(0)
  const [subEmail, setSubEmail] = useState('')
  const [subName, setSubName] = useState('')
  const [subDone, setSubDone] = useState(false)
  const tabs = [t.tabMarket, t.tab5g, t.tabRevenue]
  const articles = lang === 'fr' ? ARTICLES_FR : ARTICLES_EN
  const briefs = lang === 'fr' ? BRIEFS_FR : BRIEFS_EN
  const tech = lang === 'fr' ? TECH_FR : TECH_EN
  const reg = lang === 'fr' ? REG_FR : REG_EN
  const ma = lang === 'fr' ? MA_FR : MA_EN
  const bars = TABS[activeTab].bars

  function handleSub(e) {
    e.preventDefault()
    if (subEmail.includes('@')) setSubDone(true)
  }

  const today = new Date()
  const dow = today.getDay()
  const pubDows = [1, 3, 5]
  const dayNames = [t.dayMon, t.dayWed, t.dayFri]
  let nextIdx = pubDows.findIndex(d => d > dow)
  if (nextIdx === -1) nextIdx = 0

  return (
    <>
      {/* HERO */}
      <section className={s.hero}>
        <div className={s.heroIn}>
          <div className={s.heroLeft}>
            <p className={s.heroLabel}>{t.heroLabel}</p>
            <h1 className={s.heroH1}>{t.heroTitle}<br/><em>{t.heroTitleEm}</em></h1>
            <p className={s.heroDesc}>{t.heroDesc}</p>
            <div className={s.heroStats}>
              {[[21, t.statSources], ['3×', t.statUpdates], ['5G+', t.statTech], [8, t.statOps]].map(([n, l]) => (
                <div key={l} className={s.heroStat}>
                  <span className={s.heroStatN}>{n}</span>
                  <span className={s.heroStatL}>{l}</span>
                </div>
              ))}
            </div>
          </div>
          <aside className={s.subBox}>
            <h3>{t.subTitle}</h3>
            <p>{t.subDesc}</p>
            {subDone ? (
              <div className={s.subSuccess}>{t.subSuccess}</div>
            ) : (
              <form className={s.subForm} onSubmit={handleSub}>
                <input value={subName} onChange={e => setSubName(e.target.value)} placeholder={t.subName} autoComplete="given-name" />
                <input type="email" value={subEmail} onChange={e => setSubEmail(e.target.value)} placeholder={t.subEmail} autoComplete="email" />
                <button type="submit">{t.subBtn} →</button>
              </form>
            )}
            <p className={s.subNote}>{t.subNote}</p>
            <div className={s.schMini}>
              {dayNames.map((d, i) => (
                <div key={d} className={`${s.schPill} ${i === nextIdx ? s.schActive : ''}`}>
                  <span className={s.schDay}>{d}</span><span className={s.schT}>8h00</span>
                </div>
              ))}
            </div>
          </aside>
        </div>
      </section>

      {/* OPERATORS */}
      <section id="operateurs" className={s.section}>
        <div className={s.container}>
          <div className={s.secHd}>
            <div><p className={s.secLbl}>{t.opsLabel}</p><h2 className={s.secTitle}>{t.opsTitle}</h2></div>
            <a href="#comparateur" className={s.secLink}>{t.opsLink} →</a>
          </div>
          <div className={s.opsGrid}>
            {['bell','rogers','telus'].map(k => <OperatorCard key={k} opKey={k} />)}
          </div>
          <h3 className={s.secOpsTitle}>{t.secOpsTitle}</h3>
          <div className={s.filsRow}>
            {[['Videotron','Groupe Québecor','indep'],['SaskTel','Gouvernement Sask.','indep'],['TBayTel','Thunder Bay Regional','reg'],['Eastlink','Maritimes / Halifax','reg']].map(([n,p,cls]) => (
              <div key={n} className={s.filMini}>
                <span className={s.filName}>{n}</span>
                <div className={s.filParent}>{p}</div>
                <span className={`${s.filTag} ${s[cls]}`}>{cls === 'indep' ? t.others : (lang === 'fr' ? 'Régional' : 'Regional')}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* COMPARATEUR */}
      <section id="comparateur" className={`${s.section} ${s.altBg}`}>
        <div className={s.container}>
          <div className={s.secHd}>
            <div><p className={s.secLbl}>{t.compareLabel}</p><h2 className={s.secTitle}>{t.compareTitle}</h2></div>
            <span className={s.secDate}>{t.compareDate}</span>
          </div>
          <div className={s.tabBar}>
            {tabs.map((tab, i) => (
              <button key={tab} className={`${s.tabBtn} ${i === activeTab ? s.tabActive : ''}`} onClick={() => setActiveTab(i)}>{tab}</button>
            ))}
          </div>
          <div className={s.barChart}>
            {bars.map(b => (
              <div key={b.label} className={s.barRow}>
                <div className={s.barLbl}>{b.label}</div>
                <div className={s.barTrack}><div className={`${s.barFill} ${s[b.cls]}`} style={{ width: `${b.pct}%` }}>{b.val}</div></div>
                <div className={s.barVal}>{b.val}</div>
              </div>
            ))}
          </div>
          {/* Table */}
          <h3 className={s.tblTitle}>{t.cmpTableTitle}</h3>
          <div className={s.tblWrap}>
            <table className={s.tbl}>
              <thead><tr>
                <th>{t.criterionLabel}</th>
                <th style={{color:'var(--bell)'}}>Bell Canada</th>
                <th style={{color:'var(--rogers)'}}>Rogers Comm.</th>
                <th style={{color:'var(--telus)'}}>Telus Corp.</th>
              </tr></thead>
              <tbody>
                {[
                  [t.tabMarket||'Part marché', '37,8%', '33,2%', '29,0%', 0],
                  ['5G (pop.)', '68%', '72%', '68%', 1],
                  [t.tabRevenue||'Revenus 2025', '23,1 G$', '20,4 G$', '19,7 G$', 0],
                  [lang==='fr'?'Effectifs':'Headcount', '~40 000', '~26 000', '~28 000', -1],
                  [lang==='fr'?'Marques budget':'Budget brands', 'Virgin Plus, Lucky', 'Fido, Chatr', 'Koodo, Public', -1],
                  [lang==='fr'?'Innovation clé':'Key innovation', '5G NSA, IA réseau', '5G-Advanced', 'LEO, 6G R&D', -1],
                ].map(([cr, b, r, te, leader]) => (
                  <tr key={cr}>
                    <td className={s.tblCrit}>{cr}</td>
                    <td>{b}{leader===0&&<span className={s.bdgLead}>{t.leaderBadge}</span>}</td>
                    <td>{r}{leader===1&&<span className={s.bdgLead}>{t.leaderBadge}</span>}</td>
                    <td>{te}{leader===2&&<span className={s.bdgLead}>{t.leaderBadge}</span>}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* NEWS */}
      <section id="actualites" className={s.section}>
        <div className={s.container}>
          <div className={s.secHd}>
            <div><p className={s.secLbl}>{t.newsLabel}</p><h2 className={s.secTitle}>{t.newsTitle}</h2></div>
            <a href="#" className={s.secLink}>{t.newsArchives} →</a>
          </div>
          <div className={s.newsGrid}>
            <div className={s.newsMain}>
              {articles.map((a, i) => (
                <article key={i} className={s.artCard}>
                  <div className={s.artBody}>
                    <div className={s.artMeta}>
                      <span className={`${s.artCat} ${s[CAT_COLORS[a.cat]||'cp-gen']}`}>{a.cat}</span>
                      <span className={s.artOp}>{a.op}</span>
                      <span className={s.artDate}>{a.date}</span>
                    </div>
                    <h3 className={s.artTitle}>{a.title}</h3>
                    <p className={s.artBody2}>{a.body}</p>
                    <a href="#" className={s.artMore}>{t.readMore} →</a>
                  </div>
                </article>
              ))}
            </div>
            <aside>
              <div className={s.sbCard}>
                <h3 className={s.sbTitle}>{t.brevesTitle}</h3>
                {briefs.map((b, i) => (
                  <div key={i} className={s.brief}>
                    <span className={s.briefTag}>{b.tag}</span>
                    <span className={s.briefTxt}>{b.text}</span>
                    <span className={s.briefDate}>{b.date}</span>
                  </div>
                ))}
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section id="technologies" className={`${s.section} ${s.altBg}`}>
        <div className={s.container}>
          <div className={s.secHd}>
            <div><p className={s.secLbl}>{t.techLabel}</p><h2 className={s.secTitle}>{t.techTitle}</h2></div>
            <span className={s.secDate}>Radar 2026–2030</span>
          </div>
          <div className={s.techGrid}>
            {tech.map((tc, i) => (
              <div key={i} className={s.techCard}>
                <div className={s.techIco}>{tc.icon}</div>
                <h4 className={s.techH}>{tc.title}</h4>
                <p className={s.techP}>{tc.desc}</p>
                <div className={s.techProg}><div className={s.techBar} style={{ width: `${tc.pct}%`, background: tc.color }} /></div>
                <div className={s.techFoot}><span>{tc.title.split(' ')[0]}</span><span style={{ color: tc.color, fontWeight: 500 }}>{tc.sub}</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* REGLEMENTATION */}
      <section id="reglementation" className={s.section}>
        <div className={s.container}>
          <div className={s.secHd}>
            <div><p className={s.secLbl}>{t.reglLabel}</p><h2 className={s.secTitle}>{t.reglTitle}</h2></div>
            <a href="#" className={s.secLink}>{t.reglLink} →</a>
          </div>
          <div className={s.reglGrid}>
            <div>
              <div className={s.crtcBox}>
                <div className={s.crtcT}>⚖ {lang==='fr'?'Politique CRTC 2026-43 — En vigueur':'CRTC Policy 2026-43 — In effect'}</div>
                <p className={s.crtcP}>{lang==='fr'?"Interdiction des frais de changement de forfait et de résiliation pour tous les opérateurs. En vigueur 1er mai 2026. Amende max. 15 000$ par infraction.":"Ban on plan-change and cancellation fees for all operators. In effect May 1, 2026. Maximum fine $15,000 per violation."}</p>
              </div>
              {reg.map((r, i) => (
                <div key={i} className={s.tlRow}>
                  <div className={s.tlDotW}><div className={`${s.tlDot} ${s[r.status]}`}>{r.status==='done'?'✓':r.status==='active'?'!':i+1}</div></div>
                  <div className={`${s.tlBody} ${r.status==='active'?s.tlAct:''}`}>
                    <div className={s.tlHd}><span className={s.tlCode}>{r.code}</span><span className={s.tlDt}>{r.date}</span></div>
                    <h4 className={s.tlTitle}>{r.title}</h4>
                    <p className={s.tlP}>{r.body}</p>
                    <div className={s.tlTags}>{r.tags.map(tag=><span key={tag} className={s.tlTag}>{tag}</span>)}</div>
                  </div>
                </div>
              ))}
            </div>
            <aside>
              <div className={`${s.sbCard} ${s.stickyCard}`}>
                <h3 className={s.sbTitle}>{t.recentDecisions}</h3>
                {[
                  {code:'CRTC 2026-38', text:lang==='fr'?"Renouvellement conditionnel licences Bell Média — nouvelles obligations contenu canadien":'Conditional renewal of Bell Media licences — new Canadian content obligations', date:lang==='fr'?'Avr. 2026':'Apr. 2026'},
                  {code:'CRTC 2026-21', text:lang==='fr'?'Maintien neutralité du réseau — amendements Code de conduite':'Net neutrality maintained — Code of conduct amendments', date:lang==='fr'?'Mars 2026':'Mar. 2026'},
                  {code:'CRTC 2025-412', text:lang==='fr'?'Obligation déploiement fibre — 800 communautés à risque':'Fibre deployment obligation — 800 communities at risk of digital divide', date:'Nov. 2025'},
                ].map((d,i)=>(
                  <div key={i} className={s.brief}>
                    <span className={s.briefTag}>{d.code}</span>
                    <span className={s.briefTxt}>{d.text}</span>
                    <span className={s.briefDate}>{d.date}</span>
                  </div>
                ))}
                <a href="https://crtc.gc.ca" target="_blank" rel="noopener" className={s.crtcLink}>{t.crtcPortal}</a>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* M&A */}
      <section id="fusions" className={`${s.section} ${s.altBg}`}>
        <div className={s.container}>
          <div className={s.secHd}>
            <div><p className={s.secLbl}>{t.maLabel}</p><h2 className={s.secTitle}>{t.maTitle}</h2></div>
            <a href="#" className={s.secLink}>{t.maLink} →</a>
          </div>
          <div className={s.maGrid}>
            {ma.map((m, i) => (
              <div key={i} className={s.maCard}>
                <div className={s.maHd}>
                  <span className={`${s.maType} ${s[CAT_ACC[m.type]]}`}>{m.typeLabel}</span>
                  <div className={s.maVal}>{m.val}<small>{m.valSub}</small></div>
                </div>
                <h4 className={s.maTitle}>{m.title}</h4>
                <p className={s.maP}>{m.body}</p>
                <div className={s.maParties}>
                  <span className={s.maParty}>{m.from}</span>
                  <span className={s.maArr}>{m.arrow}</span>
                  <span className={s.maParty}>{m.to}</span>
                </div>
                <div className={s.maSt}><span className={`${s.dot} ${m.ok?'':s.warn}`}/>{m.status}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
