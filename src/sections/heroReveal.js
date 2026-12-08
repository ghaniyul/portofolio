// Burn reveal for the hero portrait.
//
// Hover: a low-resolution mask collects soft brush stamps along an eased
// pointer path and fades a little every frame, so the peek trails behind the
// cursor and closes by itself. The mask is not used as is: it is burnt through
// a fine noise field, so the hole has a ragged edge with a glowing ember rim,
// and it smoulders shut as the mask fades. While it is active the canvas draws
// BOTH portraits, so inside the hole the photo underneath is fully replaced,
// never layered. The page hides the two <img> elements while painting
// (onPainting) and shows them again when the trail has faded and the loop sleeps.
//
// sweep() is the full swap: the old portrait burns away. A noise field decides
// where it goes first, so holes open in many places at once and spread into each
// other; the new portrait shows through the holes and every hole has a glowing
// ember rim. The rim is clipped to the figure's silhouette so it never tints
// the white page.

const MASK_SCALE = 0.5 // mask pixels per CSS pixel: lower is softer and cheaper

export function createTrailReveal({ host, canvas, getBase, getOther, onPainting, reduced = false, radius = 120 }) {
  const ctx = canvas.getContext('2d')
  const mask = document.createElement('canvas')
  const mctx = mask.getContext('2d', { willReadFrequently: true })
  const layer = document.createElement('canvas') // the "other" portrait, masked
  const lctx = layer.getContext('2d')

  let width = 0
  let height = 0
  let dpr = 1
  let raf = 0
  let idleMs = 0
  let lastT = 0 // previous frame time: the trail runs on time, not frame count
  let painting = false
  let enabled = true
  let sweeping = null // { from, to, start, duration, onDone } while a swap runs

  // Helpers for the burn swap.
  const band = document.createElement('canvas') // low-res: where the new portrait shows
  const bctx = band.getContext('2d')
  const ember = document.createElement('canvas') // low-res: the glowing rims
  const ectx = ember.getContext('2d')
  const light = document.createElement('canvas') // rims at full size, clipped to the figure
  const gctx = light.getContext('2d')
  const shape = document.createElement('canvas') // union of both portraits
  const sctx = shape.getContext('2d')
  let shapeReady = false
  let noise = null // swap noise: Float32Array in 0..1, one value per low-res pixel
  let trailNoise = null // finer noise for the hover burn, kept until resize

  const p = { tx: 0, ty: 0, x: 0, y: 0, lx: null, ly: null, r: radius, active: false }

  const resize = () => {
    width = host.offsetWidth
    height = host.offsetHeight
    if (!width || !height) return
    dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    canvas.width = layer.width = light.width = shape.width = Math.round(width * dpr)
    canvas.height = layer.height = light.height = shape.height = Math.round(height * dpr)
    mask.width = band.width = ember.width = Math.ceil(width * MASK_SCALE)
    mask.height = band.height = ember.height = Math.ceil(height * MASK_SCALE)
    noise = null
    trailNoise = null
    shapeReady = false
  }

  // Same fit as the <img> elements: contain, anchored bottom centre.
  const ready = img => img?.complete && img.naturalWidth > 0
  const fit = img => {
    const s = Math.min(width / img.naturalWidth, height / img.naturalHeight)
    const w = img.naturalWidth * s
    const h = img.naturalHeight * s
    return [(width - w) / 2, height - h, w, h]
  }

  const stamp = (x, y, r) => {
    const sx = x * MASK_SCALE
    const sy = y * MASK_SCALE
    const sr = r * MASK_SCALE
    const g = mctx.createRadialGradient(sx, sy, 0, sx, sy, sr)
    // Long falloff: no visible rim, the edge simply dissolves.
    g.addColorStop(0, 'rgba(0,0,0,1)')
    g.addColorStop(0.35, 'rgba(0,0,0,0.85)')
    g.addColorStop(0.7, 'rgba(0,0,0,0.35)')
    g.addColorStop(1, 'rgba(0,0,0,0)')
    mctx.fillStyle = g
    mctx.beginPath()
    mctx.arc(sx, sy, sr, 0, Math.PI * 2)
    mctx.fill()
  }

  const setPainting = on => {
    if (painting === on) return
    painting = on
    onPainting?.(on)
  }

  const frame = now => {
    raf = 0
    if (sweeping) return
    const base = getBase()
    const other = getOther()
    if (!ready(base) || !ready(other)) {
      raf = requestAnimationFrame(frame)
      return
    }

    // Same feel at 30, 60 or 120 Hz: every rate below is "per 60 Hz frame".
    const dt = lastT ? Math.min(64, now - lastT) : 1000 / 60
    lastT = now
    const k = dt / (1000 / 60)
    const ease = reduced ? 1 : 1 - (1 - 0.14) ** k
    const dx = p.tx - p.x
    const dy = p.ty - p.y
    p.x += dx * ease
    p.y += dy * ease

    // Faster strokes open a slightly wider brush, then it settles back.
    const speed = Math.hypot(dx, dy)
    const target = radius * (1 + Math.min(speed / 160, 0.3))
    p.r += (target - p.r) * (1 - 0.9 ** k)

    if (p.active) {
      idleMs = 0
      if (p.lx == null) {
        stamp(p.x, p.y, p.r)
      } else {
        // Stamp along the eased segment so fast moves leave a continuous ribbon.
        const dist = Math.hypot(p.x - p.lx, p.y - p.ly)
        const step = Math.max(3, p.r * 0.15)
        const n = Math.max(1, Math.ceil(dist / step))
        for (let i = 1; i <= n; i++) stamp(p.lx + ((p.x - p.lx) * i) / n, p.ly + ((p.y - p.ly) * i) / n, p.r)
      }
      p.lx = p.x
      p.ly = p.y
    } else {
      idleMs += dt
    }

    // Fade the whole mask a little: this is the trail.
    mctx.globalCompositeOperation = 'destination-out'
    mctx.fillStyle = `rgba(0,0,0,${1 - (1 - (reduced ? 0.3 : 0.06)) ** k})`
    mctx.fillRect(0, 0, mask.width, mask.height)
    mctx.globalCompositeOperation = 'source-over'

    // Burn the mask through the noise, then draw both portraits through it.
    if (!shapeReady) buildShape(base, other)
    if (!trailNoise || trailNoise.length !== mask.width * mask.height) trailNoise = makeNoise(TRAIL_OCTAVES, 7.3)
    burnTrail()
    composite(base, other)

    // The canvas now shows the full portrait, so the <img> pair can step aside.
    setPainting(true)

    // Two and a half seconds after the last stroke the mask is empty: sleep.
    if (idleMs > 2500) {
      handBack(base)
      return
    }
    raf = requestAnimationFrame(frame)
  }

  const wake = () => {
    if (!raf) raf = requestAnimationFrame(frame)
  }

  // Give the screen back to the <img> pair without a blank frame. An image that
  // has been hidden (the photo behind the snake on first load) may not be
  // decoded yet, and showing it undecoded paints nothing for a frame or two:
  // the flicker. So the canvas keeps its last frame, which already looks
  // exactly like that image, until decode() says it is ready to paint.
  let handing = 0
  const handBack = img => {
    const token = ++handing
    const done = () => {
      if (token === handing && !sweeping && !raf) clear()
    }
    if (img?.decode) img.decode().then(done, done)
    else done()
  }

  function clear() {
    if (sweeping) return
    cancelAnimationFrame(raf)
    raf = 0
    idleMs = 0
    lastT = 0
    p.active = false
    p.lx = p.ly = null
    mctx.clearRect(0, 0, mask.width, mask.height)
    // Bring the <img> pair back first, then empty the canvas in the same task: no flash.
    setPainting(false)
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
  }

  // ---------- Full swap: the burn ----------
  const easeInOut = t => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2)

  const buildShape = (a, b) => {
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    sctx.clearRect(0, 0, width, height)
    sctx.drawImage(a, ...fit(a))
    sctx.drawImage(b, ...fit(b))
    shapeReady = true
  }

  // Fractal value noise over the low-res grid, then flattened through its own
  // histogram so the burnt area grows at an even rate. The swap gets a new seed
  // every time, so its holes open in different places.
  const SWEEP_OCTAVES = [
    [150, 0.55],
    [64, 0.28],
    [26, 0.17],
  ]
  // The hover hole is small: finer grain, so its edge tears instead of bulging.
  const TRAIL_OCTAVES = [
    [38, 0.55],
    [17, 0.3],
    [8, 0.15],
  ]
  const makeNoise = (octaves, seed = Math.random() * 1000) => {
    const w = band.width
    const h = band.height
    const hash = (x, y) => {
      const s = Math.sin(x * 127.1 + y * 311.7 + seed) * 43758.5453
      return s - Math.floor(s)
    }
    const smooth = t => t * t * (3 - 2 * t)
    const value = (x, y) => {
      const xi = Math.floor(x)
      const yi = Math.floor(y)
      const u = smooth(x - xi)
      const v = smooth(y - yi)
      const a = hash(xi, yi)
      const b = hash(xi + 1, yi)
      const c = hash(xi, yi + 1)
      const d = hash(xi + 1, yi + 1)
      return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v
    }
    // Cell sizes are in CSS pixels.
    const out = new Float32Array(w * h)
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        const cx = x / MASK_SCALE
        const cy = y / MASK_SCALE
        let n = 0
        for (const [size, amp] of octaves) n += value(cx / size, cy / size) * amp
        out[y * w + x] = n
      }
    }
    const BINS = 1024
    const hist = new Uint32Array(BINS)
    for (let i = 0; i < out.length; i++) hist[Math.min(BINS - 1, (out[i] * BINS) | 0)]++
    const cdf = new Float32Array(BINS)
    let sum = 0
    for (let i = 0; i < BINS; i++) {
      sum += hist[i]
      cdf[i] = sum / out.length
    }
    for (let i = 0; i < out.length; i++) out[i] = cdf[Math.min(BINS - 1, (out[i] * BINS) | 0)]
    return out
  }

  const RIM = 0.08 // width of the ember rim, in noise units (a share of the area)
  const SOFT = 0.025 // feather of the burnt edge
  let bandImg = null
  let emberImg = null

  const TRAIL_RIM = 0.22 // the hover rim, in mask units: wide enough to read as embers on a small hole
  const TRAIL_SOFT = 0.03

  const buffers = () => {
    if (!bandImg || bandImg.width !== band.width || bandImg.height !== band.height) {
      bandImg = bctx.createImageData(band.width, band.height)
      emberImg = ectx.createImageData(band.width, band.height)
    }
  }

  // One low-res pixel. d > 0 means burnt through (d is how far past the edge).
  // The rim runs just ahead of the burnt edge: hot pale core, red outside.
  const cell = (m, e, j, d, rim, soft) => {
    m[j + 3] = Math.min(1, Math.max(0, (d + soft) / (2 * soft))) * 255
    let g = 1 - Math.abs(d + rim * 0.35) / rim
    if (g > 0) {
      g = g * g * (3 - 2 * g)
      const k = g * g
      e[j] = 214 + 41 * k
      e[j + 1] = 24 + 196 * k
      e[j + 2] = 32 + 128 * k
      e[j + 3] = g * 245
    } else {
      e[j + 3] = 0
    }
  }

  // Swap step: a pixel has burnt once the threshold passes its noise value.
  const burn = threshold => {
    buffers()
    const m = bandImg.data
    const e = emberImg.data
    for (let i = 0; i < noise.length; i++) cell(m, e, i * 4, threshold - noise[i], RIM, SOFT)
    bctx.putImageData(bandImg, 0, 0)
    ectx.putImageData(emberImg, 0, 0)
  }

  // Hover step: the brush mask is the heat. Where it is strong enough to beat
  // the noise the portrait has burnt through; as it fades the hole closes.
  const burnTrail = () => {
    buffers()
    const src = mctx.getImageData(0, 0, mask.width, mask.height).data
    const m = bandImg.data
    const e = emberImg.data
    for (let i = 0; i < trailNoise.length; i++) {
      const j = i * 4
      const heat = src[j + 3] / 255
      if (heat < 0.04) {
        m[j + 3] = 0
        e[j + 3] = 0
        continue
      }
      cell(m, e, j, heat - (0.24 + 0.52 * trailNoise[i]), TRAIL_RIM, TRAIL_SOFT)
    }
    bctx.putImageData(bandImg, 0, 0)
    ectx.putImageData(emberImg, 0, 0)
  }

  // Draw `from` with the burnt area cut out, `to` inside it, embers on top.
  const composite = (from, to) => {
    lctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    lctx.globalCompositeOperation = 'source-over'
    lctx.clearRect(0, 0, width, height)
    lctx.drawImage(to, ...fit(to))
    lctx.globalCompositeOperation = 'destination-in'
    lctx.drawImage(band, 0, 0, width, height)

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.globalCompositeOperation = 'source-over'
    ctx.clearRect(0, 0, width, height)
    ctx.drawImage(from, ...fit(from))
    ctx.globalCompositeOperation = 'destination-out'
    ctx.drawImage(band, 0, 0, width, height)
    ctx.globalCompositeOperation = 'source-over'
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.drawImage(layer, 0, 0)

    // Ember rims: a soft bloom plus the sharp rim, kept inside the figure.
    gctx.setTransform(1, 0, 0, 1, 0, 0)
    gctx.globalCompositeOperation = 'source-over'
    gctx.clearRect(0, 0, light.width, light.height)
    gctx.filter = `blur(${Math.round(4 * dpr)}px)`
    gctx.drawImage(ember, 0, 0, light.width, light.height)
    gctx.filter = 'none'
    gctx.drawImage(ember, 0, 0, light.width, light.height)
    gctx.globalCompositeOperation = 'destination-in'
    gctx.drawImage(shape, 0, 0)
    ctx.drawImage(light, 0, 0)
  }

  const sweepFrame = now => {
    raf = 0
    const s = sweeping
    if (!s) return
    if (!ready(s.from) || !ready(s.to)) {
      raf = requestAnimationFrame(sweepFrame)
      return
    }
    if (s.start == null) s.start = now
    if (!shapeReady) buildShape(s.from, s.to)
    if (!noise || noise.length !== band.width * band.height) noise = makeNoise(SWEEP_OCTAVES)

    const raw = Math.min(1, (now - s.start) / s.duration)
    // From "nothing burnt, no rim showing" to "all burnt, rim gone".
    const lo = -RIM * 1.4
    const hi = 1 + Math.max(SOFT, RIM * 0.7)
    burn(lo + (hi - lo) * easeInOut(raw))

    composite(s.from, s.to)

    setPainting(true)

    if (raw < 1) {
      raf = requestAnimationFrame(sweepFrame)
      return
    }
    // Done: let the page switch its <img> pair first, then hand the canvas back.
    sweeping = null
    noise = null
    shapeReady = false
    s.onDone?.()
    handBack(s.to)
  }

  const ro = new ResizeObserver(() => {
    resize()
    if (!sweeping) clear()
  })
  ro.observe(host)
  resize()
  // Decode both portraits up front, so neither has to decode mid-animation.
  for (const img of [getBase(), getOther()]) img?.decode?.().catch(() => {})

  return {
    // Start a stroke where the pointer entered, so nothing streaks across the face.
    start(x, y) {
      if (!enabled) return
      handing++ // a stroke takes over the canvas: drop any pending hand-back
      p.tx = p.x = x
      p.ty = p.y = y
      p.lx = p.ly = null
      p.r = radius * 0.55
      p.active = true
      wake()
    },
    move(x, y) {
      if (!enabled) return
      p.tx = x
      p.ty = y
      if (!p.active) this.start(x, y)
      wake()
    },
    end() {
      p.active = false
      p.lx = p.ly = null
      if (raf || painting) wake()
    },
    // Full swap from one portrait to the other: the old one burns away.
    sweep({ from, to, duration = 2000, onDone }) {
      handing++
      cancelAnimationFrame(raf)
      raf = 0
      mctx.clearRect(0, 0, mask.width, mask.height)
      p.active = false
      p.lx = p.ly = null
      if (reduced) {
        onDone?.()
        clear()
        return
      }
      sweeping = { from, to, start: null, duration, onDone }
      raf = requestAnimationFrame(sweepFrame)
    },
    get busy() {
      return Boolean(sweeping)
    },
    // Paused while the full swap animates, so the two effects never mix.
    setEnabled(on) {
      enabled = on
      if (!on) clear()
    },
    clear,
    destroy() {
      ro.disconnect()
      sweeping = null
      clear()
    },
  }
}
