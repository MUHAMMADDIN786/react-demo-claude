import { useState } from 'react'
import './Features.css'

const features = [
  {
    icon: '⚛️',
    title: 'Components',
    description:
      'React apps are built from reusable components. Each component manages its own structure and appearance.',
  },
  {
    icon: '🔄',
    title: 'State & Props',
    description:
      'State holds data that can change over time. Props pass data from parent to child components.',
  },
  {
    icon: '🪝',
    title: 'Hooks',
    description:
      'Hooks like useState and useEffect let you use React features without writing class components.',
  },
  {
    icon: '🎨',
    title: 'Styling',
    description:
      'Style React components with plain CSS, CSS Modules, or libraries like Tailwind and styled-components.',
  },
  {
    icon: '🚀',
    title: 'Vite',
    description:
      'Vite is a lightning-fast build tool that powers modern React development with instant HMR.',
  },
  {
    icon: '📦',
    title: 'npm Packages',
    description:
      'The npm ecosystem gives you thousands of libraries to extend your app with minimal effort.',
  },
]

function FeatureCard({ icon, title, description }) {
  const [flipped, setFlipped] = useState(false)

  return (
    <div
      className={`feature-card ${flipped ? 'flipped' : ''}`}
      onClick={() => setFlipped(!flipped)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && setFlipped(!flipped)}
    >
      <div className="card-front">
        <span className="card-icon">{icon}</span>
        <h3>{title}</h3>
        <p className="card-hint">Click to learn more</p>
      </div>
      <div className="card-back">
        <p>{description}</p>
        <p className="card-hint">Click to flip back</p>
      </div>
    </div>
  )
}

export default function Features() {
  return (
    <section id="features" className="features-section">
      <h2 className="section-title">Core Concepts</h2>
      <p className="section-subtitle">Click any card to see the description</p>
      <div className="features-grid">
        {features.map((f) => (
          <FeatureCard key={f.title} {...f} />
        ))}
      </div>
    </section>
  )
}
