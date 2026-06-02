
import { useState, useEffect } from 'react'
import { useLang } from '../context/LangContext'
import BalanceScale from './BalanceScale'
import s from './Masthead.module.css'

export default function Masthead() {
  const { lang, setLang, t } = useLang()
  const [time, setTime] = useState('')

  useEffect(() => {
    const tick = () => setTime(new Date().toLocaleTimeString(lang === 'fr' ? 'fr-CA' : 'en-CA', { hour: '2-digit', minute: '2-digit' }))
    tick()
    const id = setInterval(tick, 30000)
    return () => clearInterval(id)
  }, [lang])

  const navItems = [
    [t.navOperators, '#operateurs'], [t.navComparator, '#comparateur'],
    [t.navNews, '#actualites'], [t.navTech, '#technologies'],
    [t.navRegulation, '#reglementation'], [t.navReports, '#reports'],
  ]

  return (
    <>
      <div className={s.langBar}>
        <div className={s.langInner}>
          <span className={s.langLabel}>Langue / Language</span>
          <button className={`${s.langBtn} ${lang === 'fr' ? s.active : ''}`} onClick={() => setLang('fr')}>🇨🇦 FR</button>
          <button className={`${s.langBtn} ${lang === 'en' ? s.active : ''}`} onClick={() => setLang('en')}>🇨🇦 EN</button>
        </div>
      </div>
      <header className={s.masthead}>
        <div className={s.inner}>
          <a href="#" className={s.logo}>
            <BalanceScale size={28} />
            <div>
              <span className={s.title}>{t.siteTitle}</span>
              <span className={s.sub}>{t.siteSub}</span>
            </div>
          </a>
          <nav className={s.nav}>
            {navItems.map(([label, href]) => (
              <a key={href} href={href} className={s.navLink}>{label}</a>
            ))}
          </nav>
          <div className={s.right}>
            <span className={s.liveDot} />
            <span className={s.liveLabel}>{lang === 'fr' ? 'En ligne' : 'Online'}</span>
            <span className={s.time}>{time}</span>
          </div>
        </div>
      </header>
    </>
  )
}
