import type { CareerPlayer } from '../types'

export type SeasonAchievement = {
  competition: string
  result: '우승' | '준우승'
}

// 2027 T1·Gen.G·KT·한화생명 주전 선수의 커리어 중 주요 리그, MSI, 월드 챔피언십 우승·준우승 기록입니다.
const seasonAchievements: Record<string, Record<number, SeasonAchievement[]>> = {
  zeus: {
    2022: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2025: [{ competition: 'LCK', result: '준우승' }],
    2026: [{ competition: 'LCK', result: '준우승' }],
  },
  oner: {
    2022: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2025: [
      { competition: 'MSI', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
  },
  faker: {
    2019: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2020: [{ competition: 'LCK 스프링', result: '우승' }],
    2021: [{ competition: 'LCK 서머', result: '준우승' }],
    2022: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2025: [
      { competition: 'MSI', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
  },
  peyz: {
    2023: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '우승' },
      { competition: 'LCK 서머', result: '준우승' },
    ],
  },
  keria: {
    2022: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2025: [
      { competition: 'MSI', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
  },
  chovy: {
    2018: [{ competition: 'LCK 서머', result: '준우승' }],
    2019: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
    ],
    2020: [{ competition: 'LCK 서머', result: '준우승' }],
    2022: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '우승' },
      { competition: 'LCK 서머', result: '준우승' },
    ],
    2025: [
      { competition: 'LCK', result: '우승' },
      { competition: 'MSI', result: '우승' },
    ],
    2026: [
      { competition: 'LCK', result: '우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
  },
  ruler: {
    2016: [{ competition: '월드 챔피언십', result: '준우승' }],
    2017: [{ competition: '월드 챔피언십', result: '우승' }],
    2020: [{ competition: 'LCK 스프링', result: '준우승' }],
    2021: [{ competition: 'LCK 스프링', result: '준우승' }],
    2022: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2023: [
      { competition: 'LPL 스프링', result: '우승' },
      { competition: 'MSI', result: '우승' },
      { competition: 'LPL 서머', result: '우승' },
    ],
    2025: [
      { competition: 'LCK', result: '우승' },
      { competition: 'MSI', result: '우승' },
    ],
    2026: [
      { competition: 'LCK', result: '우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
  },
  // 현재까지 이 화면에서 다루는 주요 대회 우승·준우승 기록이 확인되지 않은 Gen.G 선수들
  siwoo: {},
  sharvel: {},
  cloud: {},
  bdd: {
    2017: [{ competition: 'LCK 서머', result: '우승' }],
    2018: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
    ],
    2020: [{ competition: 'LCK 스프링', result: '준우승' }],
    2021: [{ competition: 'LCK 스프링', result: '준우승' }],
    2025: [{ competition: '월드 챔피언십', result: '준우승' }],
  },
  // 현재까지 이 화면에서 다루는 주요 대회 우승·준우승 기록이 확인되지 않은 KT 선수들
  perfect: {},
  raptor: {},
  taeyoon: {},
  kellin: {},
  kiin: {
    2018: [{ competition: 'LCK 스프링', result: '준우승' }],
    2024: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '우승' },
      { competition: 'LCK 서머', result: '준우승' },
    ],
    2025: [
      { competition: 'LCK', result: '우승' },
      { competition: 'MSI', result: '우승' },
    ],
    2026: [
      { competition: 'LCK', result: '우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
  },
  canyon: {
    2020: [
      { competition: 'LCK 서머', result: '우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2021: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '우승' },
      { competition: 'LCK 서머', result: '준우승' },
    ],
    2025: [
      { competition: 'LCK', result: '우승' },
      { competition: 'MSI', result: '우승' },
    ],
    2026: [
      { competition: 'LCK', result: '우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
  },
  zeka: {
    2022: [{ competition: '월드 챔피언십', result: '우승' }],
    2024: [{ competition: 'LCK 서머', result: '우승' }],
    2025: [{ competition: 'LCK', result: '준우승' }],
    2026: [{ competition: 'LCK', result: '준우승' }],
  },
  gumayusi: {
    2021: [{ competition: 'LCK 서머', result: '준우승' }],
    2022: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2024: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2025: [
      { competition: 'MSI', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2026: [{ competition: 'LCK', result: '준우승' }],
  },
  // 2027 HLE의 서포터는 로스터 데이터에 아직 확정 이름이 없습니다.
  hleSupport: {},
}

const playerAliases: Record<string, string> = {
  zeus: 'zeus', '최우제': 'zeus',
  oner: 'oner', '문현준': 'oner',
  faker: 'faker', '이상혁': 'faker',
  peyz: 'peyz', '김수환': 'peyz',
  keria: 'keria', '류민석': 'keria',
  chovy: 'chovy', '정지훈': 'chovy',
  ruler: 'ruler', '박재혁': 'ruler',
  siwoo: 'siwoo', '전시우': 'siwoo',
  sharvel: 'sharvel', '김단우': 'sharvel',
  cloud: 'cloud', '문현호': 'cloud',
  bdd: 'bdd', '곽보성': 'bdd',
  perfect: 'perfect', '이승민': 'perfect',
  raptor: 'raptor', '전어진': 'raptor',
  taeyoon: 'taeyoon', '이태윤': 'taeyoon',
  kellin: 'kellin', '김형규': 'kellin',
  kiin: 'kiin', '김기인': 'kiin',
  canyon: 'canyon', '김건부': 'canyon',
  zeka: 'zeka', '김건우': 'zeka',
  gumayusi: 'gumayusi', '이민형': 'gumayusi',
}

export function getPlayerSeasonAchievements(player: CareerPlayer, season: number): SeasonAchievement[] {
  const names = [player.name, player.koreanName]
    .map((name) => name.trim().toLocaleLowerCase())
    .filter(Boolean)

  const playerKey = names.map((name) => playerAliases[name]).find(Boolean)
  return playerKey ? seasonAchievements[playerKey][season] ?? [] : []
}
