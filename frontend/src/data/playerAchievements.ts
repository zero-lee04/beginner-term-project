import type { CareerPlayer } from '../types'

export type SeasonAchievement = {
  competition: string
  result: '우승' | '준우승'
}

// 2027 LCK 로스터 선수들의 주요 리그, MSI, 월드 챔피언십 우승·준우승 기록입니다.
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
  doran: {
    2019: [{ competition: 'LCK 서머', result: '준우승' }],
    2020: [{ competition: 'LCK 서머', result: '준우승' }],
    2022: [
      { competition: 'LCK 스프링', result: '준우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2023: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2024: [{ competition: 'LCK 서머', result: '우승' }],
    2025: [
      { competition: 'MSI', result: '준우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
  },
  kanavi: {
    2020: [
      { competition: 'LPL 스프링', result: '우승' },
      { competition: 'LPL 서머', result: '준우승' },
    ],
    2022: [{ competition: 'LPL 서머', result: '우승' }],
    2023: [
      { competition: 'LPL 스프링', result: '우승' },
      { competition: 'MSI', result: '우승' },
      { competition: 'LPL 서머', result: '우승' },
    ],
    2025: [
      { competition: 'LPL 스플릿 1', result: '우승' },
      { competition: 'LPL 그랜드 파이널', result: '준우승' },
    ],
    2026: [
      { competition: 'MSI', result: '우승' },
      { competition: 'LCK', result: '준우승' },
    ],
  },
  showmaker: {
    2020: [
      { competition: 'LCK 서머', result: '우승' },
      { competition: '월드 챔피언십', result: '우승' },
    ],
    2021: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'MSI', result: '준우승' },
      { competition: 'LCK 서머', result: '우승' },
      { competition: '월드 챔피언십', result: '준우승' },
    ],
  },
  smash: {},
  delight: {
    2023: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2024: [{ competition: 'LCK 서머', result: '우승' }],
    2025: [{ competition: 'LCK', result: '준우승' }],
    2026: [
      { competition: 'MSI', result: '우승' },
      { competition: 'LCK', result: '준우승' },
    ],
  },
  thanatos: {
    2024: [{ competition: 'LCS 챔피언십', result: '준우승' }],
    2025: [{ competition: 'LTA North 스플릿 2', result: '준우승' }],
  },
  vincenzo: {
    2025: [{ competition: 'Asia Masters', result: '우승' }],
  },
  vicla: {
    2026: [{ competition: 'LCK 컵', result: '준우승' }],
  },
  noah: {
    2023: [{ competition: 'LEC 시즌 파이널', result: '준우승' }],
    2024: [{ competition: 'LEC 파이널', result: '준우승' }],
  },
  casting: {},
  gideon: {},
  setab: {},
  teddy: {
    2019: [
      { competition: 'LCK 스프링', result: '우승' },
      { competition: 'LCK 서머', result: '우승' },
    ],
    2020: [{ competition: 'LCK 스프링', result: '우승' }],
    2021: [{ competition: 'LCK 서머', result: '준우승' }],
  },
  namgung: {},
  akaje: {},
  lazyfeel: {
    2025: [{ competition: 'Asia Masters', result: '준우승' }],
  },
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
  doran: 'doran', '최현준': 'doran',
  kanavi: 'kanavi', '서진혁': 'kanavi',
  showmaker: 'showmaker', '허수': 'showmaker',
  smash: 'smash', '신금재': 'smash',
  delight: 'delight', '유환중': 'delight',
  thanatos: 'thanatos', '박승규': 'thanatos',
  vincenzo: 'vincenzo', '하승민': 'vincenzo',
  vicla: 'vicla', '이대광': 'vicla',
  noah: 'noah', '오현택': 'noah',
  casting: 'casting', '신민제': 'casting',
  gideon: 'gideon', '김민성': 'gideon',
  setab: 'setab', '송경진': 'setab',
  teddy: 'teddy', '박진성': 'teddy',
  namgung: 'namgung', '남궁성훈': 'namgung',
  akaje: 'akaje', '최수혁': 'akaje',
  lazyfeel: 'lazyfeel', '쩐바오민': 'lazyfeel',
}

export function getPlayerSeasonAchievements(player: CareerPlayer, season: number): SeasonAchievement[] {
  const names = [player.name, player.koreanName]
    .map((name) => name.trim().toLocaleLowerCase())
    .filter(Boolean)

  const playerKey = names.map((name) => playerAliases[name]).find(Boolean)
  return playerKey ? seasonAchievements[playerKey][season] ?? [] : []
}
