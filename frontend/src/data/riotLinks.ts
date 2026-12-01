/* Riot ID를 LOL.PS 소환사 경로로 연결합니다. */

export function getLolPsAccountUrl(riotAccount: string): string | null {
  const separator = riotAccount.lastIndexOf('#')
  if (separator <= 0 || separator === riotAccount.length - 1) return null
  const gameName = riotAccount.slice(0, separator).trim()
  const tagline = riotAccount.slice(separator + 1).trim()
  if (!gameName || !tagline) return null

  // LOL.PS Riot ID links use a space and underscore before the tagline.
  return `https://lol.ps/summoner/${encodeURIComponent(`${gameName} _${tagline}`)}?region=kr`
}
