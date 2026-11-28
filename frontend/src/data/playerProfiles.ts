/* 선수별 SNS, 방송국, 대표 게임 계정 링크 */

import type { CareerPlayer } from '../types'

export type PlayerProfileLink = {
  category: string
  title: string
  href: string
}

type PlayerProfile = {
  names: string[]
  links: PlayerProfileLink[]
  careerBackground?: string
}

const playerProfiles: PlayerProfile[] = [
  {
    names: ['zeus', '최우제'],
    careerBackground: 'playersign/zeus_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @godthunderzeus', href: 'https://www.instagram.com/godthunderzeus/' },
      { category: '개인 방송국', title: 'SOOP · 제우스', href: 'https://www.sooplive.com/station/kcphy0909rk' },
      { category: '대표 LoL 아이디', title: 'Athene #lll · LOL.PS 검색 ↗', href: 'https://lol.ps/summoner/Athene%20_lll?region=kr' },
    ],
  },
  {
    names: ['doran', '최현준'],
    careerBackground: 'playersign/doran_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @choi_doran', href: 'https://www.instagram.com/choi_doran/' },
      { category: '개인 방송국', title: 'SOOP · 도란도라아안', href: 'https://www.sooplive.com/station/choi15778' },
      { category: '대표 LoL 아이디', title: '어리고싶다#KR1 · LOL.PS에서 검색 ↗', href: 'https://lol.ps/summoner/unknown?pid=eBWyzenGMo1MffcTjqVXi4EOsJraaz8HeMcARhN_UtdQvSC0DOcv5eoDn-Aio5itjko9cDyVOlfLOw&region=kr' },
    ],
  },
  {
    names: ['oner', '문현준'],
    careerBackground: 'playersign/oner_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @t1_oner', href: 'https://www.instagram.com/t1_oner/' },
      { category: '개인 방송국', title: 'SOOP · onerrrr', href: 'https://www.sooplive.com/station/ansguswns519' },
      { category: '대표 LoL 아이디', title: '오 너 #111 · LOL.PS 검색 ↗', href: 'https://lol.ps/summoner/unknown?pid=EUHsoOan4Z4i8No88hdBFinXKE_uLRoel8mVxvU7gsnrTeGmBsMnVR_fPQvLMi6NCPu9Pxjqb1neDQ&region=kr' },
      { category: 'Youtube', title: '이리오너라', href: 'https://www.youtube.com/@comehere_oner' },
    ],
  },
  {
    names: ['faker', '이상혁'],
    careerBackground: 'playersign/faker_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @faker', href: 'https://www.instagram.com/faker/' },
      { category: '개인 방송국', title: 'SOOP · Faker', href: 'https://www.sooplive.com/station/faker' },
      { category: '대표 LoL 아이디', title: 'Hide on bush #KR1 ↗', href: 'https://lol.ps/summoner/unknown?pid=BDw5mamKID6QgDunATA0eNiZmHvm0ZGNse4OfGwc05eY4UYeu9cErbjix3w3_LgTDqfz3aY2xsADXw&region=kr' },
      { category: 'Youtube', title: 'T1 Faker', href: 'https://www.youtube.com/@T1_Faker' },
    ],
  },
  {
    names: ['ruler', '박재혁'],
    careerBackground: 'playersign/ruler_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @lol_ruler98', href: 'https://www.instagram.com/lol_ruler98/' },
      { category: '개인 방송국', title: 'SOOP · Ruler', href: 'https://www.sooplive.com/station/pwh9811' },
      { category: '대표 LoL 아이디', title: 'GEN Ruler · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/GEN%20Ruler?region=kr' },
    ],
  },
  {
    names: ['chovy', '정지훈'],
    careerBackground: 'playersign/chovy_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @chovy_jihun', href: 'https://www.instagram.com/chovy_jihun/' },
      { category: '개인 방송국', title: 'SOOP · 쵸비', href: 'https://www.sooplive.com/station/wlgnsdl0303' },
      { category: '대표 LoL 아이디', title: 'GEN Chovy · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/GEN%20Chovy?region=kr' },
    ],
  },
  {
    names: ['siwoo', '전시우'],
    links: [
      { category: '개인 SNS', title: 'Instagram · @j_siwoo1124', href: 'https://www.instagram.com/j_siwoo1124/' },
      { category: '개인 방송국', title: 'SOOP · Siwoo', href: 'https://www.sooplive.com/station/siwoojun1234' },
      { category: '대표 LoL 아이디', title: 'Siwoo#Siu · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/Siwoo%23Siu?region=kr' },
    ],
  },
  {
    names: ['sharvel', '김단우'],
    links: [
      { category: '개인 SNS', title: 'Instagram · @sharvel_danu', href: 'https://www.instagram.com/sharvel_danu/' },
      { category: '개인 방송국', title: 'SOOP · 샤벨', href: 'https://www.sooplive.com/station/sahkkk' },
      { category: '대표 LoL 아이디', title: 'Sharvel#KR1 · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/Sharvel%23KR1?region=kr' },
    ],
  },
  {
    names: ['raptor', '전어진'],
    careerBackground: 'playersign/raptor_sign.png',
    links: [],
  },
  {
    names: ['kellin', '김형규'],
    careerBackground: 'playersign/kellin_sign.png',
    links: [],
  },
  {
    names: ['bdd', '곽보성'],
    careerBackground: 'playersign/bdd_sign.png',
    links: [],
  },
  {
    names: ['cloud', '문현호'],
    careerBackground: 'playersign/cloud_sign.png',
    links: [
      { category: '개인 방송국', title: 'SOOP · Cloud', href: 'https://www.sooplive.com/station/rotk2735' },
      { category: '대표 LoL 아이디', title: 'GEN 구름#KR3 · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/GEN%20%EA%B5%AC%EB%A6%84%23KR3?region=kr' },
    ],
  },
  {
    names: ['kiin', '김기인'],
    careerBackground: 'playersign/kiin_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @lol_kiin', href: 'https://www.instagram.com/lol_kiin/' },
      { category: '개인 방송국', title: 'SOOP · Kiin', href: 'https://www.sooplive.com/station/rldls5656' },
      { category: '대표 LoL 아이디', title: 'GEN Kiin · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/GEN%20Kiin?region=kr' },
    ],
  },
  {
    names: ['canyon', '김건부'],
    careerBackground: 'playersign/canyon_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @lol_canyon', href: 'https://www.instagram.com/lol_canyon/' },
      { category: '개인 방송국', title: 'SOOP · Canyon', href: 'https://www.sooplive.com/station/rjsqn0618' },
      { category: '대표 LoL 아이디', title: 'GEN Canyon · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/GEN%20Canyon?region=kr' },
    ],
  },
  {
    names: ['duro', '주민규'],
    careerBackground: 'playersign/duro_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @kr_duro', href: 'https://www.instagram.com/kr_duro/' },
      { category: '개인 방송국', title: 'SOOP · Duro', href: 'https://www.sooplive.com/station/jmg3495' },
      { category: '대표 LoL 아이디', title: 'Duro#Gen · LOL.PS에서 검색 ↗', href: 'https://lol.ps/candidates/Duro%23Gen?region=kr' },
    ],
  },
  {
    names: ['peyz', '김수환'],
    careerBackground: 'playersign/peyz_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @lol_peyz', href: 'https://www.instagram.com/lol_peyz/' },
      { category: '개인 방송국', title: 'SOOP · 페이즈으', href: 'https://www.sooplive.com/station/rlantnghks' },
      { category: '대표 LoL 아이디', title: 'Peyz #KR11 · LOL.PS 검색 ↗', href: 'https://lol.ps/summoner/Peyz%20_KR11?region=kr' },
    ],
  },
  {
    names: ['gumayusi', '이민형'],
    links: [
      { category: '개인 SNS', title: 'Instagram · @t1_gumayusi', href: 'https://www.instagram.com/t1_gumayusi/' },
      { category: '개인 방송국', title: 'Chzzk · HLE Gumayusi', href: 'https://chzzk.naver.com/7c802d1b0c9c2872952fe1b8ba4268bd' },
      { category: '대표 LoL 아이디', title: 'HLE Gumayusi #0298 · LOL.PS에서 검색 ↗', href: 'https://lol.ps/summoner/HLE%20Gumayusi%20_0298?region=kr' },
      { category: 'Youtube', title: 'Gumayusi', href: 'https://www.youtube.com/@Gumayusi_Official' },
    ],
  },
  {
    names: ['keria', '류민석'],
    careerBackground: 'playersign/keria_sign.png',
    links: [
      { category: '개인 SNS', title: 'Instagram · @keria_minseok', href: 'https://www.instagram.com/keria_minseok/' },
      { category: '개인 방송국', title: 'SOOP · 케리아아', href: 'https://www.sooplive.com/station/fbalstjr1234' },
      { category: '대표 LoL 아이디', title: 'Keria · LOL.PS에서 검색 ↗', href: 'https://lol.ps/' },
      { category: 'Youtube', title: 'T1 Keria', href: 'https://www.youtube.com/@T1Keria' },
    ],
  },
]

export function getPlayerProfileLinks(player: CareerPlayer): PlayerProfileLink[] {
  const names = [player.name, player.koreanName]
    .map((name) => name.trim().toLocaleLowerCase())
    .filter(Boolean)

  return playerProfiles.find((profile) =>
    profile.names.some((name) => names.includes(name.toLocaleLowerCase())),
  )?.links ?? []
}

export function getPlayerCareerBackground(player: CareerPlayer): string | undefined {
  const names = [player.name, player.koreanName]
    .map((name) => name.trim().toLocaleLowerCase())
    .filter(Boolean)

  return playerProfiles.find((profile) =>
    profile.names.some((name) => names.includes(name.toLocaleLowerCase())),
  )?.careerBackground
}
