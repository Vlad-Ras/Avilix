import { useEffect, useRef } from 'react'

function paint(canvas) {
  const ctx = canvas.getContext('2d')
  ctx.scale(2, 2)
  ctx.translate(300, 283)
  function face(points, colors, edge, width = 1) {
    const [x, y] = points[0]
    const [u, v] = points[2]
    const gradient = ctx.createLinearGradient(x, y, u, v)
    colors.forEach((c, i) => gradient.addColorStop(i / (colors.length - 1), c))
    ctx.beginPath()
    points.forEach(([a, b]) => ctx.lineTo(a, b))
    ctx.closePath()
    ctx.fillStyle = gradient
    ctx.fill()
    ctx.strokeStyle = edge
    ctx.lineWidth = width
    ctx.stroke()
  }
  function block(x, y, r, h, light) {
    ctx.save()
    ctx.translate(x, y)
    ctx.lineJoin = 'round'
    const t = r * 0.51
    const a = [-r, 0],
      b = [0, t],
      c = [r, 0],
      d = [0, -t]
    const e = [0, t + h],
      f = [-r, h],
      g = [r, h]
    const edge = light ? '#75ffb5' : '#377460'
    if (light) {
      ctx.shadowBlur = 65
      ctx.shadowColor = '#12ff8288'
    }
    face(
      [a, b, e, f],
      light ? ['#24ef89', '#04a558'] : ['#133d30', '#061812', '#0e3226'],
      edge,
    )
    face(
      [b, c, g, e],
      light ? ['#00a553', '#005932'] : ['#06110e', '#0e2b23', '#030f0a'],
      edge,
    )
    ctx.shadowBlur = 0
    face(
      [a, d, c, b],
      light
        ? ['#1fef83', '#8dffc0', '#23f78b']
        : ['#143b2e', '#295a47', '#102d25'],
      light ? '#c5ffde' : '#51957a',
      1.3,
    )
    ctx.restore()
  }
  for (let i = -9; i <= 9; i++) {
    for (const dir of [-1, 1]) {
      ctx.beginPath()
      ctx.moveTo(-320, i * 41 - 163 * dir)
      ctx.lineTo(320, i * 41 + 163 * dir)
      ctx.strokeStyle = '#4ec68b26'
      ctx.stroke()
    }
  }
  for (const [x, y, r] of [
    [-217, -107, 16],
    [200, -149, 21],
    [239, 47, 10],
    [-195, 133, 12],
    [108, -210, 8],
  ]) {
    block(x, y, r, r, true)
  }
  for (let z = 0; z < 3; z++) {
    for (let i = 0; i < 3; i++)
      for (let j = 0; j < 3; j++) {
        const light =
          (z === 1 && i + j !== 1) || (z === 2 && i === 1 && j === 1)
        const lift = z === 2 && i === 1 && j === 1 ? 52 : 0
        const x = (i - j) * 65,
          y = (i + j - 2) * 33 + 66 - z * 89 - lift
        block(x, y, 61, 60, light)
      }
  }
}
export default function Artwork() {
  const ref = useRef(null)
  useEffect(() => {
    const canvas = ref.current
    canvas.width = 1200
    paint(canvas)
  }, [])
  return (
    <canvas
      aria-hidden="true"
      className="art"
      ref={ref}
      width="1200"
      height="1100"
    />
  )
}
