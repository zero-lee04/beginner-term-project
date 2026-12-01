export type LeagueFinalist = {
  id: string
  name: string
  shortName: string
  result: '우승' | '준우승'
  logo?: string
  imagePath?: string
  imagePaths?: string[]
}

export type LeagueEvent = {
  name: string
  finalists: [LeagueFinalist, LeagueFinalist]
}

export type LeagueSeason = {
  year: number
  events: LeagueEvent[]
}

export type LeagueResultRecord = LeagueFinalist & {
  year: number
  eventName: string
}

const teamLogos: Record<string, string> = {
  'gen-g': 'teams/gen-g.png',
  t1: 'teams/t1.png',
  kingzone: 'teams/kingzone-dragonx-2019.png',
  afreeca: 'teams/2020af.png',
  griffin: 'teams/griffin.png',
  skt: 'teams/skt-2019.png',
  damwon: 'teams/2020dwg.png',
  'dwg-kia': 'teams/dwgkia-2022.png',
  'top-esports': 'teams/top-esports.png',
  suning: 'teams/suning.png',
  invictus: 'teams/ig.png',
  fnatic: 'teams/fnatic.png',
  fpx: 'teams/fpx.png',
  g2: 'teams/g2.png',
  'team-liquid': 'teams/team-liquid.png',
  hle: 'teams/hle.png',
  kt: 'teams/kt.png',
  dk: 'teams/dk.png',
  drx: 'teams/2025drx.png',
  bnk: 'teams/bnk.png',
  rng: 'teams/rng.png',
  jdg: 'teams/jdg.png',
  bilibili: 'teams/blg.png',
  edg: 'teams/edg.png',
  weibo: 'teams/wbg.png',
}

function finalTeams(
  champion: Omit<LeagueFinalist, 'result'>,
  runnerUp: Omit<LeagueFinalist, 'result'>,
): [LeagueFinalist, LeagueFinalist] {
  return [
    { ...champion, result: '우승', logo: champion.logo ?? teamLogos[champion.id] },
    { ...runnerUp, result: '준우승', logo: runnerUp.logo ?? teamLogos[runnerUp.id] },
  ]
}

const team = (id: string, name: string, shortName = name) => ({ id, name, shortName })

