'use client'

import { useState } from 'react'
import { ChevronDown, ChevronUp, UserRound } from 'lucide-react'
import type { ListenSession } from '@/types/database'

export function ListenerRoster({ sessions }: { sessions: ListenSession[] }) {
  const [selectedId, setSelectedId] = useState<string | null>(null)

  return (
    <div className="space-y-2">
      <p className="text-[10px] text-[#A39B91]">Select a listener to view their session details.</p>
      <div className="max-h-96 space-y-1 overflow-y-auto pr-1">
        {sessions.map((session) => {
          const selected = selectedId === session.id
          const location = session.city
            ? `${session.city}${session.country ? `, ${session.country}` : ''}`
            : session.country || 'Unknown location'

          return (
            <div key={session.id} className="border-b border-[#2A2724]/50 last:border-0">
              <button
                type="button"
                aria-expanded={selected}
                onClick={() => setSelectedId(selected ? null : session.id)}
                className="flex min-h-14 w-full items-center justify-between gap-3 rounded-xl px-2 py-2 text-left transition hover:bg-white/[0.04] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F2B544]"
              >
                <span className="flex min-w-0 items-center gap-2.5">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#2A2724] bg-[#0E0D0C] text-xs font-bold text-[#F2B544]">
                    {session.display_name.trim().charAt(0).toUpperCase() || <UserRound className="h-4 w-4" />}
                  </span>
                  <span className="min-w-0">
                    <span className="flex items-center gap-1.5">
                      <span className="block max-w-[180px] truncate text-xs font-semibold text-[#F4EFE8]">{session.display_name}</span>
                      {session.is_guest && <span className="rounded border border-[#2A2724] bg-[#0E0D0C] px-1.5 py-0.5 text-[9px] text-[#A39B91]">guest</span>}
                    </span>
                    <span className="block text-[10px] text-[#A39B91]">{location}</span>
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-2">
                  <span className="text-right">
                    <span className="block text-[10px] font-mono text-[#F4EFE8]">{new Date(session.joined_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
                    <span className="block text-[9px] text-[#A39B91]">{session.device_type || 'Mobile'}</span>
                  </span>
                  {selected ? <ChevronUp className="h-4 w-4 text-[#A39B91]" /> : <ChevronDown className="h-4 w-4 text-[#A39B91]" />}
                </span>
              </button>
              {selected && (
                <div className="mb-2 ml-12 grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl border border-[#2A2724] bg-[#0E0D0C]/70 p-3 text-[10px]">
                  <div><span className="block text-[#81796F]">Joined</span><span className="text-[#D8D0C5]">{new Date(session.joined_at).toLocaleString()}</span></div>
                  <div><span className="block text-[#81796F]">Last activity</span><span className="text-[#D8D0C5]">{new Date(session.last_seen_at).toLocaleString()}</span></div>
                  <div><span className="block text-[#81796F]">Device</span><span className="capitalize text-[#D8D0C5]">{session.device_type || 'Mobile'}</span></div>
                  <div><span className="block text-[#81796F]">Listener type</span><span className="text-[#D8D0C5]">{session.is_guest ? 'Guest' : 'Account'}</span></div>
                </div>
              )}
            </div>
          )
        })}
      </div>
    </div>
  )
}
