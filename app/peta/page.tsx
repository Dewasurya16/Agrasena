'use client'
import { useEffect, useState } from 'react'
import dynamic from 'next/dynamic'
import Link from 'next/link'
import { Shield, MapPin, Users, ChevronRight } from 'lucide-react'
import { supabase } from '@/utils/supabase'

// Dynamically import Leaflet to avoid SSR issues
const MapContainer = dynamic(() => import('react-leaflet').then(m => m.MapContainer), { ssr: false })
const TileLayer = dynamic(() => import('react-leaflet').then(m => m.TileLayer), { ssr: false })
const Marker = dynamic(() => import('react-leaflet').then(m => m.Marker), { ssr: false })
const Popup = dynamic(() => import('react-leaflet').then(m => m.Popup), { ssr: false })

export default function PetaSebaran() {
  const [members, setMembers] = useState<any[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    import('leaflet/dist/leaflet.css')
    const fetch = async () => {
      const { data } = await supabase.from('profiles').select('*').not('latitude', 'is', null)
      if (data) setMembers(data)
      setLoading(false)
    }
    fetch()
  }, [])

  return (
    <div className="h-screen bg-[#070D1A] text-slate-200 font-sans flex flex-col">

      {/* Navbar */}
      <nav className="shrink-0 z-20 border-b border-slate-800/60 bg-[#070D1A]/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-6">
          <Link href="/" className="flex items-center gap-3 shrink-0">
            <div className="relative">
              <div className="absolute inset-0 bg-cyan-500/30 blur-md rounded-lg" />
              <div className="relative w-9 h-9 bg-gradient-to-br from-cyan-400 to-blue-500 rounded-lg flex items-center justify-center">
                <Shield className="w-5 h-5 text-white" />
              </div>
            </div>
            <span className="text-base font-black tracking-[0.15em] text-white">PRAKOM<span className="text-cyan-400">625</span></span>
          </Link>
          <div>
            <div className="flex items-center gap-2 text-sm font-bold text-white">
              <MapPin className="w-4 h-4 text-cyan-400" /> Peta Sebaran Anggota
            </div>
            <p className="text-xs text-slate-500">Visualisasi penempatan 460 Prakom di seluruh Satker</p>
          </div>
          <Link href="/direktori" className="flex items-center gap-1.5 text-sm text-slate-400 hover:text-cyan-400 transition-colors">
            <Users className="w-4 h-4" /> Lihat Direktori <ChevronRight className="w-3.5 h-3.5" />
          </Link>
        </div>
      </nav>

      {/* Stats bar */}
      <div className="shrink-0 border-b border-slate-800/40 bg-slate-900/30 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto px-6 py-2 flex items-center gap-6">
          <div className="flex items-center gap-2 text-sm">
            <span className="w-2 h-2 bg-cyan-400 rounded-full animate-pulse" />
            <span className="text-slate-400">
              {loading ? 'Memuat data...' : <><span className="text-white font-bold">{members.length}</span> titik terpetakan</>}
            </span>
          </div>
          <div className="w-px h-4 bg-slate-800" />
          <span className="text-xs text-slate-600">Sumber: Data profil anggota dengan koordinat GPS</span>
        </div>
      </div>

      {/* Map area */}
      <div className="flex-1 relative">
        {/* Loading overlay */}
        {loading && (
          <div className="absolute inset-0 z-10 bg-[#070D1A] flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-10 h-10 border-2 border-cyan-500/30 border-t-cyan-500 rounded-full animate-spin" />
              <p className="text-slate-400 text-sm">Memuat peta dan data anggota...</p>
            </div>
          </div>
        )}

        <MapContainer
          center={[-2.5489, 118.0149]}
          zoom={5}
          style={{ height: '100%', width: '100%' }}
          className="z-0"
        >
          <TileLayer
            url="https://tiles.stadiamaps.com/tiles/alidade_smooth_dark/{z}/{x}/{y}{r}.png"
            attribution='&copy; <a href="https://stadiamaps.com/">Stadia Maps</a>'
          />
          {members.map((m) => {
            if (typeof window === 'undefined') return null
            const L = require('leaflet')
            const icon = L.divIcon({
              html: `<div style="width:12px;height:12px;background:#22d3ee;border-radius:50%;border:2px solid rgba(34,211,238,0.4);box-shadow:0 0 8px rgba(34,211,238,0.6)"></div>`,
              className: '',
              iconSize: [12, 12],
              iconAnchor: [6, 6],
            })
            return (
              <Marker key={m.id} position={[m.latitude, m.longitude]} icon={icon}>
                <Popup>
                  <div className="font-sans p-1">
                    <p className="font-black text-slate-900 text-sm">{m.nama_lengkap}</p>
                    <p className="text-xs text-blue-600 mt-0.5 font-medium">{m.penempatan}</p>
                    {m.nip && <p className="text-xs text-slate-500 font-mono mt-1">NIP: {m.nip}</p>}
                  </div>
                </Popup>
              </Marker>
            )
          })}
        </MapContainer>

        {/* Legend overlay */}
        <div className="absolute bottom-6 left-6 z-10 bg-slate-900/90 backdrop-blur-md border border-slate-700/60 rounded-2xl p-4">
          <p className="text-xs font-bold text-white mb-2 uppercase tracking-wider">Legenda</p>
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-full bg-cyan-400 shadow-lg shadow-cyan-400/50" />
            <span className="text-xs text-slate-400">Lokasi anggota</span>
          </div>
        </div>
      </div>
    </div>
  )
}