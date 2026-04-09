'use client'

import { useEffect, useRef } from 'react'
import dynamic from 'next/dynamic'
import Image from 'next/image'

const Particles = dynamic(() => import('../components/Particles'), { ssr: false })

const WA_LINK = 'https://chat.whatsapp.com/Bx4jxPw4Ik1AS0NxE34VwC?mode=gi_t'

const BASE = 'https://triadskins.com.br/wp-content/uploads/2026/02'

const testimonialImgs = [
  { src: `${BASE}/9-1024x1024.png`,   alt: 'Depoimento 9'  },
  { src: `${BASE}/10-1-1024x1024.png`, alt: 'Depoimento 10' },
  { src: `${BASE}/11-1024x1024.png`,  alt: 'Depoimento 11' },
  { src: `${BASE}/1-1-1024x1024.png`, alt: 'Depoimento 1'  },
  { src: `${BASE}/2-1-1024x1024.png`, alt: 'Depoimento 2'  },
  { src: `${BASE}/3-1-1024x1024.png`, alt: 'Depoimento 3'  },
  { src: `${BASE}/4-1-1024x1024.png`, alt: 'Depoimento 4'  },
  { src: `${BASE}/5-1-1024x1024.png`, alt: 'Depoimento 5'  },
  { src: `${BASE}/6-1-1024x1024.png`, alt: 'Depoimento 6'  },
  { src: `${BASE}/7-1-1024x1024.png`, alt: 'Depoimento 7'  },
  { src: `${BASE}/8-1024x1024.png`,   alt: 'Depoimento 8'  },
]

export default function Home() {
  const observerRef = useRef<IntersectionObserver | null>(null)

  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.12 }
    )

    document.querySelectorAll('.fade-up').forEach((el) => {
      observerRef.current?.observe(el)
    })

    return () => observerRef.current?.disconnect()
  }, [])

  return (
    <>
      <Particles />

      {/* ── HERO ─────────────────────────────────────── */}
      <section className="hero section">
        <div className="hero-inner">
          {/* Background glow layer */}
          <Image
            src={`${BASE}/2.png`}
            alt=""
            width={860}
            height={860}
            className="hero-bg-img"
            priority
          />

          {/* Character */}
          <Image
            src={`${BASE}/1.png`}
            alt="Personagem Triad Skins"
            width={860}
            height={860}
            className="hero-overlay-img"
            priority
          />

          {/* Text overlay */}
          <div className="hero-text">
            <h1 className="hero-title">O Segredo</h1>
            <p className="hero-subtitle">Pra comprar skins muito mais baratas!</p>
            <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-cta">
              DESCUBRA COMO!
            </a>
          </div>
        </div>
      </section>

      {/* ── PREFERE ──────────────────────────────────── */}
      <section className="prefere section">
        <div className="container">
          <h2 className="section-title fade-up">O Que Você Prefere?</h2>

          <div className="cards-compare">
            {/* Card 1 — mercado normal */}
            <div className="card-skin fade-up fade-up-delay-1">
              <Image
                src={`${BASE}/m9.png`}
                alt="M9 Bayonet Doppler"
                width={400}
                height={400}
                style={{ width: '100%', height: 'auto' }}
              />
              <span className="card-skin-label">M9 Bayonet | Doppler</span>
              <span className="card-skin-sub">Factory New</span>
              <span className="card-price-old">R$ 3.200,00</span>
              <span style={{ fontSize: '0.8rem', color: 'rgba(255,255,255,0.4)', marginTop: 4 }}>
                preço de plataforma
              </span>
            </div>

            {/* Card 2 — Triad Skins */}
            <div className="card-skin highlight fade-up fade-up-delay-2">
              <Image
                src={`${BASE}/m9.png`}
                alt="M9 Bayonet Doppler — Triad Skins"
                width={400}
                height={400}
                style={{ width: '100%', height: 'auto' }}
              />
              <span className="card-skin-label">M9 Bayonet | Doppler</span>
              <span className="card-skin-sub">Factory New</span>
              <span className="card-price-new">Na Triad Skins</span>
              <span style={{ fontSize: '0.85rem', color: 'rgba(255,255,255,0.55)', marginTop: 6, padding: '0 16px', textAlign: 'center' }}>
                Com preço real de mercado
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ── ABOUT ────────────────────────────────────── */}
      <section
        className="about section"
        style={{
          backgroundImage: `url(${BASE}/3.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container">
          <div className="about-inner">
            <div className="about-img fade-up">
              <Image
                src={`${BASE}/5.png`}
                alt="Triad Skins — skins baratas"
                width={500}
                height={360}
                style={{ width: '100%', height: 'auto', maxWidth: 460 }}
              />
            </div>
            <div className="about-text fade-up fade-up-delay-2">
              <Image
                src={`${BASE}/6.png`}
                alt="Logo Triad Skins"
                width={400}
                height={200}
                style={{ width: '100%', maxWidth: 380, height: 'auto', marginBottom: 24 }}
              />
              <h2>
                A Triad Skins nasceu para levar a você, player de CS, skins com o preço real
                de mercado, e nós podemos te oferecer isso!
              </h2>
              <br />
              <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-cta">
                VENHA PARTICIPAR!
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── PROMOTERS ────────────────────────────────── */}
      <section
        className="promoters section"
        style={{ minHeight: 480, paddingTop: 60 }}
      >
        <div
          className="promoters-bg"
          style={{
            backgroundImage: `url(${BASE}/LAYER-01v3.png)`,
            backgroundSize: 'cover',
            backgroundPosition: 'center top',
          }}
        />
        <div className="promoters-inner">
          <Image
            src={`${BASE}/salamito.png`}
            alt="Salamito"
            width={460}
            height={600}
            className="promoter-img fade-up"
            style={{ height: 'auto' }}
          />
          <Image
            src={`${BASE}/mario.png`}
            alt="Mario"
            width={460}
            height={580}
            className="promoter-img fade-up fade-up-delay-2"
            style={{ height: 'auto' }}
          />
        </div>
      </section>

      {/* ── TESTIMONIALS ─────────────────────────────── */}
      <section
        className="testimonials section"
        style={{
          backgroundImage: `url(${BASE}/LAYER-2v3.png)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        <div className="container">
          <div className="testimonials-header fade-up">
            <h2>Quem Compra, Aprova!</h2>
            <p>Veja o que nossos clientes estão falando sobre nossas negociações!</p>
          </div>

          <div className="testimonials-grid">
            {testimonialImgs.map((img, i) => (
              <Image
                key={img.src}
                src={img.src}
                alt={img.alt}
                width={300}
                height={300}
                className={`testimonial-img fade-up fade-up-delay-${Math.min((i % 3) + 1, 5)}`}
                style={{ width: '100%', height: 'auto' }}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ── CTA FINAL ────────────────────────────────── */}
      <section className="cta-final section">
        <div className="fade-up">
          <h2>Acesse Agora!</h2>
          <a href={WA_LINK} target="_blank" rel="noopener noreferrer" className="btn-cta">
            ACESSE AGORA!
          </a>
        </div>
      </section>

      {/* ── FOOTER ───────────────────────────────────── */}
      <footer>
        <p>2026 © – Todos os direitos reservados.</p>
      </footer>
    </>
  )
}
