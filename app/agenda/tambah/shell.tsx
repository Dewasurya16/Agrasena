'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Shield, Users, MapPin, BookOpen, Server, CalendarDays, LogOut, ChevronRight } from 'lucide-react'

const navLinks = [
  { href: '/direktori', label: 'Direktori', icon: Users },
  { href: '/peta', label: 'Peta Sebaran', icon: MapPin },
  { href: '/solusi', label: 'Knowledge Base', icon: BookOpen },
  { href: '/toolkit', label: 'Toolkit', icon: Server },
  { href: '/agenda', label: 'Agenda', icon: CalendarDays },
]

export function Navbar({ showLogout = false }: { showLogout?: boolean }) {
  const pathname = usePathname()

  return (
    <nav className="sticky top-0 z-20 border-b border-slate-800/60 bg-[#070D1A]/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-6">

        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 shrink-0">
          <div className="relative">
            <div className="absolute inset-0 bg-cyan-500/30 blur-md rounded-lg" />
            <div className="relative w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
              <Shield className="w-5 h-5 text-white" />
            </div>
          </div>
          <span className="text-base font-black tracking-[0.15em] text-white">PRAKOM<span className="text-cyan-400">625</span></span>
        </Link>

        {/* Links */}
        <div className="hidden md:flex items-center gap-1 flex-1">
          {navLinks.map(({ href, label, icon: Icon }) => {
            const active = pathname === href
            return (
              <Link key={href} href={href} className={`flex items-center gap-2 px-3.5 py-2 text-sm font-medium rounded-xl transition-all duration-200 ${active ? 'bg-cyan-500/15 text-cyan-400 border border-cyan-500/25' : 'text-slate-400 hover:text-white hover:bg-slate-800/60'}`}>
                <Icon className="w-3.5 h-3.5" />
                {label}
              </Link>
            )
          })}
        </div>

        {/* CTA */}
        {showLogout ? (
          <button className="flex items-center gap-2 text-sm text-slate-400 hover:text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/10 transition-all border border-transparent hover:border-red-500/20">
            <LogOut className="w-4 h-4" /> Keluar
          </button>
        ) : (
          <Link href="/login" className="flex items-center gap-1.5 bg-cyan-500 hover:bg-cyan-400 text-[#070D1A] font-bold text-sm px-4 py-2 rounded-xl transition-all shadow-lg shadow-cyan-500/20">
            Masuk <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        )}
      </div>
    </nav>
  )
}

export function PageShell({ children, title, subtitle }: { children: React.ReactNode; title?: string; subtitle?: string }) {
  return (
    <div className="min-h-screen bg-[#070D1A] text-slate-200 font-sans relative">
      {/* Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-0 right-0 w-[600px] h-[400px] bg-cyan-500/5 rounded-full blur-[120px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="absolute inset-0 opacity-[0.02]" style={{ backgroundImage: 'linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>
      <Navbar showLogout />
      <div className="relative z-10 max-w-7xl mx-auto px-6 py-10">
        {(title || subtitle) && (
          <div className="mb-8">
            {title && <h1 className="text-3xl font-black text-white tracking-tight">{title}</h1>}
            {subtitle && <p className="mt-2 text-slate-400 text-sm">{subtitle}</p>}
          </div>
        )}
        {children}
      </div>
    </div>
  )
}