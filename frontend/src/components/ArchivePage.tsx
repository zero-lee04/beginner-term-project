import { useState } from 'react'
import { leagueSeasons, type LeagueResultRecord } from '../data/leagueResults'

type Props = {
  record: LeagueResultRecord | null
  onSelectRecord: (record: LeagueResultRecord) => void
  onBack: () => void
}

const archiveRecords: LeagueResultRecord[] = leagueSeasons.flatMap((season) =>
  season.events.flatMap((event) =>
    event.finalists.map((finalist) => ({
      ...finalist,
      year: season.year,
      eventName: event.name,
    })),
  ),
).sort((first, second) => second.year - first.year)
const archiveYearRange = `${Math.min(...archiveRecords.map(({ year }) => year))}—${Math.max(...archiveRecords.map(({ year }) => year))}`

function recordKey(record: LeagueResultRecord) {
  return [record.year, record.eventName, record.id, record.result].join('-')
}

function getArchiveImagePaths(record: LeagueResultRecord) {
  return record.imagePaths?.length ? record.imagePaths : record.imagePath ? [record.imagePath] : []
}

function ArchiveImage({ record, imagePath }: { record: LeagueResultRecord; imagePath?: string }) {
  const path = imagePath ?? getArchiveImagePaths(record)[0]

  return path ? (
    <img
      className="archive-photo"
      src={import.meta.env.BASE_URL + path.replace(/^\/+/, '')}
      alt={record.year + ' ' + record.eventName + ' ' + record.result + ' ' + record.name + ' 사진'}
    />
  ) : (
    <div className="archive-photo-placeholder">
      {record.logo ? (
        <img src={import.meta.env.BASE_URL + record.logo.replace(/^\/+/, '')} alt="" />
      ) : (
        <span>{record.shortName.slice(0, 3)}</span>
      )}
      <small>PHOTO TO BE ADDED</small>
    </div>
  )
}

function ArchivePhotoSlider({ record }: { record: LeagueResultRecord }) {
  const imagePaths = getArchiveImagePaths(record)
  const [activeIndex, setActiveIndex] = useState(0)

  if (imagePaths.length === 0) {
    return <div className="archive-photo-slider"><ArchiveImage record={record} /></div>
  }

  const moveSlide = (direction: -1 | 1) => {
    setActiveIndex((current) => (current + direction + imagePaths.length) % imagePaths.length)
  }

  return (
    <div className="archive-photo-slider" aria-label={`${record.year} ${record.eventName} ${record.name} 사진`}>
      <ArchiveImage key={imagePaths[activeIndex]} record={record} imagePath={imagePaths[activeIndex]} />
      {imagePaths.length > 1 && <>
        <button className="archive-slider-arrow archive-slider-arrow-prev" type="button" aria-label="이전 사진" onClick={() => moveSlide(-1)}>
          <span aria-hidden="true">‹</span>
        </button>
        <button className="archive-slider-arrow archive-slider-arrow-next" type="button" aria-label="다음 사진" onClick={() => moveSlide(1)}>
          <span aria-hidden="true">›</span>
        </button>
        <span className="archive-slider-count" aria-live="polite">{String(activeIndex + 1).padStart(2, '0')} / {String(imagePaths.length).padStart(2, '0')}</span>
      </>}
    </div>
  )
}

export default function ArchivePage({ record, onSelectRecord, onBack }: Props) {
  if (record) {
    return (
      <section className="archive-page archive-detail-page">
        <button className="archive-back" type="button" onClick={onBack}>← ALL ARCHIVE</button>
        <div className="archive-detail-heading">
          <p className="eyebrow">{record.year} · {record.eventName}</p>
          <h1><span>{record.result}</span> {record.name}</h1>
          <p>{record.result === '우승' ? '대회의 우승팀 기록과 기념 사진입니다.' : '대회의 준우승팀 기록과 기념 사진입니다.'}</p>
        </div>
        <div className="archive-detail-photo"><ArchivePhotoSlider key={recordKey(record)} record={record} /></div>
      </section>
    )
  }

  return (
    <section className="archive-page" id="archive">
      <header className="archive-heading">
        <div>
          <p className="eyebrow">MOMENTS WORTH KEEPING</p>
          <h1>PHOTO <span>ARCHIVE</span></h1>
          <p>시즌과 대회를 구분하지 않고 결승 사진을 한곳에 모았습니다.</p>
        </div>
        <span>{archiveYearRange} · {archiveRecords.length} RECORDS</span>
      </header>
      <div className="archive-card-grid">
        {archiveRecords.map((item) => (
          <button className="archive-card" type="button" key={recordKey(item)} onClick={() => onSelectRecord(item)}>
            <ArchiveImage record={item} />
            <span className={'archive-card-result archive-card-result-' + (item.result === '우승' ? 'champion' : 'runner-up')}>{item.result}</span>
            <strong>{item.name}</strong>
            <span className="archive-card-meta">{item.year} · {item.eventName}</span>
          </button>
        ))}
      </div>
    </section>
  )
}
