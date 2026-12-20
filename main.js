'use strict'

const byId = id => document.getElementById(id)
const times = ['hours', 'mins', 'secs'].map(byId)
const outcomes = { manual: byId('outcome').value, live: 'Still waiting' }
const limit = 99 * 3600 + 59 * 60 + 59
let mode = 'manual'
let sample = true
let loaded = false
let last = null
let startedAt = null
let storedMs = 0
let tick = -1

// Use elapsed wall time so a throttled background tab can catch up.
function elapsed() {
  const runningMs = startedAt === null ? 0 : Math.max(0, Date.now() - startedAt)
  return Math.min(limit, Math.floor((storedMs + runningMs) / 1000))
}

function note(message) {
  if (byId('message').textContent !== message) byId('message').textContent = message
}

function caption() {
  if (!last) return ''
  const prefix = last.sample ? 'Example receipt · ' : ''
  const value = last.withRate ? ' At ' + last.rate + ', that’s ' + last.total + ' of my time.' : ''
  return prefix + last.time + ' on hold. ' + last.end + '.' + value +
    '\n\n“Your call is important to us.” — Please Hold'
}

function update() {
  if (!loaded) return
  const raw = byId('rate').value.trim().replace(',', '.')
  const [hours, minutes, seconds] = times.map(input => Number(input.value))
  const liveSeconds = elapsed()
  const duration = mode === 'manual' ? hours * 3600 + minutes * 60 + seconds : liveSeconds
  byId('watch').textContent = TimePaper.clock(liveSeconds)

  let warning = ''
  if (mode === 'manual' && (minutes >= 60 || seconds >= 60 ||
      times.some(input => !/^\d{0,2}$/.test(input.value)))) {
    warning = 'Use 0–99 hours and 0–59 minutes or seconds.'
  } else if (raw && !/^(?:\d{1,4}(?:\.\d{0,2})?|\.\d{1,2})$/.test(raw)) {
    warning = 'Enter an hourly rate from 0 to 9999.99 or leave it blank.'
  }
  if (byId('warning').textContent !== warning) byId('warning').textContent = warning
  byId('warning').hidden = !warning
  byId('share').disabled = byId('save').disabled = byId('copy').disabled = !!warning || !duration
  byId('paper').classList.toggle('invalid', !!warning)
  if (warning) {
    note('Correct the values to update your receipt.')
    return
  }

  const data = {
    seconds: duration,
    cents: Math.round(Number(raw) * 100),
    unit: byId('unit').value,
    end: byId('outcome').value,
    sample: mode === 'manual' && sample
  }
  last = { ...data, ...TimePaper.show(byId('paper'), byId('earth'), data) }
  byId('paper').setAttribute('aria-label', caption())
  if (data.sample) note('Sample receipt. Enter your own wait to personalize it.')
  else if (startedAt !== null) note('Timer running. Keep this tab open.')
  else if (!duration) note(mode === 'live' ? 'Start the timer to record your wait.' : 'Enter a wait of at least one second.')
  else note('Your receipt stays on this device until you share it.')
}

function stop() {
  if (startedAt !== null) storedMs += Math.max(0, Date.now() - startedAt)
  startedAt = null
  byId('start').textContent = elapsed() === limit ? 'Restart' : storedMs ? 'Resume' : 'Start'
}

function toggle(next) {
  if (mode === next) return
  if (mode === 'live') stop()
  outcomes[mode] = byId('outcome').value
  mode = next
  for (const name of ['manual', 'live']) {
    byId(name).setAttribute('aria-pressed', mode === name)
  }
  byId('manualbox').hidden = mode !== 'manual'
  byId('clockbox').hidden = mode !== 'live'
  byId('outcome').value = outcomes[mode]
  update()
}

byId('manual').onclick = () => toggle('manual')
byId('live').onclick = () => toggle('live')
for (const field of times) {
  field.onfocus = () => field.select()
  field.onblur = () => {
    if (/^\d{0,2}$/.test(field.value)) field.value = field.value.padStart(2, '0')
    update()
  }
}
for (const field of [...times, byId('rate'), byId('unit'), byId('outcome')]) {
  field.oninput = () => {
    if (mode === 'manual' && (times.includes(field) || field === byId('outcome'))) sample = false
    update()
  }
}

byId('start').onclick = () => {
  if (startedAt === null) {
    if (elapsed() === limit) storedMs = 0
    startedAt = Date.now()
    tick = elapsed()
    byId('start').textContent = 'Pause'
  } else stop()
  update()
}

byId('reset').onclick = () => {
  storedMs = 0
  startedAt = null
  byId('start').textContent = 'Start'
  byId('outcome').value = 'Still waiting'
  update()
}

setInterval(() => {
  if (startedAt === null || tick === elapsed()) return
  tick = elapsed()
  if (tick === limit) stop()
  update()
}, 200)

// Manual copy remains available if clipboard access is blocked.
byId('copy').onclick = async () => {
  const text = caption()
  try {
    await navigator.clipboard.writeText(text)
    note('Caption copied. Add your receipt image when you post.')
  } catch {
    byId('caption').value = text
    byId('fallback').showModal()
    byId('caption').select()
  }
}

function exportCard() {
  const canvas = document.createElement('canvas')
  TimePaper.card(canvas, byId('paper'))
  return new Promise((resolve, reject) => {
    canvas.toBlob(blob => blob ? resolve(blob) : reject(new Error('PNG unavailable')), 'image/png')
  })
}

