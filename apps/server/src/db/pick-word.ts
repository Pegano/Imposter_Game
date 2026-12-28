import { prisma } from './client.js'

const RECENT_HINTS = 25

/**
 * Kiest een woord en onthoudt dat het gespeeld is.
 * Eerst komen woorden die nog nooit gespeeld zijn; daarna een willekeurig woord uit het derde deel
 * dat het langst geleden aan de beurt was. Hints van de laatste rondes worden gemeden.
 */
export async function pickWord(categoryId?: string | null) {
  const select = { id: true, hintEasy: true, hintMedium: true, hintHard: true, lastPlayedAt: true }
  const words = await prisma.word.findMany({
    where: categoryId ? { categoryId } : undefined,
    select,
    orderBy: { lastPlayedAt: 'asc' },
  })
  if (words.length === 0) return null

  const unplayed = words.filter((w) => !w.lastPlayedAt)
  const oldest = words[Math.ceil(words.length / 3) - 1].lastPlayedAt
  const pool = unplayed.length > 0
    ? unplayed
    : words.filter((w) => w.lastPlayedAt! <= oldest!)

  const recent = await prisma.word.findMany({
    where: { lastPlayedAt: { not: null } },
    select,
    orderBy: { lastPlayedAt: 'desc' },
    take: RECENT_HINTS,
  })
  const easy = new Set(recent.map((w) => w.hintEasy))
  const medium = new Set(recent.map((w) => w.hintMedium))
  const hard = new Set(recent.map((w) => w.hintHard))
  const fresh = pool.filter(
    (w) => !easy.has(w.hintEasy) && !medium.has(w.hintMedium) && !hard.has(w.hintHard)
  )

  const candidates = fresh.length > 0 ? fresh : pool
  const chosen = candidates[Math.floor(Math.random() * candidates.length)]

  return prisma.word.update({
    where: { id: chosen.id },
    data: { lastPlayedAt: new Date() },
    include: { category: true },
  })
}
