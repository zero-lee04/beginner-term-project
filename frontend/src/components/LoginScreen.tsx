/* 로그인 화면 */

import { useState, type FormEvent } from 'react'
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth'
import { auth } from '../firebase'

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

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setMessage('')
    setIsSubmitting(true)
    try {
      if (isSignUp) await createUserWithEmailAndPassword(auth, email.trim(), password)
      else await signInWithEmailAndPassword(auth, email.trim(), password)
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
      setMessage(messages[code ?? ''] ?? '인증에 실패했습니다. 잠시 후 다시 시도해 주세요.')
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
