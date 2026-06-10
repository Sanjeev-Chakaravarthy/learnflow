'use client'

import { useState, useTransition, Suspense } from 'react'
import { useRouter, useSearchParams } from 'next/navigation'
import { motion, AnimatePresence } from 'framer-motion'
import { login, signup } from '@/actions/auth'
import { supabaseClient } from '@/lib/supabase/client'
import { Sparkles, KeyRound, Mail, User, Info, ArrowRight, UserPlus, LogIn, Flame, Trophy, Cpu } from 'lucide-react'

function LoginPageContent() {
  const router = useRouter()
  const searchParams = useSearchParams()
  const [isLogin, setIsLogin] = useState(true)
  const [isPending, startTransition] = useTransition()

  // Form states
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fullName, setFullName] = useState('')
  const [username, setUsername] = useState('')
  const [errorMsg, setErrorMsg] = useState(searchParams.get('error') || '')
  const [successMsg, setSuccessMsg] = useState('')

  const handleToggleMode = () => {
    setIsLogin(!isLogin)
    setErrorMsg('')
    setSuccessMsg('')
    setEmail('')
    setPassword('')
    setFullName('')
    setUsername('')
  }

  const handleGoogleLogin = async () => {
    setErrorMsg('')
    setSuccessMsg('')
    try {
      if (!supabaseClient) {
        setErrorMsg('Supabase client is not initialized')
        return
      }
      const { error } = await supabaseClient.auth.signInWithOAuth({
        provider: 'google',
        options: {
          redirectTo: `${window.location.origin}/auth/callback`,
        },
      })
      if (error) {
        setErrorMsg(error.message)
      }
    } catch (err) {
      const error = err as Error
      setErrorMsg(error.message || 'An unexpected error occurred during Google sign in')
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setErrorMsg('')
    setSuccessMsg('')

    if (!email || !password) {
      setErrorMsg('Please enter email and password')
      return
    }

    if (!isLogin && (!fullName || !username)) {
      setErrorMsg('Full Name and Username are required for signup')
      return
    }

    startTransition(async () => {
      try {
        if (isLogin) {
          const res = await login({ email, password })
          if (res.success) {
            setSuccessMsg('Authorization successful! Accessing core grid...')
            setTimeout(() => {
              router.push('/')
              router.refresh()
            }, 1000)
          } else {
            setErrorMsg(res.error || 'Invalid credentials')
          }
        } else {
          const res = await signup({ email, password, fullName, username })
          if (res.success) {
            setSuccessMsg('Account created! Logging you in...')
            // Auto login after successful signup
            const loginRes = await login({ email, password })
            if (loginRes.success) {
              setTimeout(() => {
                router.push('/')
                router.refresh()
              }, 1000)
            } else {
              setIsLogin(true)
              setSuccessMsg('Account created successfully! Please sign in.')
            }
          } else {
            setErrorMsg(res.error || 'Failed to sign up')
          }
        }
      } catch (err) {
        const error = err as Error
        setErrorMsg(error.message || 'An unexpected error occurred')
      }
    })
  }

  return (
    <main className="min-h-screen bg-[#05060f] relative flex items-center justify-center p-4 md:p-6 overflow-hidden select-none">
      {/* Decorative Glowing Orbs */}
      <div className="absolute top-[-20%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/10 blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] rounded-full bg-secondary/10 blur-[150px] pointer-events-none" />
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.005)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.005)_1px,transparent_1px)] bg-[size:40px_40px] opacity-40 pointer-events-none" />

      {/* Main Glassmorphic Container */}
      <motion.div
        className="w-full max-w-[960px] min-h-[580px] bg-[#0a0d1a]/60 backdrop-blur-2xl border border-white/5 rounded-[32px] overflow-hidden shadow-[0_24px_80px_rgba(0,0,0,0.4),0_0_80px_rgba(139,92,246,0.08)] grid grid-cols-1 md:grid-cols-12 relative z-10"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 80, damping: 15 }}
      >
        {/* Left Side: Brand & futuristic telemetry info (Hidden on mobile) */}
        <div className="hidden md:flex md:col-span-5 bg-gradient-to-b from-[#0e1124] to-[#060814] p-8 flex-col justify-between relative overflow-hidden border-r border-white/5">
          <div className="absolute -bottom-10 -left-10 w-44 h-44 bg-secondary/10 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute -top-10 -right-10 w-44 h-44 bg-primary/15 rounded-full blur-3xl pointer-events-none" />

          {/* Logo & Status */}
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[10px] tracking-[0.2em] font-semibold text-emerald-400 uppercase font-geist">
                Telemetry Active
              </span>
            </div>
            <h1 className="font-geist text-2xl font-bold text-white tracking-tight flex items-center gap-2">
              <Cpu className="text-primary-light" size={20} />
              LearnFlow
            </h1>
          </div>

          {/* Core Visual Preview Card */}
          <div className="relative z-10 my-8 space-y-4">
            <motion.div
              className="bg-surface-container/50 border border-outline/30 rounded-2xl p-5 backdrop-blur-md relative group hover:border-primary-light/40 transition-colors cursor-default"
              whileHover={{ y: -3, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center text-orange-400">
                  <Flame size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase font-geist">Velo streak</p>
                  <p className="text-xs font-semibold text-white font-geist">14 Days Active</p>
                </div>
              </div>
              <div className="h-1.5 w-full bg-[#111526] rounded-full overflow-hidden">
                <motion.div className="h-full bg-gradient-to-r from-orange-400 to-rose-500 rounded-full" style={{ width: '82%' }} />
              </div>
            </motion.div>

            <motion.div
              className="bg-surface-container/50 border border-outline/30 rounded-2xl p-5 backdrop-blur-md relative group hover:border-secondary-light/40 transition-colors cursor-default"
              whileHover={{ y: -3, scale: 1.02 }}
              transition={{ type: 'spring', stiffness: 300, damping: 20 }}
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center text-indigo-400">
                  <Trophy size={16} />
                </div>
                <div>
                  <p className="text-[10px] text-on-surface-variant font-medium tracking-wide uppercase font-geist">badges earned</p>
                  <p className="text-xs font-semibold text-white font-geist">React Master & 4 others</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Footer branding */}
          <div className="relative z-10 text-[10px] text-on-surface-variant/60 font-inter">
            <p>LEARNFLOW PLATFORM V3.0</p>
            <p className="mt-0.5">SECURED WITH SUPABASE SHIELD</p>
          </div>
        </div>

        {/* Right Side: Form Inputs */}
        <div className="col-span-12 md:col-span-7 p-8 md:p-12 flex flex-col justify-center bg-[#070914]/40">
          <div className="max-w-[420px] w-full mx-auto space-y-6">
            <div>
              <div className="flex items-center gap-2 mb-3">
                <div className="w-6 h-6 rounded-lg bg-primary/10 border border-primary/20 flex items-center justify-center">
                  <Sparkles size={12} className="text-primary-light" />
                </div>
                <span className="text-[10px] font-bold text-primary-light tracking-[0.22em] uppercase font-geist">
                  Cognitive Hub
                </span>
              </div>
              <h2 className="font-geist text-2xl md:text-3xl font-bold tracking-tight text-white">
                {isLogin ? 'Initialize Session' : 'Create Credentials'}
              </h2>
              <p className="text-xs text-on-surface-variant mt-1.5 font-inter">
                {isLogin 
                  ? 'Access your unified development dashboard and metrics.' 
                  : 'Start tracking your cognitive load and learning velocity.'}
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              <AnimatePresence mode="wait">
                {!isLogin && (
                  <motion.div
                    key="signup-fields"
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className="space-y-4 overflow-hidden"
                  >
                    <div>
                      <label htmlFor="fullName" className="text-[11px] text-on-surface-variant font-geist font-semibold uppercase tracking-wider block mb-1">
                        Full Name
                      </label>
                      <div className="relative group">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary-light transition-colors" />
                        <input
                          id="fullName"
                          type="text"
                          required={!isLogin}
                          placeholder="Sanjeev MS"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors hover:border-outline-variant"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="username" className="text-[11px] text-on-surface-variant font-geist font-semibold uppercase tracking-wider block mb-1">
                        Username
                      </label>
                      <div className="relative group">
                        <User size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary-light transition-colors" />
                        <input
                          id="username"
                          type="text"
                          required={!isLogin}
                          placeholder="sanjeevms"
                          value={username}
                          onChange={(e) => setUsername(e.target.value)}
                          className="w-full pl-9 pr-4 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors hover:border-outline-variant"
                        />
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <div>
                <label htmlFor="email" className="text-[11px] text-on-surface-variant font-geist font-semibold uppercase tracking-wider block mb-1">
                  Email Address
                </label>
                <div className="relative group">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary-light transition-colors" />
                  <input
                    id="email"
                    type="email"
                    required
                    placeholder="name@domain.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors hover:border-outline-variant"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className="text-[11px] text-on-surface-variant font-geist font-semibold uppercase tracking-wider block mb-1">
                  Password
                </label>
                <div className="relative group">
                  <KeyRound size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant group-focus-within:text-primary-light transition-colors" />
                  <input
                    id="password"
                    type="password"
                    required
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full pl-9 pr-4 py-2 bg-surface-container border border-outline rounded-lg text-sm font-inter text-on-surface focus:outline-none focus:border-primary-light focus:ring-1 focus:ring-primary-light transition-colors hover:border-outline-variant"
                  />
                </div>
              </div>

              {errorMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-red-950/20 border border-red-500/20 rounded-lg flex gap-2 items-center text-xs text-red-400 font-inter"
                >
                  <Info size={14} className="shrink-0" />
                  <span>{errorMsg}</span>
                </motion.div>
              )}

              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="p-3 bg-emerald-950/20 border border-emerald-500/20 rounded-lg flex gap-2 items-center text-xs text-emerald-400 font-inter"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping shrink-0" />
                  <span>{successMsg}</span>
                </motion.div>
              )}

              <button
                type="submit"
                disabled={isPending}
                className="w-full mt-2 py-2.5 bg-primary-light text-white font-geist text-xs font-bold rounded-lg hover:bg-primary transition-all hover:shadow-[0_0_20px_rgba(139,92,246,0.3)] flex items-center justify-center gap-2 min-h-[42px] disabled:opacity-50 disabled:hover:shadow-none"
              >
                {isPending ? (
                  'Syncing Core...'
                ) : isLogin ? (
                  <>
                    <LogIn size={14} />
                    Sign In
                  </>
                ) : (
                  <>
                    <UserPlus size={14} />
                    Create Account
                  </>
                )}
                {!isPending && <ArrowRight size={14} />}
              </button>
            </form>

            <div className="relative flex py-1 items-center">
              <div className="flex-grow border-t border-outline/20"></div>
              <span className="flex-shrink mx-3 text-[10px] text-on-surface-variant font-geist font-semibold uppercase tracking-wider opacity-60">or</span>
              <div className="flex-grow border-t border-outline/20"></div>
            </div>

            <button
              type="button"
              onClick={handleGoogleLogin}
              className="w-full py-2 bg-[#090b14] hover:bg-[#0f111f] border border-outline/30 hover:border-outline/60 text-white rounded-lg font-geist text-xs font-semibold flex items-center justify-center gap-2.5 min-h-[42px] transition-all hover:shadow-[0_0_15px_rgba(255,255,255,0.02)] cursor-pointer"
            >
              <svg className="w-4.5 h-4.5 shrink-0" viewBox="0 0 24 24">
                <path
                  fill="#4285F4"
                  d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                />
                <path
                  fill="#34A853"
                  d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C4 20.53 7.7 23 12 23z"
                />
                <path
                  fill="#FBBC05"
                  d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                />
                <path
                  fill="#EA4335"
                  d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 4 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                />
              </svg>
              Continue with Google
            </button>

            <div className="pt-4 border-t border-outline/30 flex justify-center text-xs">
              <span className="text-on-surface-variant font-inter">
                {isLogin ? "Don't have an account?" : 'Already registered?'}
              </span>
              <button
                onClick={handleToggleMode}
                className="text-primary-light hover:underline font-geist font-bold ml-1.5 focus:outline-none"
              >
                {isLogin ? 'Register Portal' : 'Authenticate Session'}
              </button>
            </div>
          </div>
        </div>
      </motion.div>
    </main>
  )
}

export default function LoginPage() {
  return (
    <Suspense fallback={
      <main className="min-h-screen bg-[#05060f] flex items-center justify-center p-4">
        <div className="text-white text-sm font-geist animate-pulse">Loading auth gateway...</div>
      </main>
    }>
      <LoginPageContent />
    </Suspense>
  )
}
