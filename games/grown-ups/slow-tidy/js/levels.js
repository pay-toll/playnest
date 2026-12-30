"use strict";

// IDs are persisted in existing saves. Do not derive them from script order.
const levels = []
const chapters = new Map()
const objects = art.flat().concat(food)
const draw = id => svg(objects[id][1])

function registerLevel(level) {
  const {id, slug, chapter} = level
  if (levels[id] || levels.some(entry => entry.slug === slug)) {
    throw new Error('Duplicate level ID or slug: ' + slug)
  }
  for (const [name,count] of level.orders ?? []) {
    if (!Number.isInteger(count) || count < 4 || count > 6) {
      throw new Error(slug+' '+name+' must have 4–6 items')
    }
  }
  levels[id] = level
  if (!chapters.has(chapter)) chapters.set(chapter, [])
  chapters.get(chapter).push(id)
}

function registerItems(start, items) {
  items.forEach((item, offset) => {
    const id = start + offset
    if (objects[id]) throw new Error('Duplicate item ID: ' + id)
    objects[id] = item
  })
}

function level() { return levels[save.room] }
function zoneNames() { return level().zones }
function sections() { return zoneNames().length }
function groups() { return level().groups }
function anchors(zone) { return level().anchors(zone) }
function quota(k) { return level().orders?.[k]?.[1] ?? level().quotas?.[k] ?? 4 }
function label(k) { return level().orders?.[k]?.[0] ?? objects[k][0] }
function variantsFor(k) { return level().orders?.[k]?.[2] ?? [k] }
function sample(k) { return variantsFor(k)[0] }
function imageOf(id) { return state.tiles[id].image ?? state.tiles[id].kind }

// The three home scenes share a pool of objects and common furniture drawings.
const homeGroups=[
  ['文具',[0,1,2,3,4,5]],['零食',[6,8,10,11]],['玩具',[12,13,14,15,16,17]],
  ['日用',[18,19,20,21,23]],['果蔬',[9,24,25,26,32,33]],['餐饮',[7,22,34,35,37,40]]
]
