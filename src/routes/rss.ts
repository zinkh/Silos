import { Hono } from 'hono'

const rssRouter = new Hono()

// ==================== TYPES ====================
export interface RssSource {
  id: string
  name: string
  url: string
  category: 'boamp' | 'ted' | 'marches-publics' | 'region' | 'collectivite' | 'autre'
  description: string
  active: boolean
  keywords: string[]
  lastFetched: string
  createdAt: string
}

export interface RssItem {
  id: string
  sourceId: string
  sourceName: string
  title: string
  link: string
  description: string
  pubDate: string
  category: string
  location: string
  budget: string
  deadline: string
  reference: string
  raw: string
}

// ==================== IN-MEMORY STORE ====================
let rssSources: RssSource[] = [
  {
    id: 'rss1',
    name: 'BOAMP - Avis de marchés (via proxy)',
    url: 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.boamp.fr%2Favis%2Fflux-rss%2Favis-de-marche',
    category: 'boamp',
    description: 'Bulletin Officiel des Annonces des Marchés Publics — Avis de marchés architecture & ingénierie',
    active: true,
    keywords: ['architecture', 'maîtrise oeuvre', 'MOE', 'architecte', 'paysage'],
    lastFetched: '',
    createdAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 'rss2',
    name: 'TED — Marchés européens Architecture',
    url: 'https://api.allorigins.win/raw?url=https%3A%2F%2Fted.europa.eu%2Fapi%2Fv3.0%2Fnotices%2Fsearch%3Fq%3Darchitecture%26fields%3DNOTICE_DATE%2CTITLE%2CBUYER_NAME%2CVALUE%26pageSize%3D25%26sortField%3DNOTICE_DATE%26scope%3D3%26facets%3D%26paginationMode%3DPAGE%26page%3D1%26onlyLatestVersions%3Dtrue%26format%3DRSS',
    category: 'ted',
    description: 'Journal officiel de l\'UE — Appels d\'offres européens en architecture et ingénierie',
    active: true,
    keywords: ['architecture', 'ingénierie'],
    lastFetched: '',
    createdAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 'rss3',
    name: 'Achat Public — Marchés MOE',
    url: 'https://api.allorigins.win/raw?url=https%3A%2F%2Fwww.achatpublic.com%2Fsdm%2Frss%2Frss_avis.php%3Ftype_avis%3DMOE',
    category: 'marches-publics',
    description: 'Plateforme nationale — Missions de maîtrise d\'oeuvre',
    active: false,
    keywords: ['maîtrise oeuvre', 'étude', 'conception'],
    lastFetched: '',
    createdAt: '2026-01-01T00:00:00Z'
  },
  {
    id: 'rss4',
    name: 'Demo — NYT Technology (test)',
    url: 'https://rss.nytimes.com/services/xml/rss/nyt/Technology.xml',
    category: 'autre',
    description: 'Source de démonstration — Flux RSS fonctionnel pour tester le système',
    active: true,
    keywords: [],
    lastFetched: '',
    createdAt: '2026-01-01T00:00:00Z'
  }
]

// ==================== RSS PARSER (Pure JS, no dependencies) ====================

function extractTagContent(xml: string, tag: string): string {
  // Handle CDATA
  const cdataRe = new RegExp(`<${tag}[^>]*><!\\[CDATA\\[([\\s\\S]*?)\\]\\]></${tag}>`, 'i')
  const cdataMatch = xml.match(cdataRe)
  if (cdataMatch) return cdataMatch[1].trim()

  // Handle regular tag
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'i')
  const match = xml.match(re)
  if (match) return match[1].replace(/<[^>]+>/g, '').trim()

  // Self-closing or attribute-based
  const attrRe = new RegExp(`<${tag}[^>]*\\s(?:href|url)="([^"]+)"`, 'i')
  const attrMatch = xml.match(attrRe)
  if (attrMatch) return attrMatch[1]

  return ''
}

function extractAllTags(xml: string, tag: string): string[] {
  const re = new RegExp(`<${tag}[^>]*>([\\s\\S]*?)</${tag}>`, 'gi')
  const results: string[] = []
  let match
  while ((match = re.exec(xml)) !== null) {
    results.push(match[1].replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, '$1').trim())
  }
  return results
}

