import { supabase } from '@/utils/supabase'
import { PageShell } from '../components/shell'
import { Search, Users, Shield, CheckCircle2, MapPin } from 'lucide-react'

export default async function HalamanAnggota({ searchParams }: { searchParams: { q?: string } }) {
  const searchQuery = searchParams.q || ''

  let query = supabase.from('profiles').select('*').order('nama_lengkap', { ascending: true })
  if (searchQuery) {
    query = query.or(`nama_lengkap.ilike.%${searchQuery}%,penempatan.ilike.%${searchQuery}%`)
  }
  const { data: members, error } = await query

  return (
    <PageShell>
      {/* Page header */}
      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-widest text-cyan-400 mb-2">
            <Users className="w-3.5 h-3.5" /> Direktori Anggota
          </div>
          <h1 className="text-3xl font-black text-white tracking-tight">Prakom 625</h1>
          <p className="text-slate-400 text-sm mt-1">Pantau penempatan seluruh satuan kerja Kejaksaan RI.</p>
        </div>
        <div className="flex items-center gap-3 shrink-0">
          <div className="px-5 py-2.5 rounded-2xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 text-sm font-bold">
            {members?.length ?? 0} Anggota
          </div>
        </div>
      </div>

      {/* Search */}
      <div className="mb-6">
        <form action="/direktori" method="GET" className="flex gap-3">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
            <input
              type="text"
              name="q"
              defaultValue={searchQuery}
              placeholder="Cari nama anggota atau lokasi penempatan..."
              className="w-full bg-slate-800/50 border border-slate-700/60 rounded-2xl pl-11 pr-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/60 focus:ring-2 focus:ring-cyan-500/15 transition-all"
            />
          </div>
          <button type="submit" className="px-6 py-3 bg-cyan-500 hover:bg-cyan-400 text-[#070D1A] font-bold text-sm rounded-2xl transition-all shadow-lg shadow-cyan-500/20 shrink-0">
            Cari
          </button>
        </form>
      </div>

      {error && (
        <div className="p-4 rounded-2xl bg-red-500/10 border border-red-500/25 text-red-400 text-sm mb-6">
          Error memuat data: {error.message}
        </div>
      )}

      {/* Table */}
      <div className="bg-slate-900/40 border border-slate-800/60 rounded-3xl overflow-hidden backdrop-blur-sm">
        {/* Table header */}
        <div className="grid grid-cols-[1fr_auto_auto] gap-4 px-6 py-4 border-b border-slate-800/60 bg-slate-800/20">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Profil Anggota</span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 text-right w-48">Satuan Kerja</span>
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500 text-right w-24">Role</span>
        </div>

        {/* Table rows */}
        <div className="divide-y divide-slate-800/40">
          {members?.length === 0 ? (
            <div className="py-20 text-center">
              <div className="w-12 h-12 rounded-2xl bg-slate-800/60 flex items-center justify-center mx-auto mb-4">
                <Users className="w-5 h-5 text-slate-600" />
              </div>
              <p className="text-slate-500 text-sm">
                {searchQuery ? `Tidak ada hasil untuk "${searchQuery}"` : 'Belum ada data anggota.'}
              </p>
            </div>
          ) : (
            members?.map((member) => (
              <div key={member.id} className="grid grid-cols-[1fr_auto_auto] gap-4 px-6 py-4 hover:bg-slate-800/30 transition-colors duration-150 group items-center">

                {/* Nama & NIP */}
                <div className="flex items-center gap-4">
                  <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500/20 to-blue-600/20 border border-cyan-500/20 flex items-center justify-center shrink-0">
                    <span className="text-xs font-black text-cyan-400">
                      {member.nama_lengkap?.charAt(0) ?? '?'}
                    </span>
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white group-hover:text-cyan-400 transition-colors">{member.nama_lengkap}</p>
                    <p className="text-xs text-slate-500 font-mono mt-0.5">NIP: {member.nip}</p>
                  </div>
                </div>

                {/* Penempatan */}
                <div className="flex items-center gap-1.5 w-48 justify-end">
                  <MapPin className="w-3 h-3 text-slate-600 shrink-0" />
                  <span className="text-sm text-slate-300 text-right truncate">{member.penempatan}</span>
                </div>

                {/* Role Badge */}
                <div className="flex justify-end w-24">
                  <span className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-wider ${
                    member.role === 'admin'
                      ? 'bg-amber-500/15 text-amber-400 border border-amber-500/25'
                      : 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/25'
                  }`}>
                    {member.role === 'admin' ? <Shield className="w-2.5 h-2.5" /> : <CheckCircle2 className="w-2.5 h-2.5" />}
                    {member.role}
                  </span>
                </div>

              </div>
            ))
          )}
        </div>
      </div>
    </PageShell>
  )
}