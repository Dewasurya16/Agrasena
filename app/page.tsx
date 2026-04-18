import Link from 'next/link'
import { ArrowRight, Shield, Users, Server, BookOpen, MapPin, ChevronRight } from 'lucide-react'

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-[#070D1A] text-slate-200 font-sans overflow-hidden relative">

      {/* Ambient Background */}
      <div className="fixed inset-0 pointer-events-none">
        <div className="absolute top-[-20%] left-1/2 -translate-x-1/2 w-[900px] h-[600px] bg-cyan-500/8 rounded-full blur-[140px]" />
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-blue-600/5 rounded-full blur-[100px]" />
        <div className="absolute bottom-0 right-0 w-[300px] h-[400px] bg-cyan-400/5 rounded-full blur-[100px]" />
        {/* Grid overlay */}
        <div className="absolute inset-0 opacity-[0.03]" style={{ backgroundImage: 'linear-gradient(#22d3ee 1px, transparent 1px), linear-gradient(90deg, #22d3ee 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
      </div>

      {/* Navbar */}
      <nav className="relative z-20 border-b border-slate-800/60 bg-[#070D1A]/70 backdrop-blur-xl sticky top-0">
        <div className="max-w-7xl mx-auto px-6 h-[72px] flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/30 blur-md rounded-lg" />
              <div className="relative w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
            </div>
            <div>
              <span className="text-base font-black tracking-[0.15em] text-white">PRAKOM</span>
              <span className="text-base font-black tracking-[0.15em] text-cyan-400">625</span>
            </div>
          </div>
          <div className="hidden md:flex gap-1 items-center">
            {[
              { href: '/direktori', label: 'Direktori' },
              { href: '/peta', label: 'Peta Sebaran' },
              { href: '/solusi', label: 'Knowledge Base' },
              { href: '/agenda', label: 'Agenda' },
            ].map((item) => (
              <Link key={item.href} href={item.href} className="px-4 py-2 text-sm font-medium text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-xl transition-all duration-200">
                {item.label}
              </Link>
            ))}
          </div>
          <Link href="/login" className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#070D1A] font-bold text-sm px-5 py-2.5 rounded-xl transition-all duration-200 shadow-lg shadow-cyan-500/25">
            Masuk <ChevronRight className="w-4 h-4" />
          </Link>
        </div>
      </nav>

      {/* Hero */}
      <main className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 text-center">
        <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 text-xs font-semibold mb-10 tracking-wider uppercase">
          <span className="relative flex h-1.5 w-1.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
            <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-cyan-500" />
          </span>
          Portal Integrasi IT Kejaksaan RI
        </div>

        <h1 className="text-5xl md:text-[5.5rem] font-black text-white tracking-tight mb-6 leading-[1.05]">
          Sinergi Teknologi<br />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-cyan-300">
            Pranata Komputer
          </span>
        </h1>

        <p className="max-w-xl mx-auto text-lg text-slate-400 mb-10 leading-relaxed">
          Platform kolaborasi, arsip digital, dan manajemen agenda untuk <span className="text-slate-200 font-semibold">460 ahli teknologi</span> di seluruh satuan kerja Kejaksaan RI.
        </p>

        <div className="flex flex-col sm:flex-row justify-center gap-3">
          <Link href="/direktori" className="group flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#070D1A] font-bold text-base px-7 py-3.5 rounded-2xl transition-all duration-200 shadow-xl shadow-cyan-500/20">
            Jelajahi Direktori <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
          <Link href="/login" className="flex items-center justify-center gap-2 bg-slate-800/80 hover:bg-slate-700/80 text-white font-bold text-base px-7 py-3.5 rounded-2xl transition-all duration-200 border border-slate-700/60">
            Masuk ke Dashboard
          </Link>
        </div>

        {/* Stats bar */}
        <div className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-slate-800/40 rounded-3xl overflow-hidden border border-slate-800/60">
          {[
            { value: '460', label: 'Anggota Aktif' },
            { value: '34', label: 'Satuan Kerja' },
            { value: '120+', label: 'Solusi Terdokumentasi' },
            { value: '85+', label: 'Tools & Script' },
          ].map((stat, i) => (
            <div key={i} className="bg-[#070D1A]/80 px-8 py-6 text-center backdrop-blur-sm">
              <div className="text-2xl md:text-3xl font-black text-white mb-1">{stat.value}</div>
              <div className="text-xs text-slate-500 font-medium uppercase tracking-wider">{stat.label}</div>
            </div>
          ))}
        </div>
      </main>

      {/* Feature Grid */}
      <section className="relative z-10 max-w-7xl mx-auto px-6 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { icon: Users, title: 'Direktori Personel', desc: 'Pelacakan penempatan dari tingkat pusat hingga daerah secara real-time.', href: '/direktori', color: 'from-cyan-400/10 to-transparent', border: 'border-cyan-500/20', accent: 'text-cyan-400' },
            { icon: MapPin, title: 'Peta Sebaran', desc: 'Visualisasi geografis 460 anggota di seluruh wilayah hukum Kejaksaan RI.', href: '/peta', color: 'from-blue-400/10 to-transparent', border: 'border-blue-500/20', accent: 'text-blue-400' },
            { icon: BookOpen, title: 'Knowledge Base', desc: 'Dokumentasi troubleshooting dan solusi IT yang terarsip dan tertagging.', href: '/solusi', color: 'from-violet-400/10 to-transparent', border: 'border-violet-500/20', accent: 'text-violet-400' },
            { icon: Server, title: 'Repositori Toolkit', desc: 'Script, berkas kerja, dan tools teknis yang tersentralisasi dan terverifikasi.', href: '/toolkit', color: 'from-emerald-400/10 to-transparent', border: 'border-emerald-500/20', accent: 'text-emerald-400' },
          ].map((f, i) => (
            <Link key={i} href={f.href} className={`group relative p-6 rounded-3xl bg-gradient-to-br ${f.color} border ${f.border} bg-slate-900/40 hover:bg-slate-800/50 transition-all duration-300 backdrop-blur-sm`}>
              <div className={`w-10 h-10 rounded-2xl bg-slate-800/80 flex items-center justify-center mb-5 border border-slate-700/50 group-hover:scale-110 transition-transform`}>
                <f.icon className={`w-5 h-5 ${f.accent}`} />
              </div>
              <h3 className="text-base font-bold text-white mb-2">{f.title}</h3>
              <p className="text-sm text-slate-400 leading-relaxed">{f.desc}</p>
              <ArrowRight className={`w-4 h-4 ${f.accent} mt-4 group-hover:translate-x-1 transition-transform`} />
            </Link>
          ))}
        </div>
      </section>

    </div>
  )
}