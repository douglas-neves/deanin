/* eslint-disable @next/next/no-img-element */
import { LandingInteractions } from "./landing-interactions";

export default function Home() {
  return (
    <>
      {/* ——— NAV ——— */}
      <nav className="nav" id="nav">
        <div className="container-x nav-inner">
          <a href="#" className="nav-logo" aria-label="Deanin">
            <img src="/assets/logo-light.svg" alt="Deanin" />
          </a>
          <div className="nav-links">
            <a href="#salao">Salão</a>
            <a href="#clinica">Clínica</a>
            <a href="#noiva">Noiva</a>
            <a href="#galeria">Galeria</a>
            <a href="#pacotes">Pacotes</a>
            <a href="#contato">Contato</a>
          </div>
          <a href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer" className="btn btn-primary nav-cta">
            Agendar <span className="arrow">→</span>
          </a>
          <button className="burger" aria-label="Menu">
            <span></span>
            <span></span>
            <span></span>
          </button>
        </div>
      </nav>

      {/* ——— HERO ——— */}
      <header className="hero">
        <div className="container-x hero-grid">
          <div>
            <span className="eyebrow reveal">
              <span className="dot"></span>Beleza &amp; Estética Premium
            </span>
            <h1 className="h1 reveal">
              Porque sua beleza merece <em>o melhor cuidado</em>.
            </h1>
            <p className="hero-desc reveal">
              No Deanin, unimos a expertise de um salão de beleza acolhedor com
              a precisão de uma clínica estética avançada — um só lugar para
              cuidar de você por inteiro.
            </p>
            <div className="hero-ctas reveal">
              <a href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer" className="btn btn-primary">
                Agende seu horário <span className="arrow">→</span>
              </a>
              <a href="#salao" className="btn btn-secondary">
                Conheça nossos serviços
              </a>
            </div>
            <div className="hero-stats reveal">
              <div className="hero-stat">
                <b>12+</b>
                <span>Anos de experiência</span>
              </div>
              <div className="hero-stat">
                <b>2.000+</b>
                <span>Clientes atendidas</span>
              </div>
              <div className="hero-stat">
                <b>98%</b>
                <span>Satisfação</span>
              </div>
            </div>
          </div>
          <div className="hero-visual reveal">
            <div className="hero-deco"></div>
            <div className="hero-deco2"></div>
            <div className="frame">
              <img
                src="https://images.unsplash.com/photo-1600334129128-685c5582fd35?w=900&q=80&auto=format&fit=crop"
                alt="Tratamento facial"
              />
            </div>
            <div className="hero-badge">
              <span className="stars">★★★★★</span>
              <div>
                <b>4,9</b>
                <small> · 500+ avaliações</small>
              </div>
            </div>
          </div>
        </div>
      </header>

      {/* ——— STORY ——— */}
      <section className="story">
        <div className="container-x story-grid">
          <div className="collage reveal">
            <img
              className="c1"
              src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=700&q=80&auto=format&fit=crop"
              alt=""
            />
            <img
              className="c2"
              src="https://images.unsplash.com/photo-1595476108010-b4d1f102b1b1?w=500&q=80&auto=format&fit=crop"
              alt=""
            />
            <img
              className="c3"
              src="https://images.unsplash.com/photo-1522337360788-8b13dee7a37e?w=700&q=80&auto=format&fit=crop"
              alt=""
            />
            <div className="c4">
              <div>
                <div className="serif">Onde arte encontra ciência</div>
                <small>Desde 2013</small>
              </div>
            </div>
          </div>
          <div>
            <span className="eyebrow reveal">
              <span className="dot"></span>Nossa história
            </span>
            <h2 className="h2 reveal">
              Onde <em>ciência</em> e beleza se encontram.
            </h2>
            <p className="lead reveal">
              O Deanin nasceu da união entre o cuidado artesanal do salão
              clássico e a tecnologia da estética contemporânea. Cada protocolo
              é desenhado com rigor técnico — e entregue com a calma de um
              ritual.
            </p>
            <div style={{ marginTop: 28 }} className="reveal">
              <a href="#equipe" className="btn btn-secondary">
                Conheça nossa equipe <span className="arrow">→</span>
              </a>
            </div>
            <div className="story-stats reveal">
              <div>
                <b>49+</b>
                <span>Anos de experiência</span>
              </div>
              <div>
                <b>26+</b>
                <span>Especialistas</span>
              </div>
              <div>
                <b>95,8%</b>
                <span>Clientes satisfeitas</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ——— SALON SERVICES ——— */}
      <section className="salon" id="salao">
        <div className="container-x">
          <div className="section-head reveal">
            <span className="eyebrow">
              <span className="dot"></span>Salão de Beleza
            </span>
            <h2 className="h2">
              Realce sua <em>beleza natural</em>.
            </h2>
            <p>
              Cortes, cor, maquiagem e cuidados que respeitam quem você é —
              pensados para compor sua rotina ou iluminar o dia mais importante.
            </p>
          </div>
          <div className="services-grid">
            <article className="svc-card reveal">
              <div className="svc-img">
                <img
                  src="https://images.unsplash.com/photo-1560066984-138dadb4c035?w=600&q=80&auto=format&fit=crop"
                  alt=""
                />
              </div>
              <div className="svc-body">
                <div className="svc-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M6 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm12 0a3 3 0 1 0 0 6 3 3 0 0 0 0-6ZM8 11l8-8M16 11l-8-8" />
                  </svg>
                </div>
                <h3>Cortes &amp; Escovação</h3>
                <p>
                  Cortes autorais, escova modeladora e finalização com foco em
                  movimento e saúde dos fios.
                </p>
                <a className="svc-link" href="#">
                  Saiba mais <span className="arrow">→</span>
                </a>
              </div>
            </article>
            <article className="svc-card reveal">
              <div className="svc-img">
                <img
                  src="https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80&auto=format&fit=crop"
                  alt=""
                />
              </div>
              <div className="svc-body">
                <div className="svc-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 2 14 8l6 .5-4.5 4 1.5 6-5-3-5 3 1.5-6L4 8.5 10 8Z" />
                  </svg>
                </div>
                <h3>Dia de Noiva</h3>
                <p>
                  Pacote completo de preparação — cabelo, maquiagem, skincare e
                  um ritual para você chegar inteira ao altar.
                </p>
                <a className="svc-link" href="#">
                  Saiba mais <span className="arrow">→</span>
                </a>
              </div>
            </article>
            <article className="svc-card reveal">
              <div className="svc-img">
                <img
                  src="https://images.unsplash.com/photo-1457972729786-0411a3b2b626?w=600&q=80&auto=format&fit=crop"
                  alt=""
                />
              </div>
              <div className="svc-body">
                <div className="svc-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M12 3C9 7 6 9 6 13a6 6 0 0 0 12 0c0-4-3-6-6-10Z" />
                  </svg>
                </div>
                <h3>Maquiagem Profissional</h3>
                <p>
                  Para eventos, ensaios e rotina. Técnica HD com produtos
                  veganos e acabamento fotográfico.
                </p>
                <a className="svc-link" href="#">
                  Saiba mais <span className="arrow">→</span>
                </a>
              </div>
            </article>
            <article className="svc-card reveal">
              <div className="svc-img">
                <img
                  src="https://images.unsplash.com/photo-1604654894610-df63bc536371?w=600&q=80&auto=format&fit=crop"
                  alt=""
                />
              </div>
              <div className="svc-body">
                <div className="svc-icon">
                  <svg
                    width="20"
                    height="20"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M6 14c0-3 3-5 6-5s6 2 6 5v6H6v-6Z" />
                    <circle cx="12" cy="5" r="2" />
                  </svg>
                </div>
                <h3>Manicure &amp; Pedicure</h3>
                <p>
                  Esmaltação em gel, nail art, spa de pés e mãos — com atenção
                  aos detalhes e higiene hospitalar.
                </p>
                <a className="svc-link" href="#">
                  Saiba mais <span className="arrow">→</span>
                </a>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* ——— CLINIC ——— */}
      <section className="clinic" id="clinica">
        <div className="container-x">
          <div className="section-head reveal">
            <span className="eyebrow">
              <span className="dot"></span>Clínica Estética
            </span>
            <h2 className="h2">
              Tratamentos que <em>transformam</em>.
            </h2>
            <p>
              Protocolos faciais e corporais baseados em evidências, conduzidos
              por profissionais especializados em resultados naturais.
            </p>
          </div>

          <article className="clinic-row reveal">
            <div className="clinic-media">
              <img
                src="https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=900&q=80&auto=format&fit=crop"
                alt=""
              />
            </div>
            <div className="clinic-body">
              <div className="clinic-idx">01 · Facial</div>
              <h3>Limpeza de Pele</h3>
              <p>
                Higienização profunda, extração assistida e protocolo de
                luminosidade para uma pele respirada, macia e com viço imediato.
              </p>
              <div className="clinic-tags">
                <span className="clinic-tag">Extração</span>
                <span className="clinic-tag">Hidratação</span>
                <span className="clinic-tag">Glow</span>
              </div>
              <a className="btn btn-secondary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Agendar avaliação <span className="arrow">→</span>
              </a>
            </div>
          </article>

          <article className="clinic-row warm reverse reveal">
            <div className="clinic-media">
              <img
                src="https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=900&q=80&auto=format&fit=crop"
                alt=""
              />
            </div>
            <div className="clinic-body">
              <div className="clinic-idx">02 · Corporal</div>
              <h3>Massoterapia &amp; Drenagem Linfática</h3>
              <p>
                Manobras manuais que combinam relaxamento profundo e resultado
                funcional — reduz inchaço, ativa a circulação e devolve leveza.
              </p>
              <div className="clinic-tags">
                <span className="clinic-tag">Relaxante</span>
                <span className="clinic-tag">Drenagem</span>
                <span className="clinic-tag">Pós-operatório</span>
              </div>
              <a className="btn btn-secondary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Agendar avaliação <span className="arrow">→</span>
              </a>
            </div>
          </article>

          <article className="clinic-row reveal">
            <div className="clinic-media">
              <img
                src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80&auto=format&fit=crop"
                alt=""
              />
            </div>
            <div className="clinic-body">
              <div className="clinic-idx">03 · Facial avançado</div>
              <h3>Harmonização Facial</h3>
              <p>
                Rejuvenescimento facial não cirúrgico com toxina botulínica e
                preenchedores. Foco em expressão natural — nunca artificial.
              </p>
              <div className="clinic-tags">
                <span className="clinic-tag">Toxina</span>
                <span className="clinic-tag">Preenchedores</span>
                <span className="clinic-tag">Bioestimulador</span>
              </div>
              <a className="btn btn-secondary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Agendar avaliação <span className="arrow">→</span>
              </a>
            </div>
          </article>

          <article className="clinic-row warm reverse reveal">
            <div className="clinic-media">
              <img
                src="https://images.unsplash.com/photo-1591343395082-e120087004b4?w=900&q=80&auto=format&fit=crop"
                alt=""
              />
            </div>
            <div className="clinic-body">
              <div className="clinic-idx">04 · Corporal avançado</div>
              <h3>Criolipólise</h3>
              <p>
                Redução de gordura localizada por resfriamento controlado —
                contorno corporal sem cirurgia, sem tempo de recuperação.
              </p>
              <div className="clinic-tags">
                <span className="clinic-tag">Contorno</span>
                <span className="clinic-tag">Não-invasivo</span>
                <span className="clinic-tag">Tecnologia</span>
              </div>
              <a className="btn btn-secondary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Agendar avaliação <span className="arrow">→</span>
              </a>
            </div>
          </article>
        </div>
      </section>

      {/* ——— BRIDAL SUITE ——— */}
      <section className="bridal" id="noiva">
        <div className="container-x">
          <div className="bridal-head reveal">
            <span className="bridal-script">Um dia inesquecível</span>
            <span className="eyebrow">
              <span className="dot"></span>Suíte Exclusiva da Noiva
            </span>
            <h2 className="h2">
              O <em>seu dia</em> merece um ritual inteiro.
            </h2>
            <p>
              Uma suíte privativa, reservada só para você e suas pessoas
              favoritas — pensada nos detalhes para que o caminho até o altar
              seja tão bonito quanto a cerimônia.
            </p>
            <div className="divider">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="currentColor"
              >
                <path d="M12 2l2.4 7.2L22 12l-7.6 2.8L12 22l-2.4-7.2L2 12l7.6-2.8z" />
              </svg>
            </div>
          </div>

          <div className="bridal-layout">
            <div className="bridal-feature reveal">
              <img
                src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1000&q=80&auto=format&fit=crop"
                alt="Suíte da Noiva"
              />
              <div className="bridal-feature-text">
                <span className="tag">
                  <span
                    style={{
                      width: 6,
                      height: 6,
                      borderRadius: "50%",
                      background: "var(--bg-warm)",
                      display: "inline-block",
                    }}
                  ></span>
                  Ambiente privativo
                </span>
                <h3>A suíte que só existe no seu dia mais especial.</h3>
                <p>
                  Luz natural, música ambiente, robes de seda e uma equipe
                  dedicada exclusivamente a você — do primeiro café ao último
                  retoque.
                </p>
              </div>
            </div>

            <div className="bridal-amenities">
              <div className="amenity reveal">
                <div className="amenity-icon">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M4 12c0 4.4 3.6 8 8 8s8-3.6 8-8H4z" />
                    <path d="M8 12V6a4 4 0 0 1 8 0v6" />
                    <path d="M6 20h12" />
                  </svg>
                </div>
                <h4>Banheira de Hidromassagem</h4>
                <p>
                  Sais aromáticos, pétalas e água na temperatura perfeita para
                  relaxar antes dos preparativos.
                </p>
              </div>

              <div className="amenity reveal">
                <div className="amenity-icon">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <path d="M6 8c2-3 4-4 6-4s4 1 6 4" />
                    <path d="M5 10c0 4 3 8 7 8s7-4 7-8" />
                    <path d="M9 14c0 1 1 2 3 2s3-1 3-2" />
                  </svg>
                </div>
                <h4>Massagem Relaxante</h4>
                <p>
                  Massagem corporal com aromaterapia para chegar ao altar leve,
                  tranquila e renovada.
                </p>
              </div>

              <div className="amenity reveal">
                <div className="amenity-icon">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  >
                    <circle cx="12" cy="10" r="4" />
                    <path d="M8 14c-2 1-4 3-4 6h16c0-3-2-5-4-6" />
                    <path d="M9 8l-2-3M15 8l2-3M12 6V3" />
                  </svg>
                </div>
                <h4>Penteado &amp; Maquiagem</h4>
                <p>
                  Teste prévio incluso e finalização com técnica HD — natural,
                  fotogênica e que dura o dia inteiro.
                </p>
              </div>

              <div className="amenity reveal">
                <div className="amenity-icon">
                  <svg
                    width="22"
                    height="22"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M8 3h8l-1 7a3 3 0 0 1-6 0L8 3z" />
                    <path d="M12 13v6M9 21h6" />
                    <circle cx="10.5" cy="6" r=".6" fill="currentColor" />
                    <circle cx="13" cy="7.5" r=".6" fill="currentColor" />
                  </svg>
                </div>
                <h4>Champanhe &amp; Brindes</h4>
                <p>
                  Champanhe gelado, taças de cristal e um brinde à mesa — para
                  guardar o momento na memória.
                </p>
              </div>

              <div className="amenity wide reveal">
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 20,
                    flexWrap: "wrap",
                  }}
                >
                  <div className="amenity-icon" style={{ flexShrink: 0 }}>
                    <svg
                      width="22"
                      height="22"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M4 11h14a3 3 0 0 1 0 6h-1" />
                      <path d="M4 11v6a2 2 0 0 0 2 2h9a2 2 0 0 0 2-2v-6H4z" />
                      <path d="M8 3v3M12 3v3M16 3v3" />
                    </svg>
                  </div>
                  <div style={{ flex: 1, minWidth: 200 }}>
                    <h4>Café da Manhã &amp; Petiscos Gourmet</h4>
                    <p>
                      Mesa posta com frutas frescas, viennoiseries, queijos e
                      finger foods — para você e suas convidadas aproveitarem
                      juntas o dia inteiro.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="bridal-cta reveal">
            <div className="cta-text">
              <h4>Reservas limitadas — uma noiva por dia.</h4>
              <p>
                Consultoria com a nossa equipe de casamento sem compromisso,
                para desenhar a sua experiência ponto a ponto.
              </p>
            </div>
            <a className="btn btn-white" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
              Agendar degustação <span className="arrow">→</span>
            </a>
          </div>
        </div>
      </section>

      {/* ——— GALLERY ——— */}
      <section className="gallery" id="galeria">
        <div className="container-x">
          <div className="section-head reveal">
            <span className="eyebrow">
              <span className="dot"></span>Galeria
            </span>
            <h2 className="h2">
              Nossa <em>galeria</em>.
            </h2>
            <p>
              Um recorte do nosso dia a dia — ambiente, resultados e momentos
              reais das nossas clientes.
            </p>
          </div>
          <div className="masonry">
            {[
              "photo-1522337360788-8b13dee7a37e",
              "photo-1487412947147-5cebf100ffc2",
              "photo-1560066984-138dadb4c035",
              "photo-1570172619644-dfd03ed5d881",
              "photo-1583241800698-e8ab01830a07",
              "photo-1512290923902-8a9f81dc236c",
              "photo-1519415943484-9fa1873496d4",
              "photo-1596178065887-1198b6148b2b",
              "photo-1616394584738-fc6e612e71b9",
              "photo-1544161515-4ab6ce6db874",
              "photo-1595476108010-b4d1f102b1b1",
            ].map((id) => (
              <a key={id} className="masonry-item reveal" href="#">
                <img
                  src={`https://images.unsplash.com/${id}?w=500&q=80&auto=format&fit=crop`}
                  alt=""
                />
                <span className="eye">
                  <svg
                    width="28"
                    height="28"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                  >
                    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12Z" />
                    <circle cx="12" cy="12" r="3" />
                  </svg>
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* ——— PRICING ——— */}
      <section className="pricing" id="pacotes">
        <div className="container-x">
          <div className="section-head reveal">
            <span className="eyebrow">
              <span className="dot"></span>Pacotes
            </span>
            <h2 className="h2">
              Escolha o pacote ideal <em>para você</em>.
            </h2>
            <p>
              Combinações pensadas para diferentes necessidades — do cuidado
              semanal ao ritual de transformação completa.
            </p>
          </div>
          <div className="price-grid">
            <article className="price-card reveal">
              <h3>Essencial Beleza</h3>
              <div className="tag">Para o seu ritual do salão</div>
              <div className="amount">
                <b>R$ 389</b>
                <small>/ mês</small>
              </div>
              <ul>
                {[
                  "1 corte + finalização",
                  "2 escovas modeladoras",
                  "Manicure + pedicure em gel",
                  "Hidratação capilar premium",
                ].map((t) => (
                  <li key={t}>
                    <span className="check">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <a className="btn btn-secondary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Escolher pacote <span className="arrow">→</span>
              </a>
            </article>

            <article className="price-card featured reveal">
              <span className="price-badge">Mais popular</span>
              <h3>Glow Facial</h3>
              <div className="tag">Luminosidade e pele renovada</div>
              <div className="amount">
                <b>R$ 690</b>
                <small>/ mês</small>
              </div>
              <ul>
                {[
                  "Limpeza de pele profunda",
                  "Hidratação facial intensiva",
                  "Protocolo de luminosidade",
                  "Harmonização leve (toxina)",
                  "Consultoria skincare personalizada",
                ].map((t) => (
                  <li key={t}>
                    <span className="check">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <a className="btn btn-primary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Escolher pacote <span className="arrow">→</span>
              </a>
            </article>

            <article className="price-card reveal">
              <h3>Transformação Completa</h3>
              <div className="tag">Salão + clínica no mesmo ritual</div>
              <div className="amount">
                <b>R$ 1.290</b>
                <small>/ mês</small>
              </div>
              <ul>
                {[
                  "Tudo do pacote Essencial",
                  "Tudo do pacote Glow Facial",
                  "4 sessões de drenagem linfática",
                  "1 sessão de criolipólise",
                  "Acompanhamento mensal dedicado",
                ].map((t) => (
                  <li key={t}>
                    <span className="check">
                      <svg
                        width="11"
                        height="11"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="3"
                      >
                        <path d="M5 12l5 5L20 7" />
                      </svg>
                    </span>
                    {t}
                  </li>
                ))}
              </ul>
              <a className="btn btn-secondary" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Escolher pacote <span className="arrow">→</span>
              </a>
            </article>
          </div>
        </div>
      </section>

      {/* ——— TESTIMONIALS ——— */}
      <section className="testim">
        <div className="container-x">
          <div className="section-head reveal">
            <span className="eyebrow">
              <span className="dot"></span>Depoimentos
            </span>
            <h2 className="h2">
              O que nossas <em>clientes</em> dizem.
            </h2>
          </div>
          <div className="testim-grid">
            {[
              {
                quote:
                  "Frequento o Deanin há 3 anos e nunca me senti tão cuidada. A equipe entende a minha pele melhor do que eu mesma — e os resultados falam por si.",
                name: "Mariana Castro",
                role: "Limpeza de pele + Harmonização",
                avatar: "photo-1544005313-94ddf0286df2",
              },
              {
                quote:
                  "Me preparei com elas para o meu casamento. Foi muito mais do que um dia de noiva — foi um ritual inteiro, com calma e carinho.",
                name: "Beatriz Almeida",
                role: "Pacote Dia de Noiva",
                avatar: "photo-1438761681033-6461ffad8d80",
              },
              {
                quote:
                  "Resultado natural, explicação clara sobre o procedimento e zero pressão comercial. Saí com a sensação de ter sido ouvida.",
                name: "Patrícia Vieira",
                role: "Harmonização facial",
                avatar: "photo-1573496359142-b8d87734a5a2",
              },
              {
                quote:
                  "Depois de 6 sessões de drenagem estou literalmente outra pessoa. Voltei a me sentir bem no meu próprio corpo.",
                name: "Juliana Reis",
                role: "Drenagem linfática",
                avatar: "photo-1531123897727-8f129e1688ce",
              },
            ].map((t) => (
              <article key={t.name} className="quote-card reveal">
                <span className="quote-mark">“</span>
                <div className="stars">★★★★★</div>
                <p className="quote-text">{t.quote}</p>
                <div className="quote-author">
                  <div className="avatar">
                    <img
                      src={`https://images.unsplash.com/${t.avatar}?w=120&q=80&auto=format&fit=crop`}
                      alt=""
                    />
                  </div>
                  <div>
                    <b>{t.name}</b>
                    <span>{t.role}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <div className="testim-nav">
            <span className="testim-dot active"></span>
            <span className="testim-dot"></span>
            <span className="testim-dot"></span>
          </div>
        </div>
      </section>

      {/* ——— CTA ——— */}
      <section className="cta" id="agendar">
        <div className="container-x cta-grid">
          <div>
            <span
              className="eyebrow reveal"
              style={{
                background: "rgba(240,211,177,.12)",
                borderColor: "rgba(240,211,177,.2)",
                color: "var(--bg-warm)",
              }}
            >
              <span className="dot"></span>Agende sua consulta
            </span>
            <h2 className="h2 reveal" style={{ marginTop: 22 }}>
              Agende sua <em>transformação</em> hoje.
            </h2>
            <p className="reveal">
              Primeira consulta com análise facial e corporal personalizada —
              gratuita e sem compromisso. Você sai com um plano claro, não com
              uma venda.
            </p>
            <div className="reveal">
              <a className="btn btn-white" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer">
                Agendar agora <span className="arrow">→</span>
              </a>
            </div>
            <div className="cta-meta reveal">
              <div className="cta-meta-item">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <rect x="3" y="5" width="18" height="16" rx="2" />
                  <path d="M3 9h18M8 3v4M16 3v4" />
                </svg>
                Seg-Sex 9h–20h · Sáb 9h–17h
              </div>
              <div className="cta-meta-item">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M12 2C8 2 5 5 5 9c0 5 7 13 7 13s7-8 7-13c0-4-3-7-7-7Z" />
                  <circle cx="12" cy="9" r="2.5" />
                </svg>
                Av. Santo Antônio, 3870
              </div>
              <div className="cta-meta-item">
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                >
                  <path d="M22 16.92V21a1 1 0 0 1-1.1 1A19 19 0 0 1 2 3.1 1 1 0 0 1 3 2h4.09a1 1 0 0 1 1 .75l1 4a1 1 0 0 1-.3 1L7 9.5a16 16 0 0 0 7.5 7.5l1.75-1.75a1 1 0 0 1 1-.3l4 1a1 1 0 0 1 .75 1Z" />
                </svg>
                (14) 99672-0167
              </div>
            </div>
          </div>
          <div className="cta-media reveal">
            <img
              src="https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?w=900&q=80&auto=format&fit=crop"
              alt=""
            />
          </div>
        </div>
      </section>

      {/* ——— FOOTER ——— */}
      <footer id="contato">
        <div className="container-x">
          <div className="foot-grid">
            <div className="foot-brand">
              <img src="/assets/logo-dark.svg" alt="Deanin" />
              <p>
                Beleza, cuidado e estética avançada num só lugar — desde 2013.
              </p>
              <div className="socials">
                <a href="https://www.instagram.com/deaninbelezaestetica/" className="social" aria-label="Instagram">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <rect x="3" y="3" width="18" height="18" rx="5" />
                    <circle cx="12" cy="12" r="4" />
                    <circle cx="17.5" cy="6.5" r="1" fill="currentColor" />
                  </svg>
                </a>
                <a href="https://wa.me/5514996720167" target="_blank" rel="noopener noreferrer" className="social" aria-label="WhatsApp">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M21 12a9 9 0 1 1-4.5-7.8L21 3l-1.2 4.5A9 9 0 0 1 21 12Z" />
                    <path d="M8 10c.5 3 2.5 5 5.5 6l1.5-1.5 2 1-.5 2c-4 0-9-5-9-9l2-.5 1 2L8 10Z" />
                  </svg>
                </a>
                <a href="https://www.facebook.com/bydeanin" className="social" aria-label="Facebook">
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                  >
                    <path d="M15 3h-2a4 4 0 0 0-4 4v3H6v4h3v7h4v-7h3l1-4h-4V7a1 1 0 0 1 1-1h2V3Z" />
                  </svg>
                </a>
              </div>
            </div>
            <div className="foot-col">
              <h4>Salão</h4>
              <ul>
                <li>
                  <a href="#">Cortes &amp; Escovação</a>
                </li>
                <li>
                  <a href="#noiva">Dia de Noiva</a>
                </li>
                <li>
                  <a href="#">Maquiagem</a>
                </li>
                <li>
                  <a href="#">Manicure &amp; Pedicure</a>
                </li>
              </ul>
            </div>
            <div className="foot-col">
              <h4>Clínica</h4>
              <ul>
                <li>
                  <a href="#">Limpeza de Pele</a>
                </li>
                <li>
                  <a href="#">Harmonização Facial</a>
                </li>
                <li>
                  <a href="#">Drenagem Linfática</a>
                </li>
                <li>
                  <a href="#">Criolipólise</a>
                </li>
              </ul>
            </div>
            <div className="foot-col">
              <h4>Institucional</h4>
              <ul>
                <li>
                  <a href="#">Nossa história</a>
                </li>
                <li>
                  <a href="#">Equipe</a>
                </li>
                <li>
                  <a href="#">Blog</a>
                </li>
                <li>
                  <a href="#">Trabalhe conosco</a>
                </li>
              </ul>
              <p className="info" style={{ marginTop: 20 }}>
                Av. Santo Antônio, 3870
                <br />
                (14) 99672-0167
              </p>
            </div>
          </div>
          <div className="foot-bottom">
            <span>© 2026 Deanin · Todos os direitos reservados</span>
            <div>
              <a href="#">Política de privacidade</a>
              <a href="#">Termos de uso</a>
            </div>
          </div>
        </div>
      </footer>

      <a className="whats" href="https://wa.me/5514996720167?text=Olá!%20Gostaria%20de%20agendar%20um%20horário." target="_blank" rel="noopener noreferrer" aria-label="WhatsApp">
        <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor">
          <path d="M20.52 3.48A11.9 11.9 0 0 0 12.05 0C5.46 0 .1 5.36.1 11.95c0 2.1.55 4.16 1.6 5.97L0 24l6.24-1.64a11.9 11.9 0 0 0 5.81 1.48h.01c6.58 0 11.94-5.36 11.94-11.95 0-3.19-1.24-6.19-3.48-8.4ZM12.05 21.8a9.85 9.85 0 0 1-5.02-1.38l-.36-.21-3.7.97.99-3.61-.23-.37a9.87 9.87 0 0 1-1.51-5.25c0-5.46 4.45-9.91 9.92-9.91 2.65 0 5.14 1.03 7.01 2.9a9.85 9.85 0 0 1 2.9 7.02c0 5.46-4.45 9.83-9.99 9.83Zm5.44-7.38c-.3-.15-1.77-.87-2.04-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.95 1.17-.17.2-.35.22-.65.08-.3-.15-1.26-.46-2.4-1.48a9.05 9.05 0 0 1-1.67-2.07c-.17-.3-.02-.46.13-.6.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51l-.57-.01c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.88 1.22 3.08c.15.2 2.11 3.22 5.11 4.52.71.31 1.27.49 1.7.63.71.22 1.36.19 1.88.12.57-.08 1.77-.72 2.02-1.42.25-.7.25-1.3.17-1.42-.07-.12-.27-.2-.57-.35Z" />
        </svg>
      </a>

      <LandingInteractions />
    </>
  );
}
