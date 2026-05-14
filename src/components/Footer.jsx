import './Footer.css'

export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <p className="footer-brand">ReactDemo</p>
        <p className="footer-text">
          Built with React + Vite — for learning purposes.
        </p>
        <p className="footer-copy">&copy; {new Date().getFullYear()} — MIT License</p>
      </div>
    </footer>
  )
}
