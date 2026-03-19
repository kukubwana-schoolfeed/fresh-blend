'use client'

const FRUITS = [
  { emoji: '🍓', size: 28, top: '15%', left: '8%', duration: 8, orbit: 'fruitOrbit1' },
  { emoji: '🍌', size: 24, top: '60%', left: '5%', duration: 12, orbit: 'fruitOrbit2' },
  { emoji: '🥭', size: 30, top: '25%', right: '42%', duration: 10, orbit: 'fruitOrbit1' },
  { emoji: '🍋', size: 22, top: '70%', right: '45%', duration: 9, orbit: 'fruitOrbit2' },
  { emoji: '🍍', size: 26, top: '10%', left: '35%', duration: 11, orbit: 'fruitOrbit1' },
  { emoji: '🥑', size: 24, top: '80%', left: '20%', duration: 7, orbit: 'fruitOrbit2' },
]

export default function FruitParticles() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {FRUITS.map((f, i) => (
        <div
          key={i}
          className="absolute select-none"
          style={{
            fontSize: f.size,
            top: f.top,
            left: (f as any).left,
            right: (f as any).right,
            opacity: 0.7,
            animation: `${f.orbit} ${f.duration}s ease-in-out infinite`,
          }}
        >
          {f.emoji}
        </div>
      ))}
    </div>
  )
}
