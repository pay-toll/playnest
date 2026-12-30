"use strict";

const TRAY_CAPACITY = 5

// Replay moves without touching the DOM or mutating a saved game.
function replayMoves(game, moves, quota, events, checkRoute = false) {
  const {tiles,queue} = game
  const counts = Array(Math.max(...queue) + 1).fill(0)
  const active = queue.slice(0, 3)
  const held = []
  let index = 3
  for (const id of moves) {
    const kind = tiles[id].kind
    if (!active.includes(kind)) {
      held.push(id)
      if (checkRoute && held.length > capacity(game)) return false
      continue
    }
    counts[kind]++
    // A newly opened order can be filled entirely from the tray.
    let slot
    while ((slot = active.findIndex(k => k != null && counts[k] === quota(k))) !== -1) {
      const next = queue[index++]
      const items = held.filter(i => tiles[i].kind === next)
      if (events && id === moves.at(-1)) events.push({slot, next, items})
      active[slot] = next
      if (items.length) {
        counts[next] += items.length
        for (let i = held.length - 1; i >= 0; i--) {
          if (tiles[held[i]].kind === next) held.splice(i, 1)
        }
      }
    }
  }
  if (checkRoute) return true
  const taken = new Set(moves)
  const tops = tiles.flatMap((tile, id) =>
    !taken.has(id) && tile.cover.every(j => taken.has(j)) ? [id] : [])
  return { counts, active, held, taken, tops }
}

// Layout generation assigns IDs in a legal removal order. Test the remaining
// suffix in one pass, including transient overflow before a later auto-fill.
function canFinishInOrder(game, prefix, quota) {
  const moves = prefix.slice()
  const seen = new Set(prefix)
  for (let id = 0; id < game.tiles.length; id++) {
    if (!seen.has(id)) moves.push(id)
  }
  return replayMoves(game, moves, quota, null, true)
}

// Use just the exposed layer at the instant of the tap.
function magnetTargets(game, board, id, quota) {
  const {kind, zone} = game.tiles[id]
  if (!board.tops.includes(id) || !board.active.includes(kind)) return []
  const limit = Math.min(3, quota(kind) - board.counts[kind])
  const others = board.tops.filter(i => i !== id && game.tiles[i].zone === zone && game.tiles[i].kind === kind)
  return [id, ...others].slice(0, limit)
}


function capacity(game) { return TRAY_CAPACITY + (game.used?.bag != null ? 2 : 0) }

// The flat move list is still used for replay. A batch counts as one user action.
function previousTurn(game, length) {
  const batch = game.batches?.find(b=>b.start+b.count===length)
  return batch && length === batch.start + batch.count ? batch.start : length - 1
}

function rewind(game, length) {
  game.moves.length = length
  if (game.batches) game.batches = game.batches.filter(b=>b.start<length)
  for (const bank of [game.rewards,game.used]) {
    for (const key in bank) if (bank[key]>length) delete bank[key]
  }
}
