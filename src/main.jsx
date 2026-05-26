import React from 'react';
import { createRoot } from 'react-dom/client';
import { Phone, Hammer, CheckCircle2, Ruler, ShieldCheck, Sparkles, Home, Layers3, Paintbrush, ArrowRight } from 'lucide-react';
import './style.css';

const phone = '+381653273227';
const phoneDisplay = '+381 65 327 3227';

function App() {
  return (
    <main className="site">
      <header className="nav">
        <a href="#top" className="brand" aria-label="FocusDS021 početna">
          <span className="brand-mark">FDS</span>
          <span className="brand-text">FocusDS021</span>
        </a>
        <nav className="nav-links">
          <a href="#usluge">Usluge</a>
          <a href="#radovi">Radovi</a>
          <a href="#kontakt">Kontakt</a>
        </nav>
        <a className="nav-call" href={`tel:${phone}`}>
          <Phone size={18} /> Pozovi
        </a>
      </header>

      <section id="top" className="hero">
        <div className="hero-bg" />
        <div className="hero-content">
          <div className="eyebrow"><Sparkles size={16}/> Gipsarski i završni enterijerski radovi</div>
          <h1>FocusDS021</h1>
          <p className="hero-lead">
            Spušteni plafoni, gipsarski radovi, pregradni zidovi i završna obrada — uredno, precizno i po dogovoru.
          </p>
          <div className="hero-actions">
            <a className="btn primary" href={`tel:${phone}`}><Phone size={20}/> Pozovi {phoneDisplay}</a>
            <a className="btn secondary" href="#usluge">Pogledaj usluge <ArrowRight size={18}/></a>
          </div>
          <div className="trust-row">
            <span><CheckCircle2 size={18}/> Precizna izrada</span>
            <span><CheckCircle2 size={18}/> Čist završetak</span>
            <span><CheckCircle2 size={18}/> Dogovor na vreme</span>
          </div>
        </div>
        <div className="hero-card">
          <div className="card-top">
            <div className="tool-icon"><Hammer size={28}/></div>
            <div>
              <strong>Radovi po meri prostora</strong>
              <p>Stanovi, kuće, lokali i poslovni prostori</p>
            </div>
          </div>
          <div className="mini-grid">
            <div><b>021</b><span>Novi Sad</span></div>
            <div><b>FDS</b><span>FocusDS</span></div>
            <div><b>100%</b><span>dogovor</span></div>
          </div>
        </div>
      </section>

      <section id="usluge" className="section">
        <div className="section-head">
          <p>Šta radimo</p>
          <h2>Usluge za čist i moderan enterijer</h2>
        </div>
        <div className="services">
          <Service icon={<Layers3/>} title="Spušteni plafoni" text="Ravni, dekorativni i funkcionalni plafoni sa rasvetom ili bez nje." />
          <Service icon={<Home/>} title="Gipsarski radovi" text="Oblaganje zidova, izrada detalja, sanacija i adaptacija prostora." />
          <Service icon={<Ruler/>} title="Pregradni zidovi" text="Praktična podela prostora uz urednu i čvrstu konstrukciju." />
          <Service icon={<Paintbrush/>} title="Završna obrada" text="Gletovanje, priprema površina i fina završnica pre krečenja." />
        </div>
      </section>

      <section id="radovi" className="split section">
        <div>
          <p className="small-title">Zašto FocusDS021?</p>
          <h2>Ozbiljan pristup, bez razvlačenja.</h2>
          <p className="muted">
            Cilj je da prostor izgleda uredno, moderno i kvalitetno, a da dogovor bude jasan od početka: šta se radi, kada se radi i kako treba da izgleda završni rezultat.
          </p>
        </div>
        <div className="check-list">
          <span><ShieldCheck/> Dolazak po dogovoru</span>
          <span><ShieldCheck/> Jasna procena radova</span>
          <span><ShieldCheck/> Uredan rad i završetak</span>
          <span><ShieldCheck/> Savet oko najboljeg rešenja</span>
        </div>
      </section>

      <section id="kontakt" className="cta">
        <div>
          <p>Treba ti majstor za gips?</p>
          <h2>Pošalji poziv i dogovaramo detalje.</h2>
        </div>
        <a className="btn primary big" href={`tel:${phone}`}><Phone size={22}/> Pozovi {phoneDisplay}</a>
      </section>

      <footer className="footer">
        <strong>FocusDS021</strong>
        <span>Gipsarski radovi • Spušteni plafoni • Novi Sad</span>
        <a href={`tel:${phone}`}>{phoneDisplay}</a>
      </footer>
    </main>
  );
}

function Service({ icon, title, text }) {
  return <article className="service-card"><div className="service-icon">{icon}</div><h3>{title}</h3><p>{text}</p></article>
}

createRoot(document.getElementById('root')).render(<App />);
