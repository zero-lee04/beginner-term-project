/* LCK 앱의 데이터 접근과 변환에 사용하는 디자인 패턴 */

import { collection, onSnapshot, orderBy, query, type DocumentData, type QueryDocumentSnapshot } from 'firebase/firestore'
import { db } from '../firebase'
import type { RosterPlayer, Team } from '../types'
import { getLocalRoster, getSeasonRosterData, teams } from './lck'

type TeamInput = Partial<Team> & { id: string }
type PlayerInput = Partial<RosterPlayer> & { id: string }

// Factory: 외부 데이터의 누락 필드를 채워 앱에서 쓸 객체를 생성합니다.
export function createTeam(input: TeamInput): Team {
  const fallback = teams.find((team) => team.id === input.id)
  return {
    id: input.id,
    name: String(input.name ?? fallback?.name ?? input.id),
    shortName: String(input.shortName ?? fallback?.shortName ?? input.id.toUpperCase()),
    mark: String(input.mark ?? fallback?.mark ?? input.id.slice(0, 1).toUpperCase()),
    accent: String(input.accent ?? fallback?.accent ?? '#e84048'),
    motto: String(input.motto ?? fallback?.motto ?? ''),
    logo: input.logo ? String(input.logo) : fallback?.logo,
  }
}

export function createRosterPlayer(input: PlayerInput, index: number): RosterPlayer {
  const sortOrder = Number(input.sortOrder ?? index + 1)
  return {
    id: input.id,
    league: String(input.league ?? 'LCK'),
    role: String(input.role ?? ''),
    label: String(input.label ?? ''),
    name: String(input.name ?? ''),
    koreanName: String(input.koreanName ?? ''),
    number: String(input.number ?? String(sortOrder).padStart(2, '0')),
    sortOrder,
  }
}

// Adapter: Firestore 문서 스냅샷을 도메인 타입으로 변환합니다.
export class FirestoreSeasonAdapter {
  static team(document: QueryDocumentSnapshot<DocumentData>): Team {
    return createTeam({ id: document.id, ...document.data() })
  }

  static player(document: QueryDocumentSnapshot<DocumentData>, index: number): RosterPlayer {
    return createRosterPlayer({ id: document.id, ...document.data() }, index)
  }
}

export type DataObserver<T> = (value: T) => void
export type DataErrorObserver = (error: Error) => void
export type Unsubscribe = () => void

// Repository: 컴포넌트가 로컬 JSON과 Firestore 경로를 직접 알지 않도록 감쌉니다.
export interface SeasonRepository {
  watchSeasons(next: DataObserver<number[]>, error: DataErrorObserver): Unsubscribe
  watchTeams(season: number, next: DataObserver<Team[]>, error: DataErrorObserver): Unsubscribe
  watchRoster(season: number, teamId: string, next: DataObserver<RosterPlayer[]>, error: DataErrorObserver): Unsubscribe
}

class FirestoreSeasonRepository implements SeasonRepository {
  watchSeasons(next: DataObserver<number[]>, error: DataErrorObserver): Unsubscribe {
    return onSnapshot(collection(db, 'seasons'), (snapshot) => {
      const remoteYears = snapshot.docs.map((document) => Number(document.id)).filter(Number.isInteger)
      next(Array.from(new Set([...remoteYears, 2018, 2019, 2020, 2021, 2022, 2023, 2024, 2025, 2026, 2027])).sort((a, b) => b - a))
    }, error)
  }

  watchTeams(season: number, next: DataObserver<Team[]>, error: DataErrorObserver): Unsubscribe {
    const localTeams = getSeasonRosterData(season)?.teams.map((team) => createTeam(team)) ?? []
    return onSnapshot(collection(db, 'seasons', String(season), 'teams'), (snapshot) => {
      const remoteTeams = snapshot.docs.map(FirestoreSeasonAdapter.team)
      // Prefer the complete Firestore season; keep the bundled snapshot as an offline/seed fallback.
      next(localTeams.length > 0 && remoteTeams.length < 10 ? localTeams : remoteTeams)
    }, (firestoreError) => {
      if (localTeams.length > 0) next(localTeams)
      else error(firestoreError)
    })
  }

  watchRoster(season: number, teamId: string, next: DataObserver<RosterPlayer[]>, error: DataErrorObserver): Unsubscribe {
    const localPlayers = getLocalRoster(season, teamId)
      .filter((player) => !player.league || player.league.trim().toUpperCase() === 'LCK')
    const rosterQuery = query(collection(db, 'seasons', String(season), 'teams', teamId, 'players'), orderBy('sortOrder'))
    return onSnapshot(rosterQuery, (snapshot) => {
      const remotePlayers = snapshot.docs
        .map(FirestoreSeasonAdapter.player)
        .filter((player) => !player.league || player.league.trim().toUpperCase() === 'LCK')
      // Challengers entries stay in Firestore but the first-team roster screen shows LCK players only.
      next(localPlayers.length > 0 && remotePlayers.length < 5 ? localPlayers : remotePlayers)
    }, (firestoreError) => {
      if (localPlayers.length > 0) next(localPlayers)
      else error(firestoreError)
    })
  }
}

// Facade: 화면은 한 곳의 간단한 API로 시즌·팀·로스터를 구독합니다.
export class LckCatalogFacade {
  private readonly repository: SeasonRepository

  constructor(repository: SeasonRepository) {
    this.repository = repository
  }

  watchSeasons(next: DataObserver<number[]>, error: DataErrorObserver): Unsubscribe {
    return this.repository.watchSeasons(next, error)
  }

  watchTeams(season: number, next: DataObserver<Team[]>, error: DataErrorObserver): Unsubscribe {
    return this.repository.watchTeams(season, next, error)
  }

  watchRoster(season: number, teamId: string, next: DataObserver<RosterPlayer[]>, error: DataErrorObserver): Unsubscribe {
    return this.repository.watchRoster(season, teamId, next, error)
  }
}

// App-wide service instance: the module provides one shared facade/repository.
export const lckCatalog = new LckCatalogFacade(new FirestoreSeasonRepository())

// Strategy: player and team matching stay separate so each can evolve independently.
export const playerSearchStrategy = (player: { name: string; koreanName: string }, queryText: string) => {
  const query = queryText.trim().toLocaleLowerCase()
  return player.name.toLocaleLowerCase().includes(query) || player.koreanName.includes(queryText.trim())
}

export const teamSearchStrategy = (team: Team, queryText: string, aliases: string[]) => {
  const query = queryText.trim().toLocaleLowerCase()
  return [team.name, team.shortName, team.id, ...aliases].some((value) => value.toLocaleLowerCase().includes(query))
}