function splitItems(xml: string): string[] {
  // Try <item> first, then <entry>
  const itemRe = /<item[\s>]([\s\S]*?)<\/item>/gi
  const items: string[] = []
  let m
  while ((m = itemRe.exec(xml)) !== null) {
    items.push(m[1])
  }
  if (items.length > 0) return items

  const entryRe = /<entry[\s>]([\s\S]*?)<\/entry>/gi
  while ((m = entryRe.exec(xml)) !== null) {
    items.push(m[1])
  }
  return items
}

function parseBudgetFromText(text: string): string {
  const moneyRe = /(\d[\d\s]*(?:[,.]\d+)?)\s*(?:€|EUR|euros?)/gi
  const m = text.match(moneyRe)
  return m ? m[0].trim() : ''
}

function parseDeadlineFromText(text: string): string {
  // Look for date patterns dd/mm/yyyy or yyyy-mm-dd
  const dateRe = /(?:date|délai|limite|remise|dépôt)[^:]*:\s*([\d\/\-]{8,10})/i
  const m = text.match(dateRe)
  if (m) return m[1]
  // ISO date
  const isoRe = /(\d{4}-\d{2}-\d{2}T\d{2}:\d{2})/
  const m2 = text.match(isoRe)
  return m2 ? m2[1].substring(0, 10) : ''
}

function parseLocationFromText(text: string): string {
  // French departments / common patterns
  const locRe = /(?:lieu|département|commune|ville|région|localisation)[^:]*:\s*([^\n<,;]{3,50})/i
  const m = text.match(locRe)
  if (m) return m[1].trim()
  const cpRe = /\b(0[1-9]|[1-8]\d|9[0-5]|97[1-6])\d{3}\b/
  const m2 = text.match(cpRe)
  return m2 ? `Code postal ${m2[0]}` : ''
}

function parseReferenceFromText(text: string): string {
  const refRe = /(?:référence|ref\.?|n°\s*marché)[^:]*:?\s*([A-Z0-9\-\/]{4,30})/i
  const m = text.match(refRe)
  return m ? m[1].trim() : ''
}

function cleanHtml(s: string): string {
  return s
    .replace(/<[^>]+>/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&apos;/g, "'")
    .replace(/&#\d+;/g, '')
    .replace(/&nbsp;/g, ' ')
    .replace(/\s{2,}/g, ' ')
    .trim()
}

function parseRssXml(xml: string, source: RssSource): RssItem[] {
  const itemsXml = splitItems(xml)
  const items: RssItem[] = []

  for (let i = 0; i < Math.min(itemsXml.length, 30); i++) {
    const itemXml = itemsXml[i]

    // Extract title
    const title = cleanHtml(extractTagContent(itemXml, 'title'))
    if (!title) continue

    // Extract link
    let link = cleanHtml(extractTagContent(itemXml, 'link'))
    if (!link) {
      const linkAttr = itemXml.match(/<link[^>]+href="([^"]+)"/i)
      if (linkAttr) link = linkAttr[1]
    }

    // Extract description / summary / content
    let desc = cleanHtml(
      extractTagContent(itemXml, 'description') ||
      extractTagContent(itemXml, 'summary') ||
      extractTagContent(itemXml, 'content')
    )

    // Extract publication date
    const pubDateRaw =
      extractTagContent(itemXml, 'pubDate') ||
      extractTagContent(itemXml, 'published') ||
      extractTagContent(itemXml, 'updated') ||
      extractTagContent(itemXml, 'dc:date')
    let pubDate = ''
    if (pubDateRaw) {
      try { pubDate = new Date(pubDateRaw).toISOString() } catch { pubDate = pubDateRaw }
    }

    // Extract category
    const category = cleanHtml(
      extractTagContent(itemXml, 'category') ||
      extractTagContent(itemXml, 'dc:subject') ||
      ''
    )

    // Extract extras from combined text
    const fullText = title + ' ' + desc
    const budget = parseBudgetFromText(fullText)
    const deadline = parseDeadlineFromText(fullText)
    const location = parseLocationFromText(fullText)
    const reference = parseReferenceFromText(fullText)

    // Unique ID based on link or title hash
    const idBase = link || title
    let hash = 0
    for (let j = 0; j < idBase.length; j++) {
      hash = ((hash << 5) - hash + idBase.charCodeAt(j)) | 0
    }
    const id = `rss_${source.id}_${Math.abs(hash).toString(36)}`

    items.push({
      id,
      sourceId: source.id,
      sourceName: source.name,
      title: title.substring(0, 250),
      link,
      description: desc.substring(0, 800),
      pubDate,
      category,
      location,
      budget,
      deadline,
      reference,
      raw: ''
    })
  }

  return items
}

