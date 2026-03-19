import confetti from 'canvas-confetti'

export function fireGreenConfetti() {
  const count = 200
  const defaults = { origin: { y: 0.7 } }

  function fire(particleRatio: number, opts: confetti.Options) {
    confetti({ ...defaults, ...opts, particleCount: Math.floor(count * particleRatio) })
  }

  fire(0.25, { spread: 26, startVelocity: 55, colors: ['#1B8A3E', '#2DB055'] })
  fire(0.2, { spread: 60, colors: ['#F2456A', '#FF6B8A'] })
  fire(0.35, { spread: 100, decay: 0.91, scalar: 0.8, colors: ['#1B8A3E', '#F2456A', '#FFD166'] })
  fire(0.1, { spread: 120, startVelocity: 25, decay: 0.92, scalar: 1.2, colors: ['#0D5C26', '#F2456A'] })
  fire(0.1, { spread: 120, startVelocity: 45, colors: ['#1B8A3E', '#FF6B8A'] })
}
