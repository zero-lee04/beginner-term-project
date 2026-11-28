/* LCK 데이터 */

import rosterData2027 from '../../data/lck-rosters-2027.json'
import rosterData2026 from '../../data/lck-rosters-2026.json'
import rosterData2025 from '../../data/lck-rosters-2025.json'
import rosterData2024 from '../../data/lck-rosters-2024.json'
import rosterData2023 from '../../data/lck-rosters-2023.json'
import rosterData2022 from '../../data/lck-rosters-2022.json'
import rosterData2021 from '../../data/lck-rosters-2021.json'
import rosterData2020 from '../../data/lck-rosters-2020.json'
import rosterData2019 from '../../data/lck-rosters-2019.json'
import rosterData2018 from '../../data/lck-rosters-2018.json'
import type { CareerEntry, CareerPlayer, RosterPlayer, Team } from '../types'

export const teams: Team[] = [
  { id: 't1', name: 'T1', shortName: 'T1', mark: 'T1', accent: '#e84048', motto: 'Limitless: Never Ending Story' },
  { id: 'gen-g', name: 'Gen.G', shortName: 'GEN', mark: 'G', accent: '#cfaa43', motto: 'CHANGE THE GAME, CHANGE THE WORLD' },
  { id: 'hle', name: 'Hanwha Life Esports', shortName: 'HLE', mark: 'H', accent: '#ff702d', motto: 'BeyondTheChallenge' },
  { id: 'kt', name: 'KT Rolster', shortName: 'KT', mark: 'KT', accent: '#ed2939', motto: 'BreakTheLimits' },
  { id: 'dk', name: 'Dplus KIA', shortName: 'DK', mark: 'DK', accent: '#7e9cff', motto: 'ShowMeYourMadness' },
  { id: 'bnk', name: 'BNK FEARX', shortName: 'BFX', mark: 'F', accent: '#ff8a28', motto: 'NoDoubt' },
  { id: 'drx', name: 'KIWOOM DRX', shortName: 'DRX', mark: 'D', accent: '#5b9dff', motto: 'Unbreakables' },
  { id: 'nongshim', name: 'NS RedForce', shortName: 'NS', mark: 'N', accent: '#e53d48', motto: 'TheUltimateRed' },
  { id: 'brion', name: 'HANJIN BRION', shortName: 'BRO', mark: 'B', accent: '#70bd56', motto: 'DeliverTheMoment' },
  { id: 'dn', name: 'DN SOOPers', shortName: 'DNS', mark: 'DN', accent: '#0C50F1', motto: 'STAY SHARP' },
]

export function getTeamLogoSource(team: Pick<Team, 'id' | 'logo'>) {
  const logo = team.logo ?? `teams/${team.id}.png`
  if (/^(https?:|data:|blob:)/i.test(logo)) return logo
  return `${import.meta.env.BASE_URL}${logo.replace(/^\/+/, '')}`
}

export function getSeasonRosterData(season: number) {
  return [rosterData2027, rosterData2026, rosterData2025, rosterData2024, rosterData2023, rosterData2022, rosterData2021, rosterData2020, rosterData2019, rosterData2018]
    .find((seasonData) => seasonData.season === season) ?? null
}

export function getCareerPlayerOptions(): CareerPlayer[] {
  const players = new Map<string, CareerPlayer>()
  const seasons = [rosterData2027, rosterData2026, rosterData2025, rosterData2024, rosterData2023, rosterData2022, rosterData2021, rosterData2020, rosterData2019, rosterData2018]

  for (const seasonData of seasons) {
    for (const team of seasonData.teams) {
      for (const player of team.players) {
        const name = player.name.trim()
        if (!name || name.toLowerCase() === 'free agent') continue
        const key = name.toLowerCase()
        const existing = players.get(key)
        if (!existing || (!existing.koreanName && player.koreanName)) {
          players.set(key, { name, koreanName: player.koreanName.trim() })
        }
      }
    }
  }

  return Array.from(players.values()).sort((first, second) => first.name.localeCompare(second.name))
}

