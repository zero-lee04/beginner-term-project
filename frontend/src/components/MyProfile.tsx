/* 로그인 사용자의 개인 정보 조회 및 수정 */

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import type { User } from 'firebase/auth'
import { doc, getDoc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'
import { compressProfilePhoto } from '../data/profilePhoto'

type Props = { user: User; onBack: () => void; onRiotAccountChange: (riotAccount: string) => void }

export default function MyProfile({ user, onBack, onRiotAccountChange }: Props) {
  const [birthDate, setBirthDate] = useState('')
  const [riotAccount, setRiotAccount] = useState('')
  const [photoDataUrl, setPhotoDataUrl] = useState('')
  const [photoFile, setPhotoFile] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')
  const [isLoading, setIsLoading] = useState(true)
  const [isSaving, setIsSaving] = useState(false)
  const [message, setMessage] = useState('')

  useEffect(() => {
    let active = true
    getDoc(doc(db, 'users', user.uid)).then((snapshot) => {
      if (!active || !snapshot.exists()) return
      const profile = snapshot.data()
      setBirthDate(String(profile.birthDate ?? ''))
      setRiotAccount(String(profile.riotAccount ?? ''))
      setPhotoDataUrl(String(profile.photoDataUrl ?? ''))
    }).catch(() => {
      if (active) setMessage('내 정보를 불러오지 못했습니다. Firestore 규칙과 연결을 확인해 주세요.')
    }).finally(() => {
      if (active) setIsLoading(false)
    })
    return () => { active = false }
  }, [user])

  useEffect(() => {
    if (!photoFile) {
      setPhotoPreview('')
      return
    }
    const previewUrl = URL.createObjectURL(photoFile)
    setPhotoPreview(previewUrl)
    return () => URL.revokeObjectURL(previewUrl)
  }, [photoFile])

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setMessage('PNG, JPG, WEBP 이미지 파일을 선택해 주세요.')
      event.currentTarget.value = ''
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('프로필 사진은 5MB 이하로 선택해 주세요.')
      event.currentTarget.value = ''
      return
    }
    setMessage('')
    setPhotoFile(file)
  }

  async function handleSave(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    const normalizedRiotAccount = riotAccount.trim()
    if (!normalizedRiotAccount.includes('#') || normalizedRiotAccount.startsWith('#') || normalizedRiotAccount.endsWith('#')) {
      setMessage('라이엇 계정은 게임 이름#태그 형식으로 입력해 주세요.')
      return
    }

    setIsSaving(true)
    try {
      const nextPhotoDataUrl = photoFile ? await compressProfilePhoto(photoFile) : photoDataUrl || null
      const currentUser = auth.currentUser
      if (!currentUser || currentUser.uid !== user.uid) throw new Error('로그인 상태를 확인해 주세요.')
      await setDoc(doc(db, 'users', user.uid), {
        uid: user.uid,
        photoDataUrl: nextPhotoDataUrl,
        birthDate,
        riotAccount: normalizedRiotAccount,
        email: user.email,
        updatedAt: serverTimestamp(),
      }, { merge: true })
      onRiotAccountChange(normalizedRiotAccount)
      setPhotoDataUrl(nextPhotoDataUrl ?? '')
      setPhotoFile(null)
      setMessage('내 정보가 저장되었습니다.')
    } catch (error) {
      const text = error instanceof Error ? error.message : ''
      setMessage(text.includes('압축') ? text : '정보를 저장하지 못했습니다. Firestore 규칙과 연결을 확인해 주세요.')
    } finally {
      setIsSaving(false)
    }
  }

  return (
    <section className="login-section profile-section">
      <div className="login-background-mark" aria-hidden="true">LCK</div>
      <div className="login-card profile-card">
        <button className="login-back" type="button" onClick={onBack}><span aria-hidden="true">←</span> 홈으로 돌아가기</button>
        <div className="login-kicker"><span /> FAN ACCOUNT</div>
        <h1>내 정보</h1>
        <p className="login-description">계정 정보를 확인하고 수정할 수 있어요.</p>
        {isLoading ? <p className="profile-loading" role="status">내 정보를 불러오는 중...</p> : (
          <form className="login-form" onSubmit={handleSave}>
            <label htmlFor="profile-photo">프로필 사진 <span className="login-optional-label">선택</span></label>
            <div className="profile-photo-picker">
              {photoPreview || photoDataUrl
                ? <img className="profile-photo-preview" src={photoPreview || photoDataUrl} alt="프로필 사진 미리보기" />
                : <span className="profile-photo-placeholder" aria-hidden="true">L</span>}
              <input id="profile-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhotoChange} />
            </div>

            <label htmlFor="profile-birth-date">생년월일</label>
            <input id="profile-birth-date" type="date" autoComplete="bday" max={new Date().toISOString().slice(0, 10)} value={birthDate} onChange={(event) => setBirthDate(event.target.value)} required />

            <label htmlFor="profile-riot-account">라이엇 계정</label>
            <input id="profile-riot-account" type="text" placeholder="게임 이름#태그" value={riotAccount} onChange={(event) => setRiotAccount(event.target.value)} required />

            <label htmlFor="profile-email">이메일</label>
            <input id="profile-email" type="email" value={user.email ?? ''} readOnly />
            <button className="login-submit" type="submit" disabled={isSaving}>{isSaving ? '저장 중...' : '변경사항 저장'} <span aria-hidden="true">↗</span></button>
            {message && <p className="login-feedback" role="status">{message}</p>}
          </form>
        )}
        <p className="login-preview-note">내 계정의 정보만 조회하고 수정할 수 있습니다.</p>
      </div>
    </section>
  )
}
