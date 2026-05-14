import './Hero.css'

export default function Hero() {
  return (
    <section id="home" className="hero">
      <div className="hero-content">
        <h1 className="hero-title">
          Learn React by <span className="highlight">Building</span>
        </h1>
        <p className="hero-subtitle">
          A hands-on demo project showcasing components, props, state, and
          modern React patterns — all in one place.
        </p>
        <div className="hero-actions">
          <a href="#features" className="btn btn-primary">Explore Features</a>
          <a href="#about" className="btn btn-outline">Learn More</a>
        </div>
      </div>
      <div className="hero-visual" aria-hidden="true">
        <div className="code-block">
          <span className="code-line"><span className="kw">import</span> React <span className="kw">from</span> <span className="str">'react'</span></span>
          <span className="code-line"></span>
          <span className="code-line"><span className="kw">function</span> <span className="fn">App</span>() {'{'}</span>
          <span className="code-line">  <span className="kw">return</span> {'('}</span>
          <span className="code-line">    <span className="tag">&lt;h1&gt;</span>Hello World<span className="tag">&lt;/h1&gt;</span></span>
          <span className="code-line">  {')'}</span>
          <span className="code-line">{'}'}</span>
        </div>
      </div>
    </section>
  )
}
