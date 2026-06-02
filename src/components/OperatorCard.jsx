
import { useLang } from '../context/LangContext'
import s from './OperatorCard.module.css'

const OP_DATA = {
  bell: {
    badge: 'B', color: 'var(--bell)', gradClass: 'bell',
    name: 'Bell Canada', type: 'BCE Inc. — TSX: BCE',
    metrics: [['~21M', 'statSubs'], ['23,1 G$', 'statRev'], ['−6 200', 'statJobs'], ['37,8%', 'statMkt']],
    filiales: ['Bell Aliant', 'Bell MTS', 'Virgin Plus', 'Lucky Mobile', 'Northwestel', 'Bell Media'],
    statusKey: 'bellStatus', warn: true
  },
  rogers: {
    badge: 'R', color: 'var(--rogers)', gradClass: 'rogers',
    name: 'Rogers Communications', type: 'TSX: RCI.B',
    metrics: [['~25M', 'statSubs'], ['20,4 G$', 'statRev'], ['72%', 'stat5g'], ['33,2%', 'statMkt']],
    filiales: ['Fido', 'Chatr', 'Freedom Mobile', 'Rogers Media', 'Sportsnet'],
    statusKey: 'rogersStatus', warn: false
  },
  telus: {
    badge: 'T', color: 'var(--telus)', gradClass: 'telus',
    name: 'Telus Corporation', type: 'TSX: T',
    metrics: [['~18M', 'statSubs'], ['19,7 G$', 'statRev'], ['68%', 'stat5g'], ['29,0%', 'statMkt']],
    filiales: ['Koodo', 'Public Mobile', 'Telus Health', 'Telus Agri.', 'Telesat'],
    statusKey: 'telusStatus', warn: false
  }
}

const METRIC_LABELS = {
  fr: { statSubs: 'Abonnés', statRev: 'Revenus', statJobs: 'Postes supp.', statMkt: 'Part marché', stat5g: 'Couverture 5G' },
  en: { statSubs: 'Subscribers', statRev: 'Revenue', statJobs: 'Jobs cut', statMkt: 'Market share', stat5g: '5G coverage' }
}

export default function OperatorCard({ opKey }) {
  const { lang, t } = useLang()
  const op = OP_DATA[opKey]
  if (!op) return null
  const mlabels = METRIC_LABELS[lang]

  return (
    <article className={`${s.card} ${s[op.gradClass]}`}>
      <div className={s.logo}>
        <div className={s.badge} style={{ background: op.color }}>{op.badge}</div>
        <div>
          <div className={s.name}>{op.name}</div>
          <div className={s.type}>{op.type}</div>
        </div>
      </div>
      <div className={s.metrics}>
        {op.metrics.map(([val, key]) => (
          <div key={key} className={s.metric}>
            <span className={s.metVal}>{val}</span>
            <span className={s.metLabel}>{mlabels[key]}</span>
          </div>
        ))}
      </div>
      <div className={s.filiales}>
        <div className={s.filTitle}>{t.filsLabel}</div>
        <div className={s.chips}>
          {op.filiales.map(f => <span key={f} className={s.chip}>{f}</span>)}
        </div>
      </div>
      <div className={s.status}>
        <span className={`${s.dot} ${op.warn ? s.warn : ''}`} />
        {t[op.statusKey]}
      </div>
    </article>
  )
}
