import { supabase } from '@/utils/supabase'
import { PageShell } from '../components/shell'
import { Server, Download, FolderOpen, Package } from 'lucide-react'

const categoryColors: Record<string, string> = {
  script: 'bg-cyan-500/10 text-cyan-400 border-cyan-500/20',
  database: 'bg-blue-500/10 text-blue-400 border-blue-500/20',
  network: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  security: 'bg-red-500/10 text-red-400 border-red-500/20',
  template: 'bg-violet-500/10 text-violet-400 border-violet-500/20',
  default: 'bg-slate-700/50 text-slate-400 border-slate-600/50',
}

function getCategoryColor(kategori: string) {
  const key = kategori?.toLowerCase() ?? ''
  return Object.entries(categoryColors).find(([k]) => key.includes(k))?.[1] ?? categoryColors.default
}

export default async function HalamanToolkit() {
  const { data: toolkits, error } = await supabase
    .from('toolkits')
    .select('*')
    .order('diupload_pada', { ascending: false })

  // Group by category
  const grouped = toolkits?.reduce((acc: Record<string, any[]>, tool) => {
    const cat = tool.kategori || 'Lainnya'
    if (!acc[cat]) acc[cat] = []
    acc[cat].push(tool)
    return acc
  }, {}) ?? {}

  return (
    <PageShell>
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            <Server className="w-3.5 h-3.5" /> Repositori Toolkit
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Tools Kit & Repositori</h1>
          <p className="text-slate-400 text-sm mt-1">Script, berkas kerja, dan aset teknis tersentralisasi.</p>
        </div>
        {toolkits && (
          <div className="px-5 py-2.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-sm font-bold shrink-0">
            {toolkits.length} Berkas Tersedia
          </div>
        )}
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm mb-6">
          Error: {error.message}
        </div>
      )}

      {toolkits?.length === 0 && (
        <div className="py-20 flex flex-col items-center justify-center bg-slate-900/40 border border-slate-800/60 rounded-3xl">
          <div className="w-12 h-12 rounded-2xl bg-slate-800/60 flex items-center justify-center mb-4">
            <Package className="w-5 h-5 text-slate-600" />
          </div>
          <p className="text-slate-500 text-sm">Belum ada tools yang diunggah.</p>
        </div>
      )}

      <div className="space-y-8">
        {Object.entries(grouped).map(([kategori, tools]) => (
          <div key={kategori}>
            {/* Category heading */}
            <div className="flex items-center gap-3 mb-4">
              <div className="w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/50 flex items-center justify-center">
                <FolderOpen className="w-3.5 h-3.5 text-cyan-400" />
              </div>
              <span className="text-sm font-bold text-slate-300 uppercase tracking-wider">{kategori}</span>
              <div className="flex-1 h-px bg-slate-800/60" />
              <span className="text-xs text-slate-600">{tools.length} berkas</span>
            </div>

            <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl overflow-hidden backdrop-blur-sm">
              <ul className="divide-y divide-slate-800/40">
                {tools.map((tool) => (
                  <li key={tool.id} className="group flex items-center justify-between gap-4 px-6 py-4 hover:bg-slate-800/30 transition-colors duration-150">
                    <div className="flex items-center gap-4 min-w-0">
                      {/* File icon */}
                      <div className="shrink-0 w-9 h-9 rounded-xl bg-slate-800/80 border border-slate-700/50 flex items-center justify-center">
                        <Server className="w-4 h-4 text-slate-400 group-hover:text-cyan-400 transition-colors" />
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-white text-sm truncate group-hover:text-cyan-400 transition-colors">{tool.nama_file}</p>
                        {tool.diupload_pada && (
                          <p className="text-xs text-slate-600 mt-0.5">
                            {new Date(tool.diupload_pada).toLocaleDateString('id-ID', { day: 'numeric', month: 'short', year: 'numeric' })}
                          </p>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center gap-3 shrink-0">
                      <span className={`text-[11px] font-bold px-2.5 py-1 border rounded-lg ${getCategoryColor(kategori)}`}>
                        {tool.kategori}
                      </span>
                      <a
                        href={tool.url_file}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center gap-1.5 bg-slate-800/80 hover:bg-cyan-500/15 hover:border-cyan-500/30 text-slate-300 hover:text-cyan-400 border border-slate-700/50 text-xs font-bold px-4 py-2 rounded-xl transition-all duration-200"
                      >
                        <Download className="w-3.5 h-3.5" /> Unduh
                      </a>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        ))}
      </div>
    </PageShell>
  )
}