export function getLocalRoster(season: number, teamId: string): RosterPlayer[] {
  const team = getSeasonRosterData(season)?.teams.find((rosterTeam) => rosterTeam.id === teamId)
  return (team?.players ?? []).map((player, index) => ({
    id: `${teamId}-${player.role}-${index}`,
    league: player.league ?? 'LCK',
    role: player.role,
    label: player.label,
    name: player.name,
    koreanName: player.koreanName,
    number: String(index + 1).padStart(2, '0'),
    sortOrder: index + 1,
  }))
}

export function getPlayerCareer(player: CareerPlayer): CareerEntry[] {
  const normalizedName = player.name.trim().toLowerCase()
  const normalizedKoreanName = player.koreanName.trim()
  const seasons = [rosterData2018, rosterData2019, rosterData2020, rosterData2021, rosterData2022, rosterData2023, rosterData2024, rosterData2025, rosterData2026, rosterData2027]
  const career: CareerEntry[] = []

  for (const seasonData of seasons) {
    for (const team of seasonData.teams) {
      const matchingPlayers = team.players.filter((candidate) => {
        if (candidate.name.trim().toLowerCase() === 'free agent') return false
        // Prefer the unique in-game name. Korean names can collide across players
        // (for example Chovy and the 2023 DK CL mid laner Pullbae).
        return normalizedName
          ? candidate.name.trim().toLowerCase() === normalizedName
          : Boolean(normalizedKoreanName && candidate.koreanName.trim() === normalizedKoreanName)
      })
      const uniquePlayers = new Map<string, (typeof matchingPlayers)[number]>()

      for (const candidate of matchingPlayers) {
        const league = candidate.league ?? 'LCK'
        const key = `${league}-${candidate.role}`
        const existing = uniquePlayers.get(key)
        if (!existing || (existing.league ?? 'LCK CL') !== 'LCK') uniquePlayers.set(key, candidate)
      }

      for (const candidate of uniquePlayers.values()) {
        const teamLogo = 'logo' in team && typeof team.logo === 'string' ? team.logo : undefined
        career.push({
          season: seasonData.season,
          teamId: team.id,
          teamName: team.name,
          teamShortName: team.shortName,
          accent: team.accent,
          league: candidate.league ?? 'LCK',
          role: candidate.label,
          label: candidate.role,
          teamLogo: getTeamLogoSource({ id: team.id, logo: teamLogo }),
          teamMark: team.mark,
        })
      }
    }
  }

  // Keep roster-backed Taeyoon entries and add only the missing season history.
  if (normalizedName === 'taeyoon' || normalizedKoreanName === '김태윤') {
    // The 2024 annual roster has Taeyoon under KDF's LCK team; his career was
    // with KDF Challengers that year, so replace that one derived entry.
    for (let index = career.length - 1; index >= 0; index -= 1) {
      const entry = career[index]
      if (entry.season === 2024 && entry.teamId === 'kdf' && entry.league === 'LCK') {
        career.splice(index, 1)
      }
    }

    career.push(
      { season: 2024, teamId: 'kdf', teamName: 'KDF Challengers', teamShortName: 'KDF CL', accent: '#ff6b00', league: 'LCK CL', role: '바텀', label: 'BOT', teamLogo: getTeamLogoSource({ id: 'kdf', logo: '/teams/kwangdong-2024.png' }), teamMark: 'KDF' },
      { season: 2025, teamId: 'team-we', teamName: 'Team WE', teamShortName: 'WE', accent: '#d71920', league: 'LPL', role: '바텀', label: 'BOT', teamMark: 'WE' },
      { season: 2026, teamId: 'bnk', teamName: 'BNK FEARX', teamShortName: 'BFX', accent: '#ff8a28', league: 'LCK', role: '바텀', label: 'BOT', teamLogo: getTeamLogoSource({ id: 'bnk' }), teamMark: 'F' },
    )
  }

  // Sharvel moved from DK Challengers to the DN SOOPers LCK team during 2026.
  if (normalizedName === 'sharvel' && !career.some((entry) =>
    entry.season === 2026 && entry.teamId === 'dn' && entry.league === 'LCK'
  )) {
    career.push({
      season: 2026,
      teamId: 'dn',
      teamName: 'DN SOOPers',
      teamShortName: 'DNS',
      accent: '#0C50F1',
      league: 'LCK',
      role: '정글',
      label: 'JUNGLE',
      teamLogo: getTeamLogoSource({ id: 'dn' }),
      teamMark: 'DN',
    })
  }

  if (normalizedName === 'ruler' || normalizedKoreanName === '박재혁') {
    for (const season of [2023, 2024]) {
      career.push({
        season,
        teamId: 'jdg',
        teamName: 'JD Gaming',
        teamShortName: 'JDG',
        accent: '#d71920',
        league: 'LPL',
        role: '바텀',
        label: 'BOT',
        teamLogo: getTeamLogoSource({ id: 'jdg' }),
        teamMark: 'JDG',
      })
    }
  }

  if (normalizedName === 'peyz' || normalizedKoreanName === '김수환') {
    career.push({
      season: 2025,
      teamId: 'jdg',
      teamName: 'JD Gaming',
      teamShortName: 'JDG',
      accent: '#d71920',
      league: 'LPL',
      role: '바텀',
      label: 'BOT',
      teamLogo: getTeamLogoSource({ id: 'jdg' }),
      teamMark: 'JDG',
    })
  }

  // Kanavi started 2019 with Griffin, moved to JD Gaming that year, stayed
  // with JDG through 2024, then joined Top Esports for 2025. The LCK season
  // rosters do not contain his LPL teams, so keep this history here.
  if (normalizedName === 'kanavi' || normalizedKoreanName === '서진혁') {
    for (let index = career.length - 1; index >= 0; index -= 1) {
      if (career[index].season >= 2019 && career[index].season <= 2025) {
        career.splice(index, 1)
      }
    }

    const kanaviEntry = (season: number, teamId: string, teamName: string, teamShortName: string, accent: string, league: string, logo?: string): CareerEntry => ({
      season,
      teamId,
      teamName,
      teamShortName,
      accent,
      league,
      role: '정글',
      label: 'JUNGLE',
      teamLogo: logo ? getTeamLogoSource({ id: teamId, logo }) : undefined,
      teamMark: teamShortName,
    })

    career.push(
      kanaviEntry(2019, 'griffin', 'Griffin', 'GRF', '#e92d3b', 'LCK', '/teams/griffin.png'),
      kanaviEntry(2019, 'jdg', 'JD Gaming', 'JDG', '#d71920', 'LPL', '/teams/jdg.png'),
      ...[2020, 2021, 2022, 2023, 2024].map((season) =>
        kanaviEntry(season, 'jdg', 'JD Gaming', 'JDG', '#d71920', 'LPL', '/teams/jdg.png'),
      ),
      kanaviEntry(2025, 'tes', 'Top Esports', 'TES', '#e5232e', 'LPL'),
    )
  }

  // Thanatos's academy/challengers history and Cloud9 seasons are not fully
  // represented in the LCK roster files. His 2024 DK CL and C9 entries overlap.
  if (normalizedName === 'thanatos' || normalizedKoreanName === '박승규') {
    for (let index = career.length - 1; index >= 0; index -= 1) {
      if (career[index].season >= 2020 && career[index].season <= 2026) {
        career.splice(index, 1)
      }
    }

    const thanatosEntry = (season: number, teamId: string, teamName: string, teamShortName: string, accent: string, league: string, logo?: string): CareerEntry => ({
      season,
      teamId,
      teamName,
      teamShortName,
      accent,
      league,
      role: '탑',
      label: 'TOP',
      teamLogo: logo ? getTeamLogoSource({ id: teamId, logo }) : undefined,
      teamMark: teamShortName,
    })

    career.push(
      thanatosEntry(2020, 'dk', 'DWG Academy', 'DWG A', '#70c9c7', 'LCK CL', '/teams/2020dwg.png'),
      ...[2021, 2022, 2023, 2024].map((season) =>
        thanatosEntry(
          season,
          'dk',
          season <= 2022 ? 'DWG KIA Challengers' : 'DK Challengers',
          season <= 2022 ? 'DWG KIA CL' : 'DK CL',
          season <= 2022 ? '#70c9c7' : '#7e9cff',
          'LCK CL',
          season <= 2022 ? '/teams/dwgkia-2022.png' : '/teams/dk.png',
        ),
      ),
      ...[2024, 2025, 2026].map((season) =>
        thanatosEntry(season, 'cloud9', 'Cloud9', 'C9', '#59c5ee', 'LCS', '/teams/cloud9.png'),
      ),
    )
  }

  // Vincenzo's profile lists academy, youth, and temporary KeG affiliations
  // that are not all present in the annual LCK rosters.
  if (normalizedName === 'vincenzo' || normalizedKoreanName === '하승민') {
    for (let index = career.length - 1; index >= 0; index -= 1) {
      if (career[index].season >= 2021) career.splice(index, 1)
    }

    const vincenzoEntry = (
      season: number,
      teamId: string,
      teamName: string,
      teamShortName: string,
      accent: string,
      league: string,
      logo?: string,
    ): CareerEntry => ({
      season,
      teamId,
      teamName,
      teamShortName,
      accent,
      league,
      role: '정글',
      label: 'JUNGLE',
      teamLogo: logo ? getTeamLogoSource({ id: teamId, logo }) : undefined,
      teamMark: teamShortName,
    })

    career.push(
      ...[2021, 2022].map((season) =>
        vincenzoEntry(season, 'nongshim', 'NS Academy', 'NS A', '#e53d48', 'LCK CL', '/teams/nongshim.png'),
      ),
      ...[2022].map((season) =>
        vincenzoEntry(season, 'lsb-academy', 'LSB Academy', 'LSB A', '#3d91ff', 'LCK CL', '/teams/lsb-2023.png'),
      ),
      vincenzoEntry(2022, 'keg-busan', 'KeG Busan', 'KeG', '#6b7280', 'KeG'),
      ...[2022, 2023].map((season) =>
        vincenzoEntry(season, 'lsb-youth', 'LSB Youth', 'LSB Y', '#3d91ff', 'LCK CL', '/teams/lsb-2023.png'),
      ),
      vincenzoEntry(2024, 'brion', 'BRO Academy', 'BRO A', '#70bd56', 'LCK CL', '/teams/brion-2023.png'),
      ...[2024, 2025].map((season) =>
        vincenzoEntry(season, 't1', 'T1 Esports Academy', 'T1 A', '#e84048', 'LCK CL', '/teams/t1.png'),
      ),
      ...[2025, 2026].map((season) =>
        vincenzoEntry(season, 'drx', 'KIWOOM DRX', 'DRX', '#5b9dff', 'LCK', '/teams/2025drx.png'),
      ),
      ...[2026, 2027].map((season) =>
        vincenzoEntry(season, 'bnk', 'BNK FEARX', 'BFX', '#ff8a28', 'LCK', '/teams/bnk.png'),
      ),
    )
  }

  return career.sort((first, second) => {
    if (first.season !== second.season) return first.season - second.season

    if (normalizedName === 'kanavi' || normalizedKoreanName === '서진혁') {
      const teamOrder = first.season === 2019 ? ['griffin', 'jdg'] : []
      return teamOrder.indexOf(first.teamId) - teamOrder.indexOf(second.teamId)
    }

    if (normalizedName === 'thanatos' || normalizedKoreanName === '박승규') {
      return first.teamId === second.teamId ? 0 : first.teamId === 'dk' ? -1 : 1
    }

    if (normalizedName === 'vincenzo' || normalizedKoreanName === '하승민') {
      const teamOrder: Record<number, string[]> = {
        2022: ['nongshim', 'lsb-academy', 'keg-busan', 'lsb-youth'],
        2024: ['brion', 't1'],
        2025: ['t1', 'drx'],
        2026: ['drx', 'bnk'],
      }
      const seasonOrder = teamOrder[first.season]
      return seasonOrder ? seasonOrder.indexOf(first.teamId) - seasonOrder.indexOf(second.teamId) : 0
    }

    if (normalizedName === 'taeyoon' || normalizedKoreanName === '김태윤') {
      const teamOrder: Record<number, string[]> = {
        2023: ['kdf'],
        2024: ['kdf:LCK CL'],
        2025: ['team-we'],
        2026: ['nongshim', 'bnk'],
        2027: ['kt'],
      }
      const seasonOrder = teamOrder[first.season] ?? []
      const orderOf = (entry: CareerEntry) => seasonOrder.indexOf(
        entry.teamId === 'kdf' ? `${entry.teamId}:${entry.league}` : entry.teamId,
      )
      return orderOf(first) - orderOf(second)
    }

    return (first.league === 'LCK CL' ? -1 : second.league === 'LCK CL' ? 1 : 0)
      || first.teamName.localeCompare(second.teamName)
  })
}
