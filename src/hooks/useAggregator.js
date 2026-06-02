
import { useState, useCallback } from 'react'

function buildAggregatorPrompt(lang) {
  const isFr = lang === 'fr'
  const date = new Date().toLocaleDateString(isFr ? 'fr-CA' : 'en-CA', { year: 'numeric', month: 'long', day: 'numeric' })
  const langInstr = isFr ? 'Réponds UNIQUEMENT en français canadien.' : 'Reply ONLY in Canadian English.'
  return `${langInstr}

Tu es un analyste de veille télécoms canadien. Date: ${date}
Trouve les 10 actualités récentes les plus importantes sur les télécommunications au Canada.
Cherche sur: Bell Canada, Rogers Communications, Telus Corporation, CRTC, ISDE Canada, Freedom Mobile, Videotron, SaskTel.

Réponds UNIQUEMENT avec un objet JSON valide (sans backticks, sans texte avant/après):
{
  "articles": [
    {
      "id": 1,
      "operator": "bell|rogers|telus|crtc|freedom|video|general",
      "category": "reglementation|technologie|ma|emploi|marche|general",
      "title": "Titre de l'article",
      "summary": "Résumé factuel de 2-3 phrases.",
      "source": "Nom de la source",
      "date": "Date (ex: 14 mai 2026)",
      "relevance": 85,
      "url": "#"
    }
  ],
  "fetchDate": "${date}",
  "totalSources": 6
}`
}

export function useAggregator() {
  const [articles, setArticles] = useState([])
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [lastFetch, setLastFetch] = useState(null)

  const fetch_ = useCallback(async (lang) => {
    setLoading(true)
    setError(null)
    try {
      const prompt = buildAggregatorPrompt(lang)
      const response = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 3000,
          tools: [{ type: 'web_search_20250305', name: 'web_search' }],
          messages: [{ role: 'user', content: prompt }]
        })
      })
      const data = await response.json()
      const text = data.content?.filter(b => b.type === 'text').map(b => b.text).join('') || ''
      const match = text.match(/\{[\s\S]*\}/)
      if (!match) throw new Error('No JSON in response')
      const parsed = JSON.parse(match[0])
      setArticles(parsed.articles || [])
      setLastFetch(new Date())
    } catch (e) {
      setError(e.message)
    } finally {
      setLoading(false)
    }
  }, [])

  return { articles, loading, error, lastFetch, fetch: fetch_ }
}
