import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useAuth } from '../../lib/auth'

export default function AuthModal() {
  const { isOpen, closeAuth, signIn, signUp } = useAuth()
  const [mode, setMode] = useState<'login' | 'signup'>('login')
  const [fullName, setFullName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')
  const [notice, setNotice] = useState('')

  useEffect(() => {
    if (!isOpen) return
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && closeAuth()
    window.addEventListener('keydown', onKey)
    return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey) }
  }, [isOpen, closeAuth])

  // Reset transient state when opening/closing.
  useEffect(() => { if (!isOpen) { setError(''); setNotice(''); setBusy(false) } }, [isOpen])

  if (!isOpen) return null

  const submit = async (e: React.FormEvent) => {
    e.preventDefault()
    setError(''); setNotice(''); setBusy(true)
    const res = mode === 'login'
      ? await signIn(email, password)
      : await signUp(email, password, fullName)
    setBusy(false)
    if (res.error) setError(res.error)
    else if ('needsConfirm' in res && res.needsConfirm) setNotice('Almost there — check your email to confirm your account.')
  }

  return createPortal(
    <div onClick={closeAuth} className="fixed inset-0 z-[250] flex items-center justify-center" style={{ background: 'rgba(15,15,14,0.6)', backdropFilter: 'blur(4px)', padding: '24px', animation: 'qv-fade 0.2s ease' }}>
      <div onClick={(e) => e.stopPropagation()} className="bg-white rounded-[24px] relative w-full" style={{ maxWidth: '420px', padding: '32px', boxShadow: '0 24px 80px rgba(0,0,0,0.35)', animation: 'qv-pop 0.24s cubic-bezier(0.2,0.9,0.3,1.2)' }}>
        <button onClick={closeAuth} aria-label="Close" className="absolute flex items-center justify-center rounded-full" style={{ top: '18px', right: '18px', width: '32px', height: '32px', background: '#f4f4f0' }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#191917" strokeWidth="2.2"><path d="M18 6 6 18M6 6l12 12" /></svg>
        </button>

        <img src="/logo.svg" alt="Ronsho" style={{ height: '26px', marginBottom: '18px' }} />
        <h2 className="font-bold mb-1" style={{ fontSize: '22px' }}>{mode === 'login' ? 'Welcome back' : 'Create your account'}</h2>
        <p style={{ fontSize: '14px', color: '#888', marginBottom: '22px' }}>
          {mode === 'login' ? 'Sign in to continue to Ronsho.' : 'Join Ronsho to order, save styles and track deliveries.'}
        </p>

        <form onSubmit={submit} className="flex flex-col gap-3">
          {mode === 'signup' && (
            <input required placeholder="Full name" value={fullName} onChange={(e) => setFullName(e.target.value)} style={inp} />
          )}
          <input required type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} style={inp} />
          <input required type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} style={inp} minLength={6} />

          {error && <p style={{ fontSize: '13px', color: '#c0392b' }}>{error}</p>}
          {notice && <p style={{ fontSize: '13px', color: '#15803D' }}>{notice}</p>}

          <button type="submit" disabled={busy} className="rounded-full font-semibold" style={{ height: '48px', background: '#FFC015', color: '#191917', fontSize: '15px', marginTop: '4px', opacity: busy ? 0.7 : 1 }}>
            {busy ? 'Please wait…' : mode === 'login' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <p style={{ fontSize: '13px', color: '#888', textAlign: 'center', marginTop: '18px' }}>
          {mode === 'login' ? "New to Ronsho? " : 'Already have an account? '}
          <button
            onClick={() => { setMode(mode === 'login' ? 'signup' : 'login'); setError(''); setNotice('') }}
            className="font-semibold"
            style={{ color: '#191917' }}
          >
            {mode === 'login' ? 'Create an account' : 'Sign in'}
          </button>
        </p>
      </div>
    </div>,
    document.body,
  )
}

const inp: React.CSSProperties = {
  width: '100%', padding: '13px 16px', borderRadius: '12px', border: '1.5px solid #e8e8e4', outline: 'none', fontSize: '14px',
}
