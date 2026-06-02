
import { useState } from 'react'
import { useLang } from '../context/LangContext'
import { useReport } from '../hooks/useReport'
import s from './ReportEngine.module.css'

const OP_OPTIONS = ['bell', 'rogers', 'telus', 'other']

function renderMd(text) {
  return text
    .replace(/^### (.+)$/gm, '<h3>$1</h3>')
    .replace(/^#### (.+)$/gm, '<h4>$1</h4>')
    .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
    .replace(/^- (.+)$/gm, '<li>$1</li>')
    .replace(/(<li>.*<\/li>\n?)+/g, m => `<ul>${m}</ul>`)
    .replace(/\n\n/g, '</p><p>')
    .replace(/^(?!<[hul])(.+)$/gm, m => m.trim() && !m.startsWith('<') ? `<p>${m}</p>` : m)
}

export default function ReportEngine() {
  const { lang, t } = useLang()
  const { text, loading, error, history, generate, copyText, downloadText, clear } = useReport()
  const [copied, setCopied] = useState(false)
  const [config, setConfig] = useState({
    type: 'digest_complet', depth: 'standard', tone: 'strategique',
    operators: ['bell', 'rogers', 'telus']
  })

  const today = new Date()
  const dow = today.getDay()
  const dayNames = [t.dayMon, t.dayWed, t.dayFri]
  const pubDows = [1, 3, 5]
  let nextIdx = pubDows.findIndex(d => d > dow)
  if (nextIdx === -1) nextIdx = 0

  function toggleOp(op) {
    setConfig(c => ({
      ...c,
      operators: c.operators.includes(op)
        ? c.operators.filter(o => o !== op)
        : [...c.operators, op]
    }))
  }

  async function handleGenerate() {
    if (config.operators.length === 0) return
    await generate(lang, config)
  }

  async function handleCopy() {
    copyText()
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  const opLabels = lang === 'fr'
    ? { bell: 'Bell & filiales', rogers: 'Rogers & Freedom', telus: 'Telus & Koodo', other: 'Videotron, SaskTel' }
    : { bell: 'Bell & subsidiaries', rogers: 'Rogers & Freedom', telus: 'Telus & Koodo', other: 'Videotron, SaskTel' }

  return (
    <section className={s.section} id="reports">
      <div className={s.header}>
        <div>
          <p className={s.label}>{t.engLabel}</p>
          <h2 className={s.title}>{t.engTitle}</h2>
          <p className={s.desc}>{t.engDesc}</p>
        </div>
        <div className={s.schedule}>
          <div className={s.schTitle}>{lang === 'fr' ? 'CALENDRIER' : 'SCHEDULE'}</div>
          <div className={s.schDays}>
            {dayNames.map((d, i) => (
              <div key={d} className={`${s.schDay} ${i === nextIdx ? s.next : ''}`}>
                <span className={s.schDayName}>{d}</span>
                <span className={s.schTime}>8h00</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={s.config}>
        <div className={s.cfgGroup}>
          <label className={s.cfgLabel}>{t.cfgType}</label>
          <select className={s.cfgSelect} value={config.type} onChange={e => setConfig(c => ({ ...c, type: e.target.value }))}>
            {Object.entries(t.reportTypes).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
        <div className={s.cfgGroup}>
          <label className={s.cfgLabel}>{t.cfgOps}</label>
          <div className={s.opChecks}>
            {OP_OPTIONS.map(op => (
              <label key={op} className={s.opCheck}>
                <input type="checkbox" checked={config.operators.includes(op)} onChange={() => toggleOp(op)} />
                {opLabels[op]}
              </label>
            ))}
          </div>
        </div>
        <div className={s.cfgGroup}>
          <label className={s.cfgLabel}>{t.cfgDepth}</label>
          <select className={s.cfgSelect} value={config.depth} onChange={e => setConfig(c => ({ ...c, depth: e.target.value }))}>
            {Object.entries(t.reportDepths).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
          <label className={s.cfgLabel} style={{ marginTop: '8px' }}>{t.cfgTone}</label>
          <select className={s.cfgSelect} value={config.tone} onChange={e => setConfig(c => ({ ...c, tone: e.target.value }))}>
            {Object.entries(t.reportTones).map(([k, v]) => <option key={k} value={k}>{v}</option>)}
          </select>
        </div>
      </div>

      <div className={s.actions}>
        <button className={s.genBtn} onClick={handleGenerate} disabled={loading}>
          {loading ? <><span className="spinner" />{t.genLoading}</> : <>⚡ {t.genBtn}</>}
        </button>
        {text && (
          <>
            <button className={s.secBtn} onClick={handleCopy}>{copied ? '✓' : t.copyBtn}</button>
            <button className={s.secBtn} onClick={() => downloadText(lang)}>{t.dlBtn}</button>
            <button className={s.secBtn} onClick={clear}>{t.newBtn}</button>
          </>
        )}
      </div>

      <div className={`${s.output} ${loading ? s.loading : ''}`}>
        {!text && !loading && !error && (
          <div className={s.placeholder}>
            <span className={s.placeholderIcon}>⚡</span>
            <p>{t.genPlaceholder}</p>
          </div>
        )}
        {error && <p className={s.error}>✗ {error}</p>}
        {text && (
          <div className={s.reportBody} dangerouslySetInnerHTML={{ __html: renderMd(text) }} />
        )}
      </div>

      {history.length > 0 && (
        <div className={s.history}>
          <div className={s.histTitle}>{t.histTitle}</div>
          {history.map((h, i) => (
            <div key={h.id} className={s.histItem}>
              <span className={s.histDot} style={{ background: ['#60a5fa','#34d399','#f472b6','#fb923c','#a78bfa'][i % 5] }} />
              <span className={s.histText}>{t.reportTypes[h.config.type]}</span>
              <span className={s.histDate}>{h.date}</span>
              <span className={s.histLang}>{h.lang.toUpperCase()}</span>
            </div>
          ))}
        </div>
      )}
    </section>
  )
}
