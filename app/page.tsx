'use client';
import { site } from './config';
import { useEffect, useRef, useState } from 'react';

const Arrow = () => <span aria-hidden>↗</span>;

function Counter({ value, suffix, label }: { value: number; suffix: string; label: string }) {
  const ref = useRef<HTMLDivElement>(null);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) {
      setDisplay(value);
      return;
    }
    let done = false;
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting || done) return;
          done = true;
          const duration = 1500;
          const start = performance.now();
          const tick = (now: number) => {
            const progress = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setDisplay(Math.round(value * eased));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
          observer.disconnect();
        });
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div className="stat reveal" ref={ref}>
      <b>{display.toLocaleString('pt-BR')}{suffix}</b>
      <p>{label}</p>
    </div>
  );
}

export default function Page() {
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.classList.add('js');
    const items = document.querySelectorAll<HTMLElement>('.reveal');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('inview');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const wa = site.whatsapp
    ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent('Olá! Gostaria de falar com ' + site.name + '.')}`
    : site.instagram;
  const cta = site.whatsapp ? 'Fale com o escritório' : 'Ver perfil no Instagram';

  return (
    <main className={`theme-${site.theme}`}>
      <header>
        <a className="brand" href="#inicio">
          <b>{site.monogram}</b>
          <span>{site.short}</span>
        </a>
        <button
          className="menu"
          onClick={() => setMenu(!menu)}
          aria-expanded={menu}
          aria-controls="nav"
          aria-label={menu ? 'Fechar menu' : 'Abrir menu'}
        >
          {menu ? 'Fechar' : 'Menu'}
        </button>
        <nav id="nav" className={menu ? 'open' : ''} aria-label="Navegação principal">
          <a href="#diferenciais" onClick={() => setMenu(false)}>Diferenciais</a>
          <a href="#atuacao" onClick={() => setMenu(false)}>Atuação</a>
          <a href="#escritorio" onClick={() => setMenu(false)}>Escritório</a>
          <a href="#contato" onClick={() => setMenu(false)}>Contato</a>
          <a className="navCta" href={wa}>Agendar <Arrow /></a>
        </nav>
      </header>

      <section className="hero" id="inicio">
        <img src={site.image} alt="Fachada do escritório William Gorino Advogados" fetchPriority="high" />
        <div className="veil" />
        <div className="heroCopy reveal">
          <small>{site.kicker}</small>
          <h1>
            {site.titleLines.map((line) => (
              <span key={line}>{line}</span>
            ))}
          </h1>
          <p>{site.intro}</p>
          <div className="actions">
            <a className="primary" href={wa}>{cta} <Arrow /></a>
            <a className="textLink" href="#diferenciais">Por que nos escolher ↓</a>
          </div>
        </div>
        <div className="sideNote">ATENDIMENTO 100% BRASIL</div>
        <div className="scroll">Role para descobrir</div>
      </section>

      <div className="ticker" aria-hidden="true">
        <div className="tickerTrack">
          <span>{site.ticker}</span>
          <span>{site.ticker}</span>
        </div>
      </div>

      <section className="manifest reveal">
        <span>01 · O QUE PENSAMOS</span>
        <blockquote>“{site.quote}”</blockquote>
      </section>

      <section className="diffs" id="diferenciais">
        <div className="sectionHead reveal">
          <span>02 · POR QUE ESCOLHER O GORINO</span>
          <h2>Sete motivos para<br />não aceitar um &quot;não&quot;.</h2>
          <p>Cada detalhe do nosso trabalho existe por um motivo: fazer valer o seu direito, sem letra miúda.</p>
        </div>
        <div className="diffList">
          {site.differentiators.map((d, i) => (
            <article className="reveal" key={d[0]}>
              <i>0{i + 1}</i>
              <h3>{d[0]}</h3>
              <p>{d[1]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="areas" id="atuacao">
        <div className="sectionHead reveal">
          <span>03 · ÁREAS DE ATUAÇÃO</span>
          <h2>Duas frentes.<br />Uma só missão.</h2>
          <p>Defender quem o sistema tenta ignorar — seja o INSS, seja o empregador.</p>
        </div>
        <div className="areaGrid">
          {site.areas.map((a, i) => (
            <article className="reveal" key={a[0]}>
              <i>0{i + 1}</i>
              <h3>{a[0]}</h3>
              <p>{a[1]}</p>
              <Arrow />
            </article>
          ))}
        </div>
      </section>

      <section className="stats" id="numeros">
        <div className="sectionHead reveal">
          <span>04 · NÚMEROS</span>
          <h2>Alcance real,<br />resultado nacional.</h2>
        </div>
        <div className="statGrid">
          {site.stats.map((s) => (
            <Counter key={s.label} value={s.value} suffix={s.suffix} label={s.label} />
          ))}
        </div>
      </section>

      <section className="about" id="escritorio">
        <div className="aboutVisual reveal">
          <img src="/detail.jpg" alt="Dr. William Gorino, advogado" loading="lazy" decoding="async" />
          <div className="stamp">{site.monogram}<small>BRASIL</small></div>
        </div>
        <div className="aboutCopy reveal">
          <span>05 · O ESCRITÓRIO</span>
          <h2>Quem enfrenta o<br />INSS por você.</h2>
          <p>{site.about}</p>
          <ul>
            {site.values.map((v) => (
              <li key={v}><b>✓</b>{v}</li>
            ))}
          </ul>
          <a className="textLink" href={wa}>Converse sobre seu caso <Arrow /></a>
        </div>
      </section>

      <section className="process">
        <div className="sectionHead reveal">
          <span>06 · COMO TRABALHAMOS</span>
          <h2>Do primeiro contato<br />à última palavra.</h2>
        </div>
        <div className="steps">
          {site.process.map((p, i) => (
            <article className="reveal" key={p[0]}>
              <b>0{i + 1}</b>
              <h3>{p[0]}</h3>
              <p>{p[1]}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="contact" id="contato">
        <div className="contactTitle reveal">
          <small>07 · CONTATO</small>
          <h2>Vamos lutar<br />pelo seu direito?</h2>
          <p>Fale agora e leve seu caso para quem não tem medo de ir até o fim.</p>
          <a className="primary light" href={wa}>{cta} <Arrow /></a>
        </div>
        <div className="contactInfo reveal">
          <div><small>ENDEREÇO</small><p>{site.address}</p></div>
          <div><small>TELEFONE</small><p>{site.phone}</p></div>
          {site.instagram && (
            <div><small>INSTAGRAM</small><a href={site.instagram}>Acessar perfil <Arrow /></a></div>
          )}
        </div>
      </section>

      <footer>
        <div className="brand"><b>{site.monogram}</b><span>{site.short}</span></div>
        <p>Conteúdo informativo. Cada situação jurídica exige análise individual.</p>
        <span>© 2026 {site.short}</span>
      </footer>
      {site.whatsapp && (
        <a className="whatsapp" href={wa} aria-label="Falar pelo WhatsApp">WhatsApp</a>
      )}
    </main>
  );
}
