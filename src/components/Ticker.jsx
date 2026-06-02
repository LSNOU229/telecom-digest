
import { useLang } from '../context/LangContext'
import s from './Ticker.module.css'

const ALERTS_FR = [
  { tag: 'Bell', text: 'Réduction de 6 200 postes — restructuration T1 2026 complétée' },
  { tag: 'CRTC', text: 'Politique 2026-43 : interdiction des frais de changement de forfait' },
  { tag: 'Rogers', text: '5G-Advanced — couverture 72% de la population canadienne' },
  { tag: 'Telus', text: 'Telesat Lightspeed : lancement commercial LEO — T4 2026' },
  { tag: 'Videotron', text: 'Expansion nationale — Ontario, Alberta, C.-B. couverts' },
  { tag: 'Freedom', text: 'Forfait illimité 5G à 45$/mois — pression sur les grands' },
]
const ALERTS_EN = [
  { tag: 'Bell', text: '6,200 jobs cut — Q1 2026 restructuring complete' },
  { tag: 'CRTC', text: 'Policy 2026-43: ban on plan-change fees now in effect' },
  { tag: 'Rogers', text: '5G-Advanced — 72% population coverage reached' },
  { tag: 'Telus', text: 'Telesat Lightspeed: commercial LEO launch — Q4 2026' },
  { tag: 'Videotron', text: 'National expansion — Ontario, Alberta, BC covered' },
  { tag: 'Freedom', text: 'Unlimited 5G plan at $45/month — pressure on Big 3' },
]

export default function Ticker() {
  const { lang, t } = useLang()
  const alerts = lang === 'fr' ? ALERTS_FR : ALERTS_EN
  const doubled = [...alerts, ...alerts]
  return (
    <div className={s.ticker}>
      <div className={s.label}>{t.alertsLabel}</div>
      <div className={s.track}>
        <div className={s.inner}>
          {doubled.map((a, i) => (
            <span key={i} className={s.item}>
              <span className={s.tag}>{a.tag}</span>{a.text}
              {i < doubled.length - 1 && <span className={s.sep}>·</span>}
            </span>
          ))}
        </div>
      </div>
    </div>
  )
}
