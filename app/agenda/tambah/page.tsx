import { supabase } from '@/utils/supabase'
import { redirect } from 'next/navigation'
import { PageShell } from './shell'
import Link from 'next/link'
import { CalendarPlus, ArrowLeft, Video, AlignLeft, Type, Clock } from 'lucide-react'

export default function TambahAgenda() {
  async function simpanAgenda(formData: FormData) {
    'use server'
    const judul = formData.get('judul')
    const deskripsi = formData.get('deskripsi')
    const waktu = formData.get('waktu')
    const link = formData.get('link')
    const { error } = await supabase.from('events').insert([{ judul, deskripsi, waktu_mulai: waktu, link_zoom: link }])
    if (!error) redirect('/agenda')
  }

  return (
    <PageShell>
      <div className="mb-8">
        <Link href="/agenda" className="inline-flex items-center gap-2 text-sm text-slate-400 hover:text-cyan-400 transition-colors mb-6">
          <ArrowLeft className="w-4 h-4" /> Kembali ke Agenda
        </Link>
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-2">
          <CalendarPlus className="w-3.5 h-3.5" /> Buat Agenda Baru
        </div>
        <h1 className="text-3xl font-black text-white tracking-tight">Publikasikan Agenda</h1>
        <p className="text-slate-400 text-sm mt-1">Tambahkan jadwal meeting atau acara baru untuk seluruh anggota Prakom 625.</p>
      </div>

      <div className="max-w-2xl">
        <form action={simpanAgenda} className="space-y-5 bg-slate-900/40 border border-slate-800/60 rounded-3xl p-8 backdrop-blur-sm">

          {/* Judul */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              <Type className="w-3.5 h-3.5" /> Judul Acara
            </label>
            <input
              name="judul"
              type="text"
              required
              placeholder="Contoh: Rapat Koordinasi TI Bulanan"
              className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/15 transition-all"
            />
          </div>

          {/* Waktu */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              <Clock className="w-3.5 h-3.5" /> Waktu Pelaksanaan
            </label>
            <input
              name="waktu"
              type="datetime-local"
              required
              className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl px-4 py-3.5 text-sm text-white focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/15 transition-all [color-scheme:dark]"
            />
          </div>

          {/* Link Zoom */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              <Video className="w-3.5 h-3.5" /> Link Zoom <span className="text-slate-600 normal-case font-normal tracking-normal">(opsional)</span>
            </label>
            <input
              name="link"
              type="url"
              placeholder="https://zoom.us/j/..."
              className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/15 transition-all"
            />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">
              <AlignLeft className="w-3.5 h-3.5" /> Deskripsi <span className="text-slate-600 normal-case font-normal tracking-normal">(opsional)</span>
            </label>
            <textarea
              name="deskripsi"
              rows={4}
              placeholder="Keterangan tambahan mengenai agenda ini..."
              className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl px-4 py-3.5 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/15 transition-all resize-none"
            />
          </div>

          {/* Submit */}
          <div className="pt-2 flex gap-3">
            <button
              type="submit"
              className="flex-1 flex items-center justify-center gap-2 bg-cyan-500 hover:bg-cyan-400 text-[#070D1A] font-black text-sm py-4 rounded-2xl transition-all shadow-xl shadow-cyan-500/20"
            >
              <CalendarPlus className="w-4 h-4" /> Publikasikan Agenda
            </button>
            <Link href="/agenda" className="px-6 py-4 rounded-2xl bg-slate-800/60 border border-slate-700/50 text-slate-400 hover:text-white hover:bg-slate-700/60 text-sm font-bold transition-all">
              Batal
            </Link>
          </div>
        </form>
      </div>
    </PageShell>
  )
}