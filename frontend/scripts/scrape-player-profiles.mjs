import fs from 'node:fs/promises'
import path from 'node:path'

const dataDir = path.resolve('frontend/data')
const rosterFiles = (await fs.readdir(dataDir))
  .filter((file) => /^lck-rosters-\d{4}\.json$/.test(file))
  .sort()

const players = new Map()
for (const file of rosterFiles) {
  const roster = JSON.parse(await fs.readFile(path.join(dataDir, file), 'utf8'))
  for (const team of roster.teams ?? []) {
    for (const player of team.players ?? []) {
      const name = player.name?.trim()
      if (!name || /^free agent$/i.test(name)) continue
      const key = name.toLocaleLowerCase()
      if (!players.has(key)) players.set(key, { name, koreanName: player.koreanName ?? '' })
    }
  }
}

const generatedFile = path.resolve('frontend/src/data/playerProfileLinks.auto.ts')
let previousResults = []
try {
  const previousSource = await fs.readFile(generatedFile, 'utf8')
  const previousJson = previousSource.match(/export const scrapedPlayerProfiles = ([\s\S]*) as const\s*$/)?.[1]
  if (previousJson) previousResults = JSON.parse(previousJson)
} catch {}

const decode = (s) => s
  .replace(/&amp;/g, '&').replace(/&#39;|&#x27;/gi, "'").replace(/&quot;/g, '"')
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&#(\d+);/g, (_, n) => String.fromCodePoint(Number(n)))
  .replace(/&#x([\da-f]+);/gi, (_, n) => String.fromCodePoint(parseInt(n, 16)))

function playerLinks(html) {
  const idMatch = /<strong\b[^>]*>\s*ID\s*<\/strong>/i.exec(html)
  const idAt = idMatch?.index ?? -1
  let game = null
  let directLolPs = null
  if (idAt >= 0) {
    const rowStart = html.lastIndexOf('<tr', idAt)
    const rowEnd = html.indexOf('</tr>', idAt)
    const row = html.slice(rowStart, rowEnd + 5)
    directLolPs = [...row.matchAll(/<a\b[^>]*href=['"](https?:\/\/[^'"]*lol\.ps\/[^'"]+)['"]/gi)]
      .map((match) => decode(match[1]).replace(/&amp;/g, '&'))[0] ?? null
    const cell = row.slice(row.indexOf('</td>') + 5)
    const accountRows = cell.split(/<br\s*\/?\s*>/i)
    for (const accountRow of accountRows) {
      const accountMarkup = accountRow
        .replace(/<a\b[^>]*class=['"][^'"]*(?:wikiFootnote|wiki external)[^'"]*['"][\s\S]*?<\/a>/gi, ' ')
        .replace(/<span\b[^>]*class=['"][^'"]*target[^'"]*['"][\s\S]*?<\/span>/gi, ' ')
      const text = decode(accountMarkup.replace(/<[^>]*>/g, ' ')).replace(/\[\d+\]/g, '').replace(/\s+/g, ' ').trim()
      const account = text.match(/^(.+?)\s+#\s*(.+)$/)
      if (!account) continue
      const gameName = account[1].replace(/\s+/g, ' ').trim()
      const tag = account[2].replace(/\s+/g, ' ').replace(/\s+#.*$/, '').trim()
      if (gameName && tag && gameName.length < 60 && tag.length < 20 && !/계정 목록/i.test(gameName)) {
        game = { title: `${gameName} #${tag}`, href: directLolPs ?? `https://lol.ps/summoner/${encodeURIComponent(gameName)}_${encodeURIComponent(tag)}?region=kr` }
        break
      }
    }
  }

  // Player profile links are grouped near the top of the page. Ignore article body links.
  const header = html.slice(0, 120_000)
  const rows = [...header.matchAll(/<tr\b[^>]*>[\s\S]*?<\/tr>/gi)].map((m) => m[0])
  // The icon strip in the player infobox groups personal outbound links.
  const socialRow = rows.find((row) => /<img\b[^>]*alt=['"][^'"]*(?:인스타그램|Instagram|유튜브|YouTube|치지직|SOOP|트위치|Twitch|X\.svg|트위터)/i.test(row)) ?? ''
  const infoboxHrefs = [...socialRow.matchAll(/<a\b[^>]*href=['"](https?:\/\/[^'"]+)['"][^>]*>/gi)]
    .map((match) => decode(match[1]).replace(/&amp;/g, '&'))
  // Include direct account-homepage URLs outside the icon strip too; discard posts and articles.
  const pageHrefs = [...html.matchAll(/<a\b[^>]*href=['"](https?:\/\/[^'"]+)['"][^>]*>/gi)]
    .map((match) => decode(match[1]).replace(/&amp;/g, '&'))
  const isDirectProfile = (url) =>
    /^https?:\/\/(?:www\.)?instagram\.com\/(?!p\/|reel\/|stories\/|explore\/|accounts\/)[^/?#]+\/?(?:\?.*)?$/i.test(url) ||
    /^https?:\/\/(?:www\.)?(?:sooplive\.com\/station|chzzk\.naver\.com|twitch\.tv)\/[^/?#]+\/?(?:\?.*)?$/i.test(url) ||
    /^https?:\/\/(?:www\.)?youtube\.com\/(?:@[^/?#]+|channel\/[^/?#]+)\/?(?:\?.*)?$/i.test(url) ||
    /^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/[^/?#]+\/?(?:\?.*)?$/i.test(url) ||
    /^https?:\/\/(?:www\.)?tiktok\.com\/@[^/?#]+\/?(?:\?.*)?$/i.test(url) ||
    /^https?:\/\/(?:m\.)?weibo\.cn\/u\/[^/?#]+\/?(?:\?.*)?$/i.test(url)
  const hrefs = [...new Set([...infoboxHrefs, ...pageHrefs.filter(isDirectProfile)])]
  const unique = [...new Set(hrefs)]
  const linkFor = (re) => unique.find((url) => re.test(url))
  const links = []
  const instagram = linkFor(/^https?:\/\/(?:www\.)?instagram\.com\/(?!p\/|reel\/|stories\/|explore\/|accounts\/)[^/?#]+\/?(?:\?.*)?$/i)
  if (instagram) links.push({ category: '개인 SNS', title: `Instagram · ${new URL(instagram).pathname.split('/').filter(Boolean)[0] ? `@${new URL(instagram).pathname.split('/').filter(Boolean)[0]}` : '바로가기'} ↗`, href: instagram })

  const otherSocials = [
    { re: /^https?:\/\/(?:www\.)?(?:x\.com|twitter\.com)\/([^/?#]+)\/?(?:\?.*)?$/i, name: 'X' },
    { re: /^https?:\/\/(?:www\.)?tiktok\.com\/@([^/?#]+)\/?(?:\?.*)?$/i, name: 'TikTok' },
    { re: /^https?:\/\/(?:m\.)?weibo\.cn\/u\/([^/?#]+)\/?(?:\?.*)?$/i, name: 'Weibo' },
  ]
  for (const social of otherSocials) {
    const href = linkFor(social.re)
    if (href) links.push({ category: `개인 SNS · ${social.name}`, title: `${social.name} 바로가기 ↗`, href })
  }

  const station = linkFor(/^https?:\/\/(?:www\.)?(?:sooplive\.com\/station|chzzk\.naver\.com|twitch\.tv)\//i)
  if (station) {
    const host = new URL(station).hostname.replace(/^www\./, '')
    const name = host.includes('sooplive') ? 'SOOP' : host.includes('chzzk') ? 'CHZZK' : 'Twitch'
    links.push({ category: '개인 방송국', title: `${name} 바로가기 ↗`, href: station })
  }
  const youtube = linkFor(/^https?:\/\/(?:www\.)?youtube\.com\/(?:@|channel\/)/i)
  if (youtube) links.push({ category: 'Youtube', title: 'YouTube 바로가기 ↗', href: youtube })
  if (game) links.push({ category: '대표 LoL 아이디', title: `${game.title} · LOL.PS 바로가기 ↗`, href: game.href })
  else if (directLolPs) links.push({ category: '대표 LoL 아이디', title: 'LOL.PS 바로가기 ↗', href: directLolPs })
  return links
}

const missingNames = new Set(previousResults.filter((player) => !player.links?.length).map((player) => player.name.toLocaleLowerCase()))
const queue = [...players.values()].filter((player) => missingNames.has(player.name.toLocaleLowerCase()))
const updates = new Map()
let next = 0
let done = 0
const concurrency = 5
async function worker() {
  while (next < queue.length) {
    const player = queue[next++]
    const candidates = [player.name, player.koreanName, player.koreanName && `${player.koreanName}(프로게이머)`, player.name && `${player.name}(프로게이머)`].filter(Boolean)
    let fetched = false
    let sourceUrl = ''
    let links = []
    let fallbackPage = null
    for (const title of candidates) {
      const url = `https://namu.moe/w/${encodeURIComponent(title)}`
      try {
        const response = await fetch(url, { headers: { 'User-Agent': 'Mozilla/5.0 (compatible; LCKProfileArchive/1.0)' }, signal: AbortSignal.timeout(30_000) })
        if (!response.ok) continue
        const html = await response.text()
        const title = decode(html.match(/<title>([\s\S]*?)<\/title>/i)?.[1] ?? '')
        const isMatchingPlayer = (player.koreanName && title.includes(player.koreanName)) || html.slice(0, 120_000).toLocaleLowerCase().includes(player.name.toLocaleLowerCase())
        const hasId = /<strong\b[^>]*>\s*ID\s*<\/strong>/i.test(html)
        if (!hasId && !isMatchingPlayer) continue
        if (hasId) {
          links = playerLinks(html)
          sourceUrl = url
          fetched = true
          break
        }
        if (!fallbackPage) fallbackPage = { html, url }
      } catch {}
    }
    if (!fetched && fallbackPage) {
      links = playerLinks(fallbackPage.html)
      sourceUrl = fallbackPage.url
      fetched = true
    }
    updates.set(player.name.toLocaleLowerCase(), { ...player, sourceUrl, fetched, links })
    done++
    if (done % 20 === 0 || done === queue.length) {
      console.log(`Progress ${done}/${queue.length}`)
    }
  }
}

await Promise.all(Array.from({ length: concurrency }, () => worker()))
const mergedResults = previousResults.map((player) => updates.get(player.name.toLocaleLowerCase()) ?? player)
mergedResults.sort((a, b) => a.name.localeCompare(b.name))
await fs.writeFile(generatedFile, `/* Generated from player profile outbound links and ID fields on NamuWiki mirror pages. */\nexport const scrapedPlayerProfiles = ${JSON.stringify(mergedResults, null, 2)} as const\n`)
console.log(JSON.stringify({ missingReviewed: queue.length, recovered: [...updates.values()].filter((p) => p.links.length > 0).length, totalWithLinks: mergedResults.filter((p) => p.links.length > 0).length, totalWithLolps: mergedResults.filter((p) => p.links.some((l) => l.category === '대표 LoL 아이디')).length }))