// ==================== PROXY FETCH with CORS bypass ====================

async function fetchRssWithProxy(url: string): Promise<string> {
  // Primary attempt: direct fetch with headers
  const res = await fetch(url, {
    headers: {
      'User-Agent': 'ArchiManager/1.0 RSS Reader (architecture office management)',
      'Accept': 'application/rss+xml, application/xml, text/xml, application/atom+xml, */*',
      'Accept-Language': 'fr-FR,fr;q=0.9,en;q=0.8',
      'Cache-Control': 'no-cache'
    },
    redirect: 'follow'
  })

  if (!res.ok) {
    throw new Error(`HTTP ${res.status}: ${res.statusText}`)
  }

  const contentType = res.headers.get('content-type') || ''
  // Check if response looks like XML/RSS
  if (
    !contentType.includes('xml') &&
    !contentType.includes('rss') &&
    !contentType.includes('atom') &&
    !contentType.includes('text')
  ) {
    throw new Error(`Unexpected content type: ${contentType}`)
  }

  return await res.text()
}

// ==================== RSS SOURCES CRUD ====================

rssRouter.get('/sources', (c) => {
  return c.json({ data: rssSources, total: rssSources.length })
})

rssRouter.get('/sources/:id', (c) => {
  const src = rssSources.find(s => s.id === c.req.param('id'))
  if (!src) return c.json({ error: 'Source not found' }, 404)
  return c.json({ data: src })
})

rssRouter.post('/sources', async (c) => {
  const body = await c.req.json() as Omit<RssSource, 'id' | 'lastFetched' | 'createdAt'>
  const newSrc: RssSource = {
    ...body,
    id: `rss${Date.now()}`,
    keywords: body.keywords || [],
    active: body.active ?? true,
    lastFetched: '',
    createdAt: new Date().toISOString()
  }
  rssSources.push(newSrc)
  return c.json({ data: newSrc }, 201)
})

