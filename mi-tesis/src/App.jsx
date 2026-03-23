import { useState, useEffect } from "react"
import "./App.css"

const cards = [
  { icon: "📚", title: "Investigación Rigurosa", desc: "Basada en fuentes confiables y metodología científica" },
  { icon: "💡", title: "Innovación", desc: "Aportes originales al campo de estudio" },
  { icon: "🎯", title: "Claridad", desc: "Presentación clara y accesible de conceptos complejos" },
]

const capitulos = [
  { title: "Capítulo 1: Introducción", desc: "Presentación del problema de investigación y sus antecedentes." },
  { title: "Capítulo 2: Marco Teórico", desc: "Revisión exhaustiva de literatura y marcos conceptuales." },
  { title: "Capítulo 3: Metodología", desc: "Descripción del diseño de investigación y técnicas empleadas." },
  { title: "Capítulo 4: Resultados", desc: "Análisis de datos y presentación de hallazgos principales." },
  { title: "Capítulo 5: Discusión", desc: "Interpretación de resultados y su implicancia en el campo." },
  { title: "Capítulo 6: Conclusiones", desc: "Síntesis de hallazgos y recomendaciones futuras." },
]

const contactos = [
  { icon: "📧", text: "correo@ejemplo.com" },
  { icon: "📱", text: "+34 XXX XXX XXX" },
  { icon: "🔗", text: "LinkedIn / Perfil Académico", link: "#" },
]

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest(".nav-container")) setMenuOpen(false)
    }
    document.addEventListener("click", handler)
    return () => document.removeEventListener("click", handler)
  }, [])

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" })
    setMenuOpen(false)
  }

  return (
    <>
      {/* Navbar */}
      <nav className="navbar">
        <div className="nav-container">
          <div className="logo"><h1>Mi Tesis</h1></div>
          <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
            {["#inicio", "#acerca", "#contenido", "#contacto"].map((href) => (
              <li key={href}>
                <a href={href} className="nav-link"
                  onClick={(e) => { e.preventDefault(); scrollTo(href) }}>
                  {href.replace("#", "").charAt(0).toUpperCase() + href.slice(2)}
                </a>
              </li>
            ))}
          </ul>
          <button className={`hamburger ${menuOpen ? "active" : ""}`}
            onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      {/* Hero */}
      <section id="inicio" className="hero">
        <div className="hero-content">
          <h1 className="hero-title">Bienvenido a Mi Proyecto de Tesis</h1>
          <p className="hero-subtitle">Una plataforma informativa dedicada a presentar investigación de calidad</p>
          <button className="btn btn-primary" onClick={() => scrollTo("#acerca")}>
            Conocer más
          </button>
        </div>
      </section>

      {/* Acerca */}
      <section id="acerca" className="acerca">
        <div className="container">
          <h2>Acerca de este Proyecto</h2>
          <p>Este proyecto representa mi investigación dedicada a explorar y presentar información relevante sobre el tema central de mi tesis.</p>
          <div className="cards">
            {cards.map((c) => (
              <div className="card" key={c.title}>
                <div className="card-icon">{c.icon}</div>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contenido */}
      <section id="contenido" className="contenido">
        <div className="container">
          <h2>Contenido Principal</h2>
          <div className="content-grid">
            {capitulos.map((c) => (
              <div className="content-item" key={c.title}>
                <h3>{c.title}</h3>
                <p>{c.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contacto */}
      <section id="contacto" className="contacto">
        <div className="container">
          <h2>Contacto</h2>
          <p>¿Tienes preguntas o comentarios sobre mi investigación?</p>
          <div className="contact-info">
            {contactos.map((c) => (
              <div className="contact-item" key={c.text}>
                <span className="icon">{c.icon}</span>
                <p>{c.link ? <a href={c.link}>{c.text}</a> : c.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <div className="container">
          <p>© 2024 Mi Proyecto de Tesis. Todos los derechos reservados.</p>
          <p>Realizado con ❤️ para la investigación académica</p>
        </div>
      </footer>
    </>
  )
}