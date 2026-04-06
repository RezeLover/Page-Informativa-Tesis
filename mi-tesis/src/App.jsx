import { useState, useEffect } from "react";
import "./App.css";

import {
  Flame, Waypoints, Server, Smartphone,
  Activity, QrCode, Cpu, ArrowRight, AlertTriangle, CheckCircle, Database
} from "./Icons";

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handler = (e) => {
      if (!e.target.closest(".nav-container")) setMenuOpen(false);
    };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const scrollTo = (id) => {
    document.querySelector(id)?.scrollIntoView({ behavior: "smooth" });
    setMenuOpen(false);
  };

  return (
    <div className="app-container">
      <nav className="navbar glassmorphism">
        <div className="nav-container container">
          <div className="logo cursor-pointer" onClick={() => scrollTo('#hero')}>
            <Flame className="logo-icon" />
            <h1>Piloto CIMUBB</h1>
          </div>
          <ul className={`nav-menu ${menuOpen ? "active" : ""}`}>
            {[
              { id: "#problema", label: "El Problema" },
              { id: "#arquitectura", label: "Cómo Funciona" },
              { id: "#caracteristicas", label: "Características" },
              { id: "#impacto", label: "Valor del Proyecto" }
            ].map((link) => (
              <li key={link.id}>
                <a
                  href={link.id}
                  className="nav-link"
                  onClick={(e) => { e.preventDefault(); scrollTo(link.id); }}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <button className={`hamburger ${menuOpen ? "active" : ""}`} onClick={() => setMenuOpen(!menuOpen)}>
            <span /><span /><span />
          </button>
        </div>
      </nav>

      <section id="hero" className="hero">
        <div className="hero-glow"></div>
        <div className="container hero-content">
          <div className="badge">Proyecto de Tesis Ingeniería en Computación</div>
          <h1 className="hero-title">
            Monitoreo Inteligente de Redes contra Incendios en <span className="text-red">Tiempo Real</span>
          </h1>
          <p className="hero-subtitle">
            Sistema IoT que detecta fallas antes de que ocurran, asegurando la operatividad continua de los equipos de emergencia.
          </p>
          <button className="btn btn-primary" onClick={() => scrollTo("#problema")}>
            Conocer el Proyecto
          </button>
        </div>
      </section>

      <section id="problema" className="section bg-dark">
        <div className="container">
          <h2 className="section-title">El Paradigma Actual vs La Nueva Propuesta</h2>
          <div className="vs-grid">
            <div className="vs-card problem-card">
              <div className="vs-header">
                <AlertTriangle className="icon-alert" />
                <h3>El Problema</h3>
              </div>
              <p>Las redes contra incendios se inspeccionan de forma manual y periódica. Esto genera puntos ciegos, donde fallas críticas pueden pasar desapercibidas hasta que ocurra una emergencia real.</p>
            </div>

            <div className="vs-card solution-card">
              <div className="vs-header">
                <CheckCircle className="icon-success" />
                <h3>La Solución</h3>
              </div>
              <p>Un sistema basado en sensores que vigila continuamente la red. Envía información a una plataforma web que te permite visualizar el estado de todos los equipos al instante.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="arquitectura" className="section bg-darker">
        <div className="container">
          <div>
            <h2 className="section-title">¿Cómo funciona?</h2>
            <p className="section-subtitle">El proceso desde la captura de datos hasta su visualización</p>
          </div>

          <div className="architecture-flow">
            <div className="arch-step">
              <div className="arch-icon-wrapper"><Cpu /></div>
              <h4>1. Captura</h4>
              <p>Sensores en la infraestructura recogen información del entorno constantemente.</p>
            </div>

            <div className="arch-arrow"><ArrowRight /></div>

            <div className="arch-step">
              <div className="arch-icon-wrapper"><Waypoints /></div>
              <h4>2. Transmisión</h4>
              <p>Los datos viajan de manera inmediata a una plataforma centralizada y segura.</p>
            </div>

            <div className="arch-arrow"><ArrowRight /></div>

            <div className="arch-step">
              <div className="arch-icon-wrapper"><Server /></div>
              <h4>3. Análisis</h4>
              <p>Un servidor procesa y almacena la información buscando cualquier tipo de fallas.</p>
            </div>

            <div className="arch-arrow"><ArrowRight /></div>

            <div className="arch-step">
              <div className="arch-icon-wrapper"><Smartphone /></div>
              <h4>4. Visualización</h4>
              <p>El panel web muestra el estado en tiempo real y alerta ante cualquier anomalía.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="caracteristicas" className="section bg-dark">
        <div className="container">
          <h2 className="section-title">Características Principales</h2>

          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon"><Activity /></div>
              <h3>Monitoreo Continuo</h3>
              <p>Supervisión 24/7 de tus equipos, asegurando que estén disponibles siempre sin depender de rondas de inspecciones manuales.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Database /></div>
              <h3>Detección Anticipada</h3>
              <p>Identificación de variaciones clave de presión u otros parámetros para corregir problemas antes de que la falla sea grave.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><Server /></div>
              <h3>Gestión Centralizada</h3>
              <p>Visualización del sistema desde un solo lugar. Recibe alertas en tiempo real y revisa todo el historial de eventos fácilmente.</p>
            </div>

            <div className="feature-card">
              <div className="feature-icon"><QrCode /></div>
              <h3>Inspección Validada</h3>
              <p>Uso de tecnología de escaneo de códigos QR para asegurar y registrar digitalmente que las revisiones en terreno se realizaron.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="impacto" className="section impact bg-darker">
        <div className="container">
          <h2 className="section-title">Valor del Proyecto</h2>
          <div className="impact-content">
            <p>
              Proyecto piloto desarrollado en el <strong>laboratorio CIMUBB</strong> de la Universidad del Bío-Bío, con un gran potencial de escalamiento para mejorar la seguridad en cualquier tipo de instalaciones.
            </p>
            <p className="mt-4">
              El sistema reduce los riesgos operativos, disminuye la carga de procesos manuales constantes
              y facilita una toma de decisiones informada, logrando una mejor capacidad de respuesta ante incidentes.
            </p>
          </div>
        </div>
      </section>

      <footer className="footer bg-black">
        <div className="container footer-content">
          <div className="footer-thesis-info">
            <h3>Proyecto de Tesis</h3>
            <p>Ingeniería en Ejecución en Computación e Informática</p>
            <p className="text-unab">Universidad del Bío-Bío</p>
          </div>
          <div className="footer-author">
            <p className="author-name">Desarrollado para fines académicos</p>
            <p className="copyright">© {new Date().getFullYear()} - Todos los derechos reservados.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}