rssRouter.put('/sources/:id', async (c) => {
  const idx = rssSources.findIndex(s => s.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Source not found' }, 404)
  const body = await c.req.json()
  rssSources[idx] = { ...rssSources[idx], ...body }
  return c.json({ data: rssSources[idx] })
})

rssRouter.delete('/sources/:id', (c) => {
  const idx = rssSources.findIndex(s => s.id === c.req.param('id'))
  if (idx === -1) return c.json({ error: 'Source not found' }, 404)
  rssSources.splice(idx, 1)
  return c.json({ success: true })
})

// ==================== FETCH & PARSE SINGLE SOURCE ====================

rssRouter.get('/fetch/:id', async (c) => {
  const src = rssSources.find(s => s.id === c.req.param('id'))
  if (!src) return c.json({ error: 'Source not found' }, 404)
  if (!src.active) return c.json({ error: 'Source is disabled' }, 400)

  try {
    const xml = await fetchRssWithProxy(src.url)
    const items = parseRssXml(xml, src)

    // Update lastFetched
    const idx = rssSources.findIndex(s => s.id === src.id)
    if (idx !== -1) rssSources[idx].lastFetched = new Date().toISOString()

    // Apply keyword filter if configured
    let filtered = items
    if (src.keywords && src.keywords.length > 0) {
      filtered = items.filter(item => {
        const text = (item.title + ' ' + item.description).toLowerCase()
        return src.keywords.some(kw => text.includes(kw.toLowerCase()))
      })
    }

    return c.json({
      data: filtered,
      total: filtered.length,
      totalUnfiltered: items.length,
      source: src.name,
      fetchedAt: new Date().toISOString()
    })
  } catch (err: any) {
    return c.json({
      error: `Échec de la récupération: ${err.message}`,
      data: [],
      total: 0,
      source: src.name,
      fetchedAt: new Date().toISOString()
    }, 502)
  }
})

// ==================== FETCH ALL ACTIVE SOURCES ====================

rssRouter.get('/feed', async (c) => {
  const activeSources = rssSources.filter(s => s.active)
  if (activeSources.length === 0) {
    return c.json({ data: [], total: 0, sources: [], errors: [] })
  }

  const results = await Promise.allSettled(
    activeSources.map(async (src) => {
      const xml = await fetchRssWithProxy(src.url)
      const items = parseRssXml(xml, src)
      // Update lastFetched
      const idx = rssSources.findIndex(s => s.id === src.id)
      if (idx !== -1) rssSources[idx].lastFetched = new Date().toISOString()

      // Apply keyword filter
      let filtered = items
      if (src.keywords && src.keywords.length > 0) {
        filtered = items.filter(item => {
          const text = (item.title + ' ' + item.description).toLowerCase()
          return src.keywords.some(kw => text.includes(kw.toLowerCase()))
        })
      }
      return { source: src, items: filtered }
    })
  )

  const allItems: RssItem[] = []
  const errors: { source: string; error: string }[] = []

  for (let i = 0; i < results.length; i++) {
    const r = results[i]
    if (r.status === 'fulfilled') {
      allItems.push(...r.value.items)
    } else {
      errors.push({
        source: activeSources[i].name,
        error: r.reason?.message || 'Erreur inconnue'
      })
    }
  }

  // Sort by date desc
  allItems.sort((a, b) => {
    if (!a.pubDate) return 1
    if (!b.pubDate) return -1
    return new Date(b.pubDate).getTime() - new Date(a.pubDate).getTime()
  })

  return c.json({
    data: allItems,
    total: allItems.length,
    sources: activeSources.map(s => ({ id: s.id, name: s.name, lastFetched: s.lastFetched })),
    errors,
    fetchedAt: new Date().toISOString()
  })
})

// ==================== TEST SOURCE URL ====================

rssRouter.post('/test', async (c) => {
  const { url } = await c.req.json() as { url: string }
  if (!url) return c.json({ error: 'URL requise' }, 400)

  try {
    const xml = await fetchRssWithProxy(url)
    const tempSrc: RssSource = {
      id: 'test', name: 'Test', url, category: 'autre',
      description: '', active: true, keywords: [],
      lastFetched: '', createdAt: ''
    }
    const items = parseRssXml(xml, tempSrc)

    // Extract feed title
    const feedTitle = extractTagContent(xml, 'title')

    return c.json({
      valid: true,
      feedTitle: cleanHtml(feedTitle),
      itemCount: items.length,
      preview: items.slice(0, 3).map(i => ({ title: i.title, pubDate: i.pubDate, link: i.link }))
    })
  } catch (err: any) {
    return c.json({
      valid: false,
      error: err.message,
      itemCount: 0,
      preview: []
    })
  }
})

// ==================== PROXY RSS via allorigins (fallback) ====================

rssRouter.get('/proxy', async (c) => {
  const url = c.req.query('url')
  if (!url) return c.json({ error: 'URL requise' }, 400)

  const src = rssSources.find(s => s.url === url) || {
    id: 'proxy', name: 'Proxy', url, category: 'autre' as const,
    description: '', active: true, keywords: [], lastFetched: '', createdAt: ''
  }

  // Try allorigins.win as CORS proxy fallback
  const proxyUrl = `https://api.allorigins.win/raw?url=${encodeURIComponent(url)}`
  try {
    const res = await fetch(proxyUrl, {
      headers: { 'User-Agent': 'ArchiManager/1.0' }
    })
    if (!res.ok) throw new Error(`Proxy HTTP ${res.status}`)
    const xml = await res.text()
    const items = parseRssXml(xml, src)
    return c.json({ data: items, total: items.length, via: 'proxy' })
  } catch (err: any) {
    return c.json({ error: err.message, data: [], total: 0 }, 502)
  }
})

export default rssRouter
