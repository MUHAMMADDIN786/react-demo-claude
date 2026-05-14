import { useState } from 'react'
import './About.css'

const tabs = [
  {
    label: 'What is React?',
    content: `React is a JavaScript library for building user interfaces, maintained by Meta.
It uses a component-based architecture where you compose small, reusable pieces into complex UIs.
React efficiently updates the DOM using a Virtual DOM — only re-rendering what actually changed.`,
  },
  {
    label: 'Why React?',
    content: `React has a massive ecosystem, great developer tools, and a huge community.
Its declarative style makes your code predictable and easy to debug.
It runs everywhere: web, mobile (React Native), desktop, and even in terminal apps.`,
  },
  {
    label: 'What Next?',
    content: `After learning the basics, explore React Router for navigation, Zustand or Redux for state management,
and React Query for server data fetching.
For full-stack apps, check out Next.js which adds SSR and file-based routing on top of React.`,
  },
]

export default function About() {
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="about" className="about-section">
      <div className="about-inner">
        <h2 className="section-title">About This Demo</h2>
        <div className="tab-bar">
          {tabs.map((tab, i) => (
            <button
              key={tab.label}
              className={`tab-btn ${activeTab === i ? 'active' : ''}`}
              onClick={() => setActiveTab(i)}
            >
              {tab.label}
            </button>
          ))}
        </div>
        <div className="tab-content">
          {tabs[activeTab].content.split('\n').map((line, i) => (
            <p key={i}>{line}</p>
          ))}
        </div>
      </div>
    </section>
  )
}