export const leagueSeasons: LeagueSeason[] = [
  {
    year: 2018,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams(team('kingzone', 'Kingzone DragonX', 'KZ'), team('afreeca', 'Afreeca Freecs', 'AF')) },
      { name: 'LCK 서머', finalists: finalTeams(team('kt', 'KT Rolster', 'KT'), team('griffin', 'Griffin', 'GRF')) },
      { name: 'MSI', finalists: finalTeams(team('rng', 'Royal Never Give Up', 'RNG'), team('kingzone', 'Kingzone DragonX', 'KZ')) },
      { name: '월드 챔피언십', finalists: finalTeams(team('invictus', 'Invictus Gaming', 'iG'), team('fnatic', 'Fnatic', 'FNC')) },
    ],
  },
  {
    year: 2019,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams(team('skt', 'SK Telecom T1', 'SKT'), team('griffin', 'Griffin', 'GRF')) },
      { name: 'LCK 서머', finalists: finalTeams(team('skt', 'SK Telecom T1', 'SKT'), team('griffin', 'Griffin', 'GRF')) },
      { name: 'MSI', finalists: finalTeams(team('g2', 'G2 Esports', 'G2'), team('team-liquid', 'Team Liquid', 'TL')) },
      { name: '월드 챔피언십', finalists: finalTeams(team('fpx', 'FunPlus Phoenix', 'FPX'), team('g2', 'G2 Esports', 'G2')) },
    ],
  },
  {
    year: 2020,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams(team('t1', 'T1'), team('gen-g', 'Gen.G', 'GEN')) },
      { name: 'LCK 서머', finalists: finalTeams(team('damwon', 'DAMWON Gaming', 'DWG'), team('drx', 'DRX')) },
      { name: 'Mid-Season Cup', finalists: finalTeams(team('top-esports', 'Top Esports', 'TES'), team('fpx', 'FunPlus Phoenix', 'FPX')) },
      { name: '월드 챔피언십', finalists: finalTeams(team('damwon', 'DAMWON Gaming', 'DWG'), team('suning', 'Suning', 'SN')) },
    ],
  },
  {
    year: 2021,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams(team('dwg-kia', 'DWG KIA', 'DK'), team('gen-g', 'Gen.G', 'GEN')) },
      { name: 'LCK 서머', finalists: finalTeams(team('dwg-kia', 'DWG KIA', 'DK'), team('t1', 'T1')) },
      { name: 'MSI', finalists: finalTeams(team('rng', 'Royal Never Give Up', 'RNG'), team('dwg-kia', 'DWG KIA', 'DK')) },
      { name: '월드 챔피언십', finalists: finalTeams(team('edg', 'EDward Gaming', 'EDG'), team('dwg-kia', 'DWG KIA', 'DK')) },
    ],
  },
  {
    year: 2022,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams({ ...team('t1', 'T1'), imagePath: 'archive/2022t1-spring.webp' }, team('gen-g', 'Gen.G', 'GEN')) },
      { name: 'LCK 서머', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2022geng-summer.webp' }, team('t1', 'T1')) },
      { name: 'MSI', finalists: finalTeams(team('rng', 'Royal Never Give Up', 'RNG'), team('t1', 'T1')) },
      { name: '월드 챔피언십', finalists: finalTeams({ ...team('drx', 'DRX'), imagePath: 'archive/2022drx-worlds.webp' }, team('t1', 'T1')) },
    ],
  },
  {
    year: 2026,
    events: [
      { name: 'LCK 컵', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2026geng-lckcup.webp' }, team('bnk', 'BNK FEARX', 'BFX')) },
      { name: 'LCK 시즌', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2026geng-regular.webp' }, team('hle', 'Hanwha Life Esports', 'HLE')) },
      { name: 'MSI', finalists: finalTeams({ ...team('hle', 'Hanwha Life Esports', 'HLE'), imagePaths: ['archive/2026hle-msi.webp', 'archive/2026hle-msi-01.jpg', 'archive/2026hle-msi-02.jpg', 'archive/2026hle-msi-03.jpg'] }, team('bilibili', 'Bilibili Gaming', 'BLG')) },
      { name: '월드 챔피언십', finalists: finalTeams({ ...team('bilibili', 'Bilibili Gaming', 'BLG'), imagePath: 'archive/2026blg-worlds.webp' }, team('gen-g', 'Gen.G', 'GEN')) },
    ],
  },
  {
    year: 2025,
    events: [
      { name: 'LCK 컵', finalists: finalTeams({ ...team('hle', 'Hanwha Life Esports', 'HLE'), imagePath: 'archive/2025hle-lckcup.webp' }, team('gen-g', 'Gen.G', 'GEN')) },
      { name: 'LCK 시즌', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2025geng-regular.webp' }, team('hle', 'Hanwha Life Esports', 'HLE')) },
      { name: 'MSI', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2025geng-msi.webp' }, team('t1', 'T1')) },
      { name: '월드 챔피언십', finalists: finalTeams({ ...team('t1', 'T1'), imagePath: 'archive/2025t1-worlds.webp' }, team('kt', 'KT Rolster', 'KT')) },
    ],
  },
  {
    year: 2024,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2024geng-spring.webp' }, team('t1', 'T1')) },
      { name: 'LCK 서머', finalists: finalTeams({ ...team('hle', 'Hanwha Life Esports', 'HLE'), imagePath: 'archive/2024hle-summer.webp' }, team('gen-g', 'Gen.G', 'GEN')) },
      { name: 'MSI', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2024geng-msi.webp' }, team('bilibili', 'Bilibili Gaming', 'BLG')) },
      { name: '월드 챔피언십', finalists: finalTeams({ ...team('t1', 'T1'), imagePath: 'archive/2024t1-worlds.webp' }, team('bilibili', 'Bilibili Gaming', 'BLG')) },
    ],
  },
  {
    year: 2023,
    events: [
      { name: 'LCK 스프링', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2023geng-spring.webp' }, team('t1', 'T1')) },
      { name: 'LCK 서머', finalists: finalTeams({ ...team('gen-g', 'Gen.G', 'GEN'), imagePath: 'archive/2023geng-summer.webp' }, team('t1', 'T1')) },
      { name: 'MSI', finalists: finalTeams({ ...team('jdg', 'JD Gaming', 'JDG'), imagePath: 'archive/2023jdg-msi.webp' }, team('bilibili', 'Bilibili Gaming', 'BLG')) },
      { name: '월드 챔피언십', finalists: finalTeams({ ...team('t1', 'T1'), imagePath: 'archive/2023t1-worlds.webp' }, team('weibo', 'Weibo Gaming', 'WBG')) },
    ],
  },
]
