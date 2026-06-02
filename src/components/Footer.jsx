
import { useLang } from '../context/LangContext'
import BalanceScale from './BalanceScale'
import s from './Footer.module.css'

export default function Footer() {
  const { lang, t } = useLang()
  const sections = [
    [t.navOperators, '#operateurs'], [t.navComparator, '#comparateur'],
    [t.navNews, '#actualites'], [t.navTech, '#technologies'],
    [t.navRegulation, '#reglementation'], [t.navReports, '#reports'],
  ]
  const operators = ['Bell Canada / BCE', 'Rogers Communications', 'Telus Corporation', 'Videotron / Québecor', 'Freedom Mobile', 'SaskTel · Eastlink']
  const resources = [['CRTC.gc.ca', 'https://crtc.gc.ca'], ['ISDE Canada', 'https://ised-isde.canada.ca'], [t.ftArchives, '#'], [t.ftGlossary || 'Glossaire', '#'], [t.ftContact || 'Contact', '#']]
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.top}>
          <div className={s.brand}>
            <span className={s.brandTitle}>{t.siteTitle}</span>
            <p className={s.brandDesc}>{lang === 'fr' ? 'Analyse hebdomadaire indépendante du secteur des télécommunications canadien. Bell, Rogers, Telus et leurs filiales — chaque mouvement décrypté avec rigueur.' : "Independent weekly analysis of Canada's telecommunications sector. Bell, Rogers, Telus and their subsidiaries — every move decoded with rigour."}</p>
          </div>
          <div className={s.col}>
            <h5>{t.ftSections}</h5>
            <ul>{sections.map(([l, h]) => <li key={h}><a href={h}>{l}</a></li>)}</ul>
          </div>
          <div className={s.col}>
            <h5>{t.ftOps}</h5>
            <ul>{operators.map(o => <li key={o}><a href="#">{o}</a></li>)}</ul>
          </div>
          <div className={s.col}>
            <h5>{t.ftResources || 'Resources'}</h5>
            <ul>{resources.map(([l, h]) => <li key={l}><a href={h} target={h.startsWith('http') ? '_blank' : '_self'} rel="noopener">{l}</a></li>)}</ul>
          </div>
        </div>
        <div className={s.bottom}>
          <span>{t.ftCopy}</span>
          <div className={s.balance}>
            <BalanceScale size={16} />
            <span>{t.ftBalance}</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
