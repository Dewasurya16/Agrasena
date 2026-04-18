import { supabase } from '@/utils/supabase'
import { PageShell } from '../components/shell'
import Link from 'next/link'
import { CalendarDays, Video, Clock, Plus, CalendarX } from 'lucide-react'

export default async function HalamanAgenda() {
  const { data: events, error } = await supabase
    .from('events')
    .select('*')
    .order('waktu_mulai', { ascending: true })

  const now = new Date()

  return (
    <PageShell>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            <CalendarDays className="w-3.5 h-3.5" /> Agenda & Jadwal
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Jadwal Zoom & Agenda</h1>
          <p className="text-slate-400 text-sm mt-1">Semua agenda dan sesi meeting Prakom 625.</p>
        </div>
        <Link href="/agenda/tambah" className="flex items-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#070D1A] font-bold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-cyan-500/20 shrink-0">
          <Plus className="w-4 h-4" /> Buat Agenda
        </Link>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm mb-6">
          Error: {error.message}
        </div>
      )}

      <div className="grid gap-4">
        {events?.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center bg-slate-900/40 border border-slate-800/60 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-slate-800/60 flex items-center justify-center mb-4">
              <CalendarX className="w-5 h-5 text-slate-600" />
            </div>
            <p className="text-slate-500 text-sm">Belum ada agenda terdekat.</p>
          </div>
        )}

        {events?.map((item) => {
          const date = new Date(item.waktu_mulai)
          const isPast = date < now
          const isToday = date.toDateString() === now.toDateString()

          return (
            <div key={item.id} className={`group relative bg-slate-900/40 border rounded-3xl p-6 backdrop-blur-sm transition-all duration-200 hover:bg-slate-800/40 overflow-hidden ${isToday ? 'border-cyan-500/40' : isPast ? 'border-slate-800/40 opacity-60' : 'border-slate-700/50'}`}>

              {/* Today indicator */}
              {isToday && (
                <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-cyan-500 to-transparent" />
              )}

              <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-4">
                <div className="flex gap-4">
                  {/* Date block */}
                  <div className={`shrink-0 w-14 h-14 rounded-2xl flex flex-col items-center justify-center border ${isToday ? 'bg-cyan-500/15 border-cyan-500/30 text-cyan-400' : 'bg-slate-800/60 border-slate-700/50 text-slate-400'}`}>
                    <span className="text-xs font-semibold uppercase">
                      {date.toLocaleDateString('id-ID', { month: 'short' })}
                    </span>
                    <span className="text-xl font-black leading-none">{date.getDate()}</span>
                  </div>

                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      {isToday && (
                        <span className="inline-flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-cyan-400 bg-cyan-500/10 border border-cyan-500/20 px-2 py-0.5 rounded-full">
                          <span className="w-1 h-1 bg-cyan-400 rounded-full animate-pulse" /> Hari Ini
                        </span>
                      )}
                    </div>
                    <h2 className="font-black text-white text-lg leading-tight group-hover:text-cyan-400 transition-colors">{item.judul}</h2>
                    <div className="flex items-center gap-1.5 mt-2 text-slate-400 text-xs">
                      <Clock className="w-3 h-3" />
                      {date.toLocaleString('id-ID', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
                      {' — '}
                      {date.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' })} WIB
                    </div>
                    {item.deskripsi && (
                      <p className="mt-3 text-slate-400 text-sm leading-relaxed max-w-xl">{item.deskripsi}</p>
                    )}
                  </div>
                </div>

                {item.link_zoom && !isPast && (
                  <a
                    href={item.link_zoom}
                    target="_blank"
                    rel="noreferrer"
                    className="flex items-center gap-2 shrink-0 bg-blue-600 hover:bg-blue-500 text-white font-bold text-sm px-5 py-2.5 rounded-xl transition-all shadow-lg shadow-blue-600/20"
                  >
                    <Video className="w-4 h-4" /> Join Zoom
                  </a>
                )}
              </div>
            </div>
          )
        })}
      </div>
    </PageShell>
  )
}