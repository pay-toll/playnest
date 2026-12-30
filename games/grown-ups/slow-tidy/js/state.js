"use strict";

const $=s=>document.querySelector(s),desk=$('#desk'),dialog=$('dialog')
const SAVE_KEY = 'slowTidyLayers3'
const save={room:4,mute:false,hard:false,games:{}}
try{Object.assign(save,JSON.parse(localStorage.getItem(SAVE_KEY)))}catch{}
function persist(){try{localStorage.setItem(SAVE_KEY,JSON.stringify(save))}catch{}}

let state, current
const pan = $('#pan'), tray = $('#tray')
function gameKey(room = save.room) {
  const id = levels[room].saveId ?? room
  return save.hard ? 'hard-' + id : id
}
function undoLeft() { return save.hard ? 3 - (state.spent || 0) : Infinity }
function hintsLeft() { return save.hard ? 0 : Math.max(0, 5 - (state.hintsUsed || 0)) }
