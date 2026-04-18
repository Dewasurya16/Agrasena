'use client'
import { supabase } from '@/utils/supabase'
import { useState } from 'react'
import Link from 'next/link'
import { Shield, Eye, EyeOff, ArrowRight, Lock, Mail } from 'lucide-react'

export default function LoginPage() {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setLoading(true)
    setError('')
    const { error } = await supabase.auth.signInWithPassword({ email, password })
    if (error) {
      setError(error.message)
      setLoading(false)
    } else {
      window.location.href = '/direktori'
    }
  }

  return (
    <div className="min-h-screen bg-[#070D1A] text-slate-200 font-sans flex relative overflow-hidden">

      {/* Background blobs */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-1/2 -translate-x-1/2 w-[700px] h-[500px] bg-cyan-500/8 rounded-full blur-[130px]" />
        <div className="absolute bottom-0 right-0 w-[400px] h-[400px] bg-blue-600/6 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.025]" style={{ backgroundImage: 'linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* Left panel — branding */}
      <div className="hidden lg:flex flex-col justify-between w-[45%] p-12 relative z-10 border-r border-slate-800/50">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/30 blur-md rounded-lg" />
            <div className="relative w-10 h-10 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>
          <span className="text-lg font-black tracking-[0.15em] text-white">PRAKOM<span className="text-cyan-400">625</span></span>
        </Link>

        <div>
          <div className="text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-4">Portal Resmi</div>
          <h2 className="text-4xl font-black text-white leading-tight mb-4">
            Teknologi untuk<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-blue-400">keadilan bangsa.</span>
          </h2>
          <p className="text-slate-400 leading-relaxed max-w-sm">
            Sistem manajemen terpadu 460 Pranata Komputer Kejaksaan Republik Indonesia.
          </p>
        </div>

        <div className="flex gap-4">
          {['460 Anggota', '34 Satker', '120+ Solusi'].map((s, i) => (
            <div key={i} className="px-4 py-2 rounded-xl bg-slate-800/50 border border-slate-700/50 text-sm font-semibold text-slate-300">
              {s}
            </div>
          ))}
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex-1 flex items-center justify-center p-8 relative z-10">
        <div className="w-full max-w-md">
          <div className="mb-10">
            <h1 className="text-2xl font-black text-white mb-2">Selamat datang kembali</h1>
            <p className="text-slate-400 text-sm">Masuk menggunakan akun resmi Prakom 625 Anda.</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            {error && (
              <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm">
                {error}
              </div>
            )}

            <div className="group">
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Email</label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type="email"
                  placeholder="nama@kejaksaan.go.id"
                  className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl pl-11 pr-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:bg-slate-800/80 focus:ring-2 focus:ring-cyan-500/15 transition-all"
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Password</label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  placeholder="••••••••"
                  className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl pl-11 pr-12 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:bg-slate-800/80 focus:ring-2 focus:ring-cyan-500/15 transition-all"
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />
                <button type="button" onClick={() => setShowPassword(!showPassword)} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 hover:text-slate-300 transition-colors">
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 disabled:opacity-60 text-[#070D1A] font-black text-sm py-4 rounded-2xl transition-all duration-200 shadow-xl shadow-cyan-500/20 mt-2"
            >
              {loading ? (
                <span className="w-4 h-4 border-2 border-[#070D1A]/40 border-t-[#070D1A] rounded-full animate-spin" />
              ) : (
                <>Masuk Sekarang <ArrowRight className="w-4 h-4" /></>
              )}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-slate-600">
            Portal resmi Pranata Komputer Kejaksaan RI &mdash; Hanya untuk pengguna terdaftar.
          </p>
        </div>
      </div>

    </div>
  )
}