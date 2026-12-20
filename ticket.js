'use strict'

/* The same receipt values drive the canvas, text caption and tests. */
;(function (root) {
  const labels = {
    EUR: '€', USD: '$', GBP: '£', CAD: 'C$', AUD: 'A$', INR: '₹', PLN: 'PLN '
  }

  function clock(seconds) {
    const hours = Math.floor(seconds / 3600)
    const minutes = Math.floor(seconds / 60) % 60
    return [hours, minutes, seconds % 60]
      .map(value => String(value).padStart(2, '0'))
      .join(':')
  }

  function price(cents, unit) {
    return labels[unit] + (cents / 100).toFixed(2)
  }

  function summary({ seconds, cents, unit }) {
    const time = clock(seconds)
    if (!cents) {
      return { time, total: seconds.toLocaleString('en-US') + ' sec', withRate: false, rate: '—' }
    }

    // Keep the hourly rate in cents, rounding only the final value.
    const cost = Math.round(seconds * cents / 3600)
    return { time, total: price(cost, unit), withRate: true, rate: price(cents, unit) + '/h' }
  }

  function show(canvas, earth, o) {
    const W = 840, H = 1210, b = '#161511'
    canvas.width = W
    canvas.height = H
    const c = canvas.getContext('2d')
    const { time, total, withRate, rate } = summary(o)

    function txt(s, x, y, size, weight = 400, font = 'Receipt', pos = 'center', max = 712, color = b, stroke = 0) {
      c.save()
      c.font = weight + ' ' + size + 'px ' + font + ', sans-serif'
      c.textAlign = pos
      c.fillStyle = color
      c.strokeStyle = color
      if (stroke) {
        c.lineJoin = 'round'
        c.lineWidth = stroke
        c.strokeText(s, x, y, max)
      }
      c.fillText(s, x, y, max)
      c.restore()
    }

    function rule(y) {
      c.save()
      c.lineWidth = 3.5
      c.strokeStyle = b
      c.setLineDash([15, 10])
      c.beginPath()
      c.moveTo(60, y)
      c.lineTo(780, y)
      c.stroke()
      c.restore()
    }

    // Zig-zag edges of the paper slip.
    c.fillStyle = '#fffcf0'
    c.beginPath()
    c.moveTo(0, 0)
    for (let i = 0; i < 30; i++) {
      c.lineTo(i * 28 + 14, 14)
      c.lineTo(i * 28 + 28, 0)
    }
    c.lineTo(W, H)
    for (let i = 30; i > 0; i--) {
      c.lineTo(i * 28 - 14, H - 14)
      c.lineTo(i * 28 - 28, H)
    }
    c.closePath()
    c.fill()
    c.save()
    c.beginPath()
    c.arc(420, 156, 104, 0, Math.PI*2)
    c.clip()
    c.drawImage(earth, 316, 52, 208, 208)
    c.restore()
    txt('PLEASE HOLD', 420, 341, 76, 700, 'Face', 'center', 700, b, 3.8)
    txt('T I M E   R E C E I P T', 420, 394, 30)
    rule(434)
    txt('TIME ON HOLD', 420, 510, 37)
    txt(time, 420, 642, 143, 400, 'Receipt', 'center', 723, b, 5.5)
    rule(691)
    txt('Outcome', 60, 761, 37, 400, 'Receipt', 'left', 200)
    txt(o.end, 780, 761, 37, 400, 'Receipt', 'right', 497)
    txt('Hourly rate', 60, 822, 37, 400, 'Receipt', 'left', 330)
    txt(rate, 780, 822, 37, 400, 'Receipt', 'right', 366)
    rule(862)
    txt(withRate ? 'Time value' : 'Time lost', 60, 956, 61, 700, 'Face', 'left', 319, b, 2)
    txt(total, 780, 956, 72, 700, 'Face', 'right', 380, b, 2)
    c.save()
    c.translate(420, 1040)
    c.rotate(-.048)
    const red = '#ca371d'
    c.lineWidth = 5
    c.strokeStyle = red
    c.strokeRect(-236, -40, 472, 80)
    txt('NON-REFUNDABLE', 0, 17, 51, 700, 'Face', 'center', 429, red, 1.6)
    c.restore()
    txt((o.sample ? 'EXAMPLE' : 'SELF-REPORTED') + '  /  NO PAYMENT DUE', 420, 1152, 31, 400, 'Receipt', 'center', 736)
    return {time, total, withRate, rate}
  }

  // Place the slip onto the full-size social image.
  function card(canvas, paper) {
    canvas.width = 1200
    canvas.height = 1500
    const c = canvas.getContext('2d')
    c.fillStyle = '#ffca15'
    c.fillRect(0, 0, 1200, 1500)
    c.save()
    c.translate(600, 749)
    c.rotate(.048)
    c.shadowColor = '#48270040'
    c.shadowBlur = 42
    c.shadowOffsetX = 10
    c.shadowOffsetY = 28
    c.drawImage(paper, -464, -668, 928, 1336)
    c.restore()
    for (const [x, y, a] of [[85, 240, -.7], [1120, 1192, 2.4]]) {
      c.save()
      c.translate(x, y)
      c.rotate(a)
      c.strokeStyle = '#161511'
      c.lineCap = 'round'
      c.lineWidth = 12
      for (const [i, j, k, l] of [[0, 0, 0, -59], [31, 8, 58, -33], [-32, 7, -63, -37]]) {
        c.beginPath()
        c.moveTo(i, j)
        c.lineTo(k, l)
        c.stroke()
      }
      c.restore()
    }
  }

  const tools = { show, card, clock, summary }
  if (typeof module !== 'undefined' && module.exports) module.exports = tools
  else root.TimePaper = tools
})(globalThis)
