/* 로그인 화면 */

import { useEffect, useState, type ChangeEvent, type FormEvent } from 'react'
import { createUserWithEmailAndPassword, deleteUser, signInWithEmailAndPassword } from 'firebase/auth'
import { doc, serverTimestamp, setDoc } from 'firebase/firestore'
import { auth, db } from '../firebase'
import { compressProfilePhoto } from '../data/profilePhoto'

type Props = {
  onBack: () => void
  onAuthSuccess: () => void
}

export default function LoginScreen({ onBack, onAuthSuccess }: Props) {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [message, setMessage] = useState('')
  const [isSignUp, setIsSignUp] = useState(false)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [birthDate, setBirthDate] = useState('')
  const [riotAccount, setRiotAccount] = useState('')
  const [profilePhoto, setProfilePhoto] = useState<File | null>(null)
  const [photoPreview, setPhotoPreview] = useState('')

  useEffect(() => {
    if (!profilePhoto) {
      setPhotoPreview('')
      return
    }
    const preview = URL.createObjectURL(profilePhoto)
    setPhotoPreview(preview)
    return () => URL.revokeObjectURL(preview)
  }, [profilePhoto])

  function handlePhotoChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.currentTarget.files?.[0] ?? null
    if (!file) return
    if (!['image/png', 'image/jpeg', 'image/webp'].includes(file.type)) {
      setMessage('이미지 파일을 선택해 주세요.')
      event.currentTarget.value = ''
      return
    }
    if (file.size > 5 * 1024 * 1024) {
      setMessage('프로필 사진은 5MB 이하로 선택해 주세요.')
      event.currentTarget.value = ''
      return
    }
    setMessage('')
    setProfilePhoto(file)
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)
    try {
      if (isSignUp) {
        const normalizedRiotAccount = riotAccount.trim()
        if (!normalizedRiotAccount.includes('#') || normalizedRiotAccount.startsWith('#') || normalizedRiotAccount.endsWith('#')) {
          setMessage('라이엇 계정은 게임 이름#태그 형식으로 입력해 주세요.')
          return
        }

        const photoDataUrl = profilePhoto ? await compressProfilePhoto(profilePhoto) : null
        const credential = await createUserWithEmailAndPassword(auth, email.trim(), password)
        try {
          await setDoc(doc(db, 'users', credential.user.uid), {
            uid: credential.user.uid,
            photoDataUrl,
            birthDate,
            riotAccount: normalizedRiotAccount,
            email: email.trim(),
            createdAt: serverTimestamp(),
          })
        } catch (profileError) {
          await deleteUser(credential.user).catch(() => undefined)
          throw profileError
        }
      } else {
        await signInWithEmailAndPassword(auth, email.trim(), password)
      }
      onAuthSuccess()
    } catch (error) {
      const code = (error as { code?: string }).code
      const messages: Record<string, string> = {
        'auth/email-already-in-use': '이미 가입된 이메일입니다. 로그인해 주세요.',
        'auth/invalid-email': '이메일 주소를 확인해 주세요.',
        'auth/invalid-credential': '이메일 또는 비밀번호가 올바르지 않습니다.',
        'auth/weak-password': '비밀번호는 6자 이상으로 설정해 주세요.',
        'auth/too-many-requests': '로그인 시도가 많습니다. 잠시 후 다시 시도해 주세요.',
        'auth/operation-not-allowed': 'Firebase 콘솔에서 이메일/비밀번호 로그인을 활성화해 주세요.',
        'auth/network-request-failed': '네트워크 연결을 확인해 주세요.',
      }
      const errorMessage = error instanceof Error && error.message.includes('압축')
        ? error.message
        : messages[code ?? ''] ?? (isSignUp
        ? '회원가입 또는 프로필 저장에 실패했습니다. Firebase 설정과 보안 규칙을 확인해 주세요.'
        : '인증에 실패했습니다. 잠시 후 다시 시도해 주세요.')
      setMessage(errorMessage)
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section className="login-section">
      <div className="login-background-mark" aria-hidden="true">LCK</div>
      <div className="login-card">
        <button className="login-back" type="button" onClick={onBack}><span aria-hidden="true">←</span> 홈으로 돌아가기</button>
        <div className="login-kicker"><span /> LCK FAN ACCOUNT</div>
        <div className="login-monogram" aria-hidden="true">L</div>
        <h1>다시, 협곡으로.</h1>
        <p className="login-description">{isSignUp
          ? <>계정을 만들고 좋아하는 팀과 함께<br />LCK를 더 가까이 즐겨보세요.</>
          : <>로그인하고 좋아하는 팀과 함께<br />LCK를 더 가까이 즐겨보세요.</>}</p>
        <form className="login-form" onSubmit={handleSubmit}>
          {isSignUp && <>
            <label htmlFor="signup-photo">프로필 사진 <span className="login-optional-label">선택</span></label>
            <div className="profile-photo-picker">
              {photoPreview
                ? <img className="profile-photo-preview" src={photoPreview} alt="프로필 사진 미리보기" />
                : <span className="profile-photo-placeholder" aria-hidden="true">+</span>}
              <input id="signup-photo" type="file" accept="image/png,image/jpeg,image/webp" onChange={handlePhotoChange} />
            </div>

            <label htmlFor="signup-birth-date">생년월일</label>
            <input id="signup-birth-date" type="date" autoComplete="bday" max={new Date().toISOString().slice(0, 10)} value={birthDate} onChange={(event) => setBirthDate(event.target.value)} required />

            <label htmlFor="signup-riot-account">라이엇 계정</label>
            <input id="signup-riot-account" type="text" placeholder="게임 이름#태그 (예: Faker#KR1)" value={riotAccount} onChange={(event) => setRiotAccount(event.target.value)} required />
          </>}
          <label htmlFor="login-email">이메일</label>
          <input id="login-email" type="email" autoComplete="email" placeholder="name@example.com" value={email} onChange={(event) => setEmail(event.target.value)} required />
          <label htmlFor="login-password">비밀번호</label>
          <input id="login-password" type="password" autoComplete={isSignUp ? 'new-password' : 'current-password'} minLength={6} placeholder="비밀번호를 입력하세요 (6자 이상)" value={password} onChange={(event) => setPassword(event.target.value)} required />
          <button className="login-submit" type="submit" disabled={isSubmitting}>{isSubmitting ? '처리 중...' : isSignUp ? '회원가입' : '로그인'} <span aria-hidden="true">↗</span></button>
          {message && <p className="login-feedback" role="alert">{message}</p>}
        </form>
        <p className="login-preview-note login-account-switch">
          {isSignUp ? '이미 계정이 있으신가요? ' : '계정이 없으신가요? '}
          <button type="button" onClick={() => { setIsSignUp((current) => !current); setMessage('') }}>
            {isSignUp ? '로그인' : '회원가입'}
          </button>
        </p>
      </div>
    </section>
  )
}
