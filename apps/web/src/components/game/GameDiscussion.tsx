import { useMemo } from 'react'
import { Button } from '@/components/ui/Button'
import { useGameStore } from '@/stores/gameStore'
import { getAvatarById } from '@/lib/avatars'
import { socket } from '@/lib/socket'

export function GameDiscussion() {
  const { players, setGameState, isMultiDevice, myPlayerId, session } = useGameStore()

  const myPlayer = players.find((p) => p.id === myPlayerId)
  const amIHost = myPlayer?.isHost ?? false

  // Multi-device: server determines the starter (stored in session.starterId)
  // Single-device: pick randomly on mount
  const localStarter = useMemo(
    () => players[Math.floor(Math.random() * players.length)],
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  )
  const starter = isMultiDevice
    ? players.find((p) => p.id === session?.starterId) ?? localStarter
    : localStarter

  return (
    <div className="flex flex-col flex-1 p-4">
      {/* Starter card */}
      {starter && (
        <div className="bg-primary-500/10 border border-primary-500/40 rounded-2xl p-6 mb-6 text-center">
          <p className="text-slate-400 text-sm mb-4">Begint met beschrijven:</p>
          <div className="flex flex-col items-center gap-3">
            <div className="w-20 h-20 rounded-full bg-slate-700 flex items-center justify-center text-4xl">
              {getAvatarById(starter.avatarId)?.emoji ?? '🎭'}
            </div>
            <p className="text-white text-2xl font-bold">{starter.name}</p>
          </div>
          <p className="text-slate-400 text-sm mt-4">
            Daarna om de beurt met de klok mee
          </p>
        </div>
      )}

      {/* Instructions */}
      <div className="flex-1 text-center">
        <p className="text-slate-400">
          Beschrijf het woord <span className="text-primary-400 font-semibold">zonder het te noemen</span>
        </p>
        <p className="text-slate-500 text-sm mt-2">
          Na 2 rondes: wijs de imposter aan
        </p>
        {isMultiDevice && !amIHost && (
          <p className="text-slate-500 text-sm mt-4">De host kan de imposter onthullen</p>
        )}
      </div>

      {/* Reveal button: host in multi-device, everyone in single-device */}
      {(!isMultiDevice || amIHost) && (
        <Button
          variant="primary"
          size="lg"
          fullWidth
          onClick={() => {
            if (isMultiDevice) {
              socket.emit('reveal')
            } else {
              setGameState('reveal')
            }
          }}
        >
          🎭 Onthul Imposter
        </Button>
      )}
    </div>
  )
}
