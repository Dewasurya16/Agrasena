import { supabase } from '@/utils/supabase'
import { PageShell } from '../components/shell'
import { BookOpen, Tag, FileCode2, Inbox } from 'lucide-react'

const tagColors = [
  'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  'bg-blue-500/10 text-blue-400 border-blue-500/20',
  'bg-violet-500/10 text-violet-400 border-violet-500/20',
  'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  'bg-amber-500/10 text-amber-400 border-amber-500/20',
  'bg-rose-500/10 text-rose-400 border-rose-500/20',
]

export default async function HalamanSolusi() {
  const { data: solutions, error } = await supabase.from('solutions').select('*')

  return (
    <PageShell>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            <BookOpen className="w-3.5 h-3.5" /> Knowledge Base
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Solusi Perprakoman</h1>
          <p className="text-slate-400 text-sm mt-1">Dokumentasi masalah IT dan solusinya yang diarsipkan oleh seluruh anggota.</p>
        </div>
        {solutions && (
          <div className="px-5 py-2.5 rounded-2xl bg-violet-500/10 border border-violet-500/20 text-violet-400 text-sm font-bold shrink-0">
            {solutions.length} Solusi Terdokumentasi
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm mb-6">
          Error: {error.message}
        </div>
      )}

      <div className="space-y-4">
        {solutions?.length === 0 && (
          <div className="py-20 flex flex-col items-center justify-center bg-slate-900/40 border border-slate-800/60 rounded-3xl">
            <div className="w-12 h-12 rounded-2xl bg-slate-800/60 flex items-center justify-center mb-4">
              <Inbox className="w-5 h-5 text-slate-600" />
            </div>
            <p className="text-slate-500 text-sm">Belum ada solusi yang didokumentasikan.</p>
          </div>
        )}

        {solutions?.map((sol, idx) => (
          <div key={sol.id} className="group bg-slate-900/40 border border-slate-700/50 rounded-3xl p-6 hover:bg-slate-800/40 hover:border-slate-600/60 transition-all duration-200 backdrop-blur-sm">
            
            {/* Header */}
            <div className="flex items-start gap-4 mb-4">
              <div className="shrink-0 w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center">
                <FileCode2 className="w-4 h-4 text-cyan-400" />
              </div>
              <div>
                <h2 className="font-black text-white text-base leading-snug group-hover:text-cyan-400 transition-colors">
                  {sol.judul_masalah}
                </h2>
              </div>
            </div>

            {/* Solution code block */}
            <div className="relative">
              <div className="flex items-center gap-2 px-4 py-2 bg-slate-950/60 border border-slate-800/60 rounded-t-xl border-b-0">
                <span className="w-2.5 h-2.5 rounded-full bg-red-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-500/60" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/60" />
                <span className="text-xs text-slate-600 ml-2">Solusi</span>
              </div>
              <div className="bg-slate-950/60 border border-slate-800/60 rounded-b-xl px-5 py-4 font-mono text-sm text-slate-300 whitespace-pre-wrap leading-relaxed overflow-x-auto">
                {sol.solusi}
              </div>
            </div>

            {/* Tags */}
            {sol.tags && (
              <div className="mt-4 flex flex-wrap gap-2 items-center">
                <Tag className="w-3.5 h-3.5 text-slate-600" />
                {sol.tags.split(',').map((tag: string, i: number) => (
                  <span key={i} className={`text-xs font-semibold px-2.5 py-1 border rounded-full ${tagColors[i % tagColors.length]}`}>
                    #{tag.trim()}
                  </span>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </PageShell>
  )
}