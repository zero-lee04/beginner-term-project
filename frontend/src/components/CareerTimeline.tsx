/* 선수 커리어 타임라인 */

import { useEffect, type CSSProperties } from 'react'
import { getPlayerCareer } from '../data/lck'
import { getPlayerSeasonAchievements } from '../data/playerAchievements'
import { getPlayerCareerBackground, getPlayerProfileLinks } from '../data/playerProfiles'
import type { CareerPlayer } from '../types'
import PlayerProfileDetails from './PlayerProfileDetails'

type Props = {
  player: CareerPlayer
  onClose: () => void
  onSelectAchievement: (year: number, eventName: string, teamId: string) => void
}

export default function CareerTimeline({ player, onClose, onSelectAchievement }: Props) {
  const career = getPlayerCareer(player)
  const profileLinks = getPlayerProfileLinks(player)
  const careerBackground = getPlayerCareerBackground(player)

  useEffect(() => {
    function closeOnEscape(event: KeyboardEvent) {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', closeOnEscape)
    return () => window.removeEventListener('keydown', closeOnEscape)
  }, [onClose])

  return (
    <div className="career-overlay" onClick={onClose}>
      <section className="career-dialog" role="dialog" aria-modal="true" aria-labelledby="career-title" onClick={(event) => event.stopPropagation()}>
        {careerBackground && <img
          className={`career-background-image${player.name.trim().toLowerCase() === 'raptor' || player.koreanName.trim() === '전어진' ? ' career-background-image-inverted' : ''}`}
          src={`${import.meta.env.BASE_URL}${careerBackground.replace(/^\/+/, '')}`}
          alt=""
          aria-hidden="true"
        />}
        <button className="career-close" type="button" onClick={onClose} aria-label="타임라인 닫기">×</button>
        <p className="career-kicker">PLAYER JOURNEY</p>
        <h2 id="career-title">{player.name}<span> CAREER</span></h2>
        {player.koreanName && <p className="career-real-name">{player.koreanName}</p>}
        <PlayerProfileDetails key={player.name} links={profileLinks} />
        {career.length > 0 ? (
          <ol className="career-list">
            {career.map((entry, index) => (
              <li className="career-entry" key={`${entry.season}-${entry.teamId}-${entry.league}-${entry.label}`}>
                <span className="career-marker" style={{ '--career-accent': entry.accent } as CSSProperties} />
                <span className="career-year">{entry.season}</span>
                <span className={`career-team-logo${entry.teamId === 'dn' ? ' career-team-logo-dn' : ''}`}>
                  {entry.teamLogo
                    ? <img src={entry.teamLogo} alt="" />
                    : entry.teamMark
                      ? <span className="career-team-mark" style={{ '--career-accent': entry.accent } as CSSProperties}>{entry.teamMark}</span>
                      : <img src={`${import.meta.env.BASE_URL}teams/${entry.teamId}.png`} alt="" />}
                </span>
                <span className="career-entry-info">
                  <strong>{entry.teamShortName}</strong>
                  <span>{entry.league === 'LCK CL' ? 'LCK 챌린저스' : entry.league} · {entry.role}</span>
                  {getPlayerSeasonAchievements(player, entry.season).length > 0 && (
                    <span className="career-achievement-list">
                      {getPlayerSeasonAchievements(player, entry.season).map((achievement) => (
                        <button
                          type="button"
                          className={`career-achievement career-achievement-${achievement.result === '우승' ? 'champion' : 'runner-up'}`}
                          key={`${entry.season}-${achievement.competition}`}
                          onClick={() => onSelectAchievement(entry.season, achievement.competition, entry.teamId)}
                          aria-label={`${entry.season} ${achievement.competition} ${achievement.result} 결과 페이지로 이동`}
                        >
                          {achievement.competition} {achievement.result}
                        </button>
                      ))}
                    </span>
                  )}
                </span>
                {entry.season === 2027 && <span className="career-projection">전망</span>}
                {index < career.length - 1 && <span className="career-connector" aria-hidden="true" />}
              </li>
            ))}
          </ol>
        ) : <p className="career-empty">등록된 시즌별 이력이 아직 없습니다.</p>}
        <p className="career-note">등록된 시즌 로스터와 해외 리그 경력을 기준으로 표시하며, 2027 표시는 전망 로스터입니다.</p>
      </section>
    </div>
  )
}
