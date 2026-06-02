
import { useState, useCallback } from 'react'

const CONTEXT_FR = `CONTEXTE SECTEUR (mai 2026):
Bell Canada (BCE): restructuration 6200 postes complétée, revenus 23.1G$, part marché 37.8%, exposition élevée CRTC 2026-43
Rogers Communications: acquisition Shaw/Freedom (26G$) complétée, 5G-Advanced 72% population, revenus 20.4G$, 33.2% marché
Telus Corporation: Telesat Lightspeed (LEO, lancement T4 2026), Telus Health 60M+ dossiers, revenus 19.7G$, 29% marché
CRTC Politique 2026-43: interdiction frais changement forfait en vigueur depuis 1er mai 2026
Videotron (Québecor): expansion nationale, licences spectre 3 nouvelles provinces (780M$)
Freedom Mobile: forfait illimité 5G à 45$/mois lancé`

const CONTEXT_EN = `CURRENT SECTOR CONTEXT (May 2026):
Bell Canada (BCE): 6,200-job restructuring complete, revenue $23.1B, market share 37.8%, high CRTC 2026-43 exposure
Rogers Communications: Shaw/Freedom acquisition ($26B) complete, 5G-Advanced 72% population, revenue $20.4B, 33.2% market
Telus Corporation: Telesat Lightspeed (LEO, Q4 2026 launch), Telus Health 60M+ records, revenue $19.7B, 29% market
CRTC Policy 2026-43: ban on plan-change fees in effect since May 1, 2026
Videotron (Québecor): national expansion, spectrum licences 3 new provinces ($780M)
Freedom Mobile: unlimited 5G plan at $45/month launched`

function buildPrompt(lang, config) {
  const isFr = lang === 'fr'
  const langInstr = isFr ? 'Réponds UNIQUEMENT en français canadien professionnel.' : 'Reply ONLY in professional Canadian English.'
  const context = isFr ? CONTEXT_FR : CONTEXT_EN
  const date = new Date().toLocaleDateString(isFr ? 'fr-CA' : 'en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })

  const depthMap = {
    executif: isFr ? '300-400 mots, 3-4 sections, résumé exécutif concis.' : '300-400 words, 3-4 sections, concise executive summary.',
    standard: isFr ? '600-900 mots, 5-7 sections, analyse narrative complète.' : '600-900 words, 5-7 sections, complete narrative analysis.',
    approfondi: isFr ? '1000-1400 mots, 8-10 sections, analyse approfondie avec recommandations.' : '1000-1400 words, 8-10 sections, in-depth with recommendations.'
  }
  const toneMap = {
    strategique: isFr ? 'Analytique et stratégique, orienté implications business.' : 'Analytical and strategic, focused on business implications.',
    neutre: isFr ? 'Neutre, factuel et objectif.' : 'Neutral, factual and objective.',
    corporatif: isFr ? 'Professionnel B2B, adapté aux gestionnaires de comptes corporatifs.' : 'Professional B2B, suited to corporate account managers.'
  }

  const ops = config.operators || ['bell', 'rogers', 'telus']
  const opNames = { bell: 'Bell Canada & filiales', rogers: 'Rogers & Freedom Mobile', telus: 'Telus & Koodo', other: 'Videotron, SaskTel, Eastlink' }
  const opsStr = ops.map(o => opNames[o] || o).join(', ')

  return `${langInstr}

Tu es un analyste expert du secteur des télécommunications canadien.
Date: ${date} | Opérateurs: ${opsStr}
${depthMap[config.depth] || depthMap.standard}
Ton: ${toneMap[config.tone] || toneMap.strategique}
${context}

Génère un rapport structuré avec ces sections (utilise ### pour les titres, #### pour les sous-titres, ** pour le gras, - pour les listes):
### ${isFr ? 'Faits saillants de la semaine' : "Week's highlights"}
### Bell Canada — ${isFr ? 'Analyse' : 'Analysis'}
### Rogers Communications — ${isFr ? 'Analyse' : 'Analysis'}
### Telus Corporation — ${isFr ? 'Analyse' : 'Analysis'}
### ${isFr ? 'Réglementation CRTC' : 'CRTC Regulation'}
### ${isFr ? 'Technologies & Innovation' : 'Technology & Innovation'}
### ${isFr ? 'Points d\'action & Opportunités' : 'Action points & Opportunities'}

Termine avec 3-5 recommandations concrètes pour les gestionnaires de comptes corporatifs Rogers.
N'ajoute pas de préambule. Commence directement par le rapport.`
}

export function useReport() {
  const [text, setText] = useState('')
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [history, setHistory] = useState([])

  const generate = useCallback(async (lang, config) => {
    setLoading(true)
    setError(null)
    setText('')
    try {
      const prompt = buildPrompt(lang, config)
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 2000,
          messages: [{ role: 'user', content: prompt }]
        })
      })
      const data = await response.json()
      const result = data.content?.filter(b => b.type === 'text').map(b => b.text).join('') || ''
      if (!result) throw new Error('Empty response')
      setText(result)
      const entry = {
        id: Date.now(),
        lang,
        config,
        text: result,
        date: new Date().toLocaleDateString(lang === 'fr' ? 'fr-CA' : 'en-CA', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
      }
      setHistory(h => [entry, ...h].slice(0, 10))
      return result
    } catch (e) {
      setError(e.message)
      return null
    } finally {
      setLoading(false)
    }
  }, [])

  const copyText = useCallback(() => {
    if (text) navigator.clipboard.writeText(text)
  }, [text])

  const downloadText = useCallback((lang) => {
    if (!text) return
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `telecom-digest-${new Date().toISOString().slice(0,10)}-${lang}.txt`
    a.click()
    URL.revokeObjectURL(url)
  }, [text])

  return { text, loading, error, history, generate, copyText, downloadText, clear: () => setText('') }
}