function filename() {
  return 'PleaseHold-' + last.time.replaceAll(':', '-') + '.png'
}

byId('save').onclick = async () => {
  if (!last || byId('save').disabled) return
  const name = filename()
  try {
    const blob = await exportCard()
    const link = document.createElement('a')
    const url = URL.createObjectURL(blob)
    link.href = url
    link.download = name
    document.body.appendChild(link)
    link.click()
    link.remove()
    setTimeout(() => URL.revokeObjectURL(url), 60000)
    note('Receipt ready. Look for the PNG in your downloads.')
  } catch {
    note('Unable to export the image. You can still copy the caption.')
  }
}

// Show the native share button only if this device supports PNG sharing.
try {
  const sampleFile = new File([''], 'receipt.png', { type: 'image/png' })
  byId('share').hidden = !(navigator.share && navigator.canShare?.({ files: [sampleFile] }))
} catch {
  byId('share').hidden = true
}

byId('share').onclick = async () => {
  if (!last || byId('share').disabled) return
  const name = filename()
  const text = caption()
  try {
    const file = new File([await exportCard()], name, { type: 'image/png' })
    await navigator.share({ files: [file], title: 'Please Hold · Time Receipt', text })
  } catch (error) {
    if (error.name !== 'AbortError') note('Use Save PNG and Copy caption to share this receipt.')
  }
}

byId('closefb').onclick = () => byId('fallback').close()

// Only copy the published mint when it matches the visible address.
function validMint(value) {
  if (typeof value !== 'string' || value.length < 32 || value.length > 44) return false
  const alphabet = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz'
  let total = 0n
  for (const digit of value) {
    const n = alphabet.indexOf(digit)
    if (n < 0) return false
    total = total * 58n + BigInt(n)
  }
  const leading = value.match(/^1*/)[0].length
  return total > 0n && leading + Math.ceil(total.toString(16).length / 2) === 32
}

const mint = byId('contract').dataset.mint
if (validMint(mint) && byId('address').textContent === mint) {
  byId('copy-mint').hidden = false
  byId('copy-mint').disabled = false
  byId('copy-mint').onclick = async () => {
    try {
      await navigator.clipboard.writeText(mint)
      byId('mint-msg').textContent = 'Address copied. Check the full text after pasting.'
    } catch {
      const range = document.createRange()
      range.selectNodeContents(byId('address'))
      const selection = window.getSelection()
      selection?.removeAllRanges()
      selection?.addRange(range)
      byId('mint-msg').textContent = 'Clipboard unavailable. Copy the full address manually.'
    }
  }
}

const menu = byId('menu')
const nav = byId('nav')
function openMenu(open) {
  menu.setAttribute('aria-expanded', open)
  nav.classList.toggle('open', open)
}
menu.onclick = () => {
  const open = menu.getAttribute('aria-expanded') !== 'true'
  openMenu(open)
  if (open) nav.querySelector('a').focus({ preventScroll: true })
}
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) openMenu(false)
})
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    openMenu(false)
    menu.focus()
  }
})
document.addEventListener('focusin', event => {
  if (!nav.contains(event.target) && event.target !== menu) openMenu(false)
})

// Hold music is synthesized in the tab when the listener opts in.
let audio, melody
let step = 0
const tune = [
  76, 79, 81, 0, 79, 74, 71, 0, 72, 76, 79, 83, 81, 0, 74, 0,
  79, 78, 74, 71, 69, 72, 76, 0, 74, 0, 71, 74, 69, 67, 0, 0
]

function playPitch(number, duration) {
  if (!number) return
  const at = audio.currentTime
  const tone = audio.createOscillator()
  const gain = audio.createGain()
  tone.frequency.value = 440 * 2 ** ((number - 69) / 12)
  tone.type = 'sine'
  gain.gain.setValueAtTime(0.0001, at)
  gain.gain.exponentialRampToValueAtTime(0.045, at + 0.035)
  gain.gain.exponentialRampToValueAtTime(0.0001, at + duration)
  tone.connect(gain)
  gain.connect(audio.destination)
  tone.start(at)
  tone.stop(at + duration + 0.01)
}

function chord() {
  playPitch(tune[step], 0.72)
  if (step % 4 === 0) playPitch([48, 47, 45, 50, 43, 48, 50, 43][step / 4], 1.35)
  step = (step + 1) % tune.length
}

byId('music').onclick = async () => {
  byId('music').disabled = true
  byId('audio-note').hidden = true
  try {
    if (!audio) audio = new (window.AudioContext || window.webkitAudioContext)()
    if (melody) {
      clearInterval(melody)
      melody = null
      await audio.suspend()
    } else {
      await audio.resume()
      chord()
      melody = setInterval(chord, 330)
    }
    byId('music').setAttribute('aria-pressed', !!melody)
    byId('music').setAttribute('aria-label', melody ? 'Mute hold music' : 'Play hold music')
  } catch {
    byId('audio-note').textContent = 'Audio is unavailable in this browser.'
    byId('audio-note').hidden = false
  } finally {
    byId('music').disabled = false
  }
}

Promise.all([
  document.fonts.load('700 36px Face'),
  document.fonts.load('400 36px Receipt'),
  byId('earth').decode()
]).then(() => {
  loaded = true
  update()
}).catch(() => note('The receipt artwork could not load. Reload this page to try again.'))
