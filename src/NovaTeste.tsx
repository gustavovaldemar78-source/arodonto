import { useEffect, useMemo, useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  Clock3,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  Sun,
  X,
} from 'lucide-react';
import { CLINIC, DENTISTS, INSURANCES, SERVICES } from './data/clinic';
import { BrandLogo } from './components/BrandLogo';
import './nova-teste.css';

type PlanGroup = 'todos' | 'odontoprev' | 'nacionais';

const planGroups: { id: PlanGroup; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'odontoprev', label: 'Grupo OdontoPrev' },
  { id: 'nacionais', label: 'Outros convênios' },
];

const serviceImageAlt: Record<string, string> = {
  'clinico-geral': 'Dentista conversa com paciente durante uma consulta',
  endodontia: 'Imagem digital de um dente em uma tela de planejamento',
  'cirurgia-oral': 'Instrumentos odontológicos organizados em uma bandeja clínica',
  'proteses-odontologicas': 'Prótese dentária examinada durante o tratamento',
  emergencia: 'Dentista conversa com paciente durante uma consulta',
  'estetica-odontologica': 'Sorriso examinado durante uma consulta odontológica',
};

const navigation = [
  { id: 'a-clinica', label: 'A clínica' },
  { id: 'cuidados', label: 'Cuidados' },
  { id: 'equipe', label: 'Equipe' },
  { id: 'convenios', label: 'Convênios' },
  { id: 'contato', label: 'Contato' },
];

const whatsappLink = (message: string) =>
  `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(message)}`;

function getServiceMessage(serviceName?: string) {
  const service = serviceName ? ` sobre ${serviceName}` : '';
  return `Olá, AR Odontologia! Gostaria de conversar${service} e agendar uma avaliação.`;
}

export default function NovaTeste() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('inicio');
  const [planGroup, setPlanGroup] = useState<PlanGroup>('todos');
  const [activeServiceId, setActiveServiceId] = useState(SERVICES[0].id);
  const [theme, setTheme] = useState<'light' | 'dark'>('light');

  const visiblePlans = useMemo(
    () =>
      INSURANCES.filter((plan) => planGroup === 'todos' || plan.category === planGroup),
    [planGroup]
  );
  const activeService = SERVICES.find((service) => service.id === activeServiceId) ?? SERVICES[0];
  const activeServiceImage = activeService.image ?? '/images/servico-clinico-geral.webp';

  useEffect(() => {
    const previousTitle = document.title;
    const previousLang = document.documentElement.lang;
    document.title = 'AR Odontologia — cuidado próximo em Curitiba';
    document.documentElement.lang = 'pt-BR';

    return () => {
      document.title = previousTitle;
      document.documentElement.lang = previousLang;
    };
  }, []);

  useEffect(() => {
    if (menuOpen) {
      const onKeyDown = (event: KeyboardEvent) => {
        if (event.key === 'Escape') setMenuOpen(false);
      };
      window.addEventListener('keydown', onKeyDown);
      return () => window.removeEventListener('keydown', onKeyDown);
    }
  }, [menuOpen]);

  useEffect(() => {
    const site = document.querySelector<HTMLElement>('.nova-site');
    if (!site) return;

    let frame = 0;
    let startedAt = 0;
    let startY = 0;
    let targetY = 0;

    const stopScroll = () => {
      if (frame) window.cancelAnimationFrame(frame);
      frame = 0;
      startedAt = 0;
    };

    const animateScroll = (time: number) => {
      if (!startedAt) startedAt = time;
      const progress = Math.min((time - startedAt) / duration, 1);
      const eased = 1 - (1 - progress) ** 3;
      window.scrollTo(0, startY + (targetY - startY) * eased);

      if (progress < 1) {
        frame = window.requestAnimationFrame(animateScroll);
      } else {
        frame = 0;
      }
    };

    let duration = 1000;
    const onClick = (event: MouseEvent) => {
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey ||
        !(event.target instanceof Element)
      ) {
        return;
      }

      const anchor = event.target.closest<HTMLAnchorElement>('a[href^="#"]');
      const section = anchor && document.getElementById(anchor.hash.slice(1));
      if (!anchor || !section) return;

      event.preventDefault();
      stopScroll();

      const scrollPadding = Number.parseFloat(
        getComputedStyle(document.documentElement).scrollPaddingTop
      );
      startY = window.scrollY;
      targetY = Math.max(
        0,
        section.getBoundingClientRect().top + startY - (Number.isFinite(scrollPadding) ? scrollPadding : 0)
      );
      duration = Math.min(1400, Math.max(800, Math.abs(targetY - startY) * 0.45));

      if (window.location.hash !== anchor.hash) {
        window.history.pushState(null, '', anchor.hash);
      }

      if (
        window.matchMedia('(prefers-reduced-motion: reduce)').matches ||
        Math.abs(targetY - startY) < 2
      ) {
        window.scrollTo(0, targetY);
        return;
      }

      frame = window.requestAnimationFrame(animateScroll);
    };

    const onUserScroll = () => stopScroll();
    const onKeyDown = (event: KeyboardEvent) => {
      if (['ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', ' '].includes(event.key)) {
        stopScroll();
      }
    };

    site.addEventListener('click', onClick);
    window.addEventListener('wheel', onUserScroll, { passive: true });
    window.addEventListener('touchstart', onUserScroll, { passive: true });
    window.addEventListener('keydown', onKeyDown);

    return () => {
      stopScroll();
      site.removeEventListener('click', onClick);
      window.removeEventListener('wheel', onUserScroll);
      window.removeEventListener('touchstart', onUserScroll);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  useEffect(() => {
    const sections = ['inicio', ...navigation.map((item) => item.id)]
      .map((id) => document.getElementById(id))
      .filter((section): section is HTMLElement => section !== null);
    const revealItems = document.querySelectorAll<HTMLElement>('[data-nova-reveal]');
    let revealObserver: IntersectionObserver | null = null;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      revealItems.forEach((element) => element.classList.add('is-visible'));
    } else {
      const observer = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -36px 0px' }
      );
      revealObserver = observer;
      revealItems.forEach((element) => observer.observe(element));
    }

    const sectionObserver = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) setActiveSection(visible[0].target.id);
      },
      { rootMargin: '-25% 0px -60% 0px', threshold: [0.05, 0.25, 0.5] }
    );
    sections.forEach((section) => sectionObserver.observe(section));

    return () => {
      revealObserver?.disconnect();
      sectionObserver.disconnect();
    };
  }, []);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="nova-site" data-theme={theme}>
      <header className="nova-header">
        <div className="nova-header-inner">
          <a
            href="#inicio"
            className="nova-brand"
            aria-label="AR Odontologia — início"
            onClick={closeMenu}
          >
            <BrandLogo subtitle="Odontologia • Curitiba" />
          </a>

          <button
            type="button"
            className="nova-menu-toggle"
            aria-label={menuOpen ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuOpen}
            aria-controls="nova-navigation"
            onClick={() => setMenuOpen((open) => !open)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>

          <nav
            id="nova-navigation"
            className={`nova-navigation${menuOpen ? ' is-open' : ''}`}
            aria-label="Navegação principal"
          >
            {navigation.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={activeSection === item.id ? 'is-active' : undefined}
                aria-current={activeSection === item.id ? 'location' : undefined}
                onClick={closeMenu}
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              className="nova-theme-toggle"
              aria-label={theme === 'light' ? 'Ativar tema grafite' : 'Ativar tema claro'}
              aria-pressed={theme === 'dark'}
              onClick={() => setTheme((current) => (current === 'light' ? 'dark' : 'light'))}
            >
              {theme === 'light' ? (
                <Moon size={15} aria-hidden="true" />
              ) : (
                <Sun size={15} aria-hidden="true" />
              )}
              <span>{theme === 'light' ? 'Tema escuro' : 'Tema claro'}</span>
            </button>
            <a
              className="nova-nav-cta"
              href={whatsappLink(getServiceMessage())}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
            >
              Agendar avaliação <ArrowRight size={15} aria-hidden="true" />
            </a>
          </nav>
        </div>
      </header>

      <main>
        <section className="nova-hero" id="inicio">
          <div className="nova-hero-copy">
            <p className="nova-kicker">
              <span className="nova-kicker-line" aria-hidden="true" />
              AR Odontologia <span>·</span> Parolin, Curitiba
            </p>
            <h1>
              Cada sorriso pede
              <span> um cuidado diferente.</span>
            </h1>
            <p className="nova-hero-description">
              No Parolin, uma equipe com seis frentes de atendimento e 18 convênios para cuidar da
              prevenção à urgência.
            </p>
            <div className="nova-hero-actions">
              <a
                className="nova-button nova-button-primary"
                href={whatsappLink(getServiceMessage())}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={17} aria-hidden="true" />
                Agendar pelo WhatsApp
              </a>
              <a className="nova-text-link" href="#cuidados">
                Conheça os cuidados <ArrowDown size={15} aria-hidden="true" />
              </a>
            </div>
            <div className="nova-hero-facts" aria-label="Informações da clínica">
              <span>7 anos de experiência</span>
              <span>18 convênios</span>
              <span>Segunda a sábado</span>
            </div>
          </div>

          <figure className="nova-hero-visual">
            <img
              src="/images/banner-sorriso-macro.webp"
              alt="Sorriso saudável examinado com cuidado odontológico"
              width={1344}
              height={756}
              fetchPriority="high"
            />
            <figcaption>
              <span>AR Odontologia</span>
              <span className="nova-visual-index">Parolin · Curitiba</span>
            </figcaption>
          </figure>

          <a className="nova-scroll-cue" href="#a-clinica" aria-label="Conheça a clínica">
            <span>Desça para conhecer</span>
            <ArrowDown size={15} aria-hidden="true" />
          </a>
        </section>

        <section className="nova-intro nova-section" id="a-clinica">
          <div className="nova-section-index" data-nova-reveal>
            <span>01</span>
            <span className="nova-index-rule" />
            <span>A clínica</span>
          </div>
          <div className="nova-intro-grid">
            <h2 data-nova-reveal>
              Cuidar bem começa por <span>ouvir.</span>
            </h2>
            <div className="nova-intro-copy" data-nova-reveal>
              <p>
                Na AR Odontologia, cada plano de cuidado considera a sua necessidade, sua rotina e
                o que é importante para você.
              </p>
              <a className="nova-inline-link" href="#equipe">
                Conheça nossa equipe <ArrowRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
          <div className="nova-proof-strip" data-nova-reveal>
            <div>
              <strong>07</strong>
              <span>anos de experiência</span>
            </div>
            <div>
              <strong>{INSURANCES.length}</strong>
              <span>convênios credenciados</span>
            </div>
            <div>
              <strong>6</strong>
              <span>frentes de atendimento</span>
            </div>
          </div>
        </section>

        <section className="nova-services nova-section" id="cuidados">
          <div className="nova-section-heading" data-nova-reveal>
            <div className="nova-section-index">
              <span>02</span>
              <span className="nova-index-rule" />
              <span>Cuidados</span>
            </div>
            <div className="nova-services-heading">
              <h2>Da prevenção à reabilitação oral.</h2>
              <p>Clínica geral, endodontia, cirurgia, próteses, estética e urgência.</p>
            </div>
          </div>

          <div className="nova-services-explorer">
            <div className="nova-service-options" role="group" aria-label="Escolha uma especialidade">
              {SERVICES.map((service, index) => (
                <button
                  className={`nova-service-option${activeServiceId === service.id ? ' is-active' : ''}`}
                  key={service.id}
                  type="button"
                  aria-pressed={activeServiceId === service.id}
                  onPointerEnter={(event) => {
                    if (event.pointerType === 'mouse') setActiveServiceId(service.id);
                  }}
                  onFocus={() => setActiveServiceId(service.id)}
                  onClick={() => setActiveServiceId(service.id)}
                >
                  <span className="nova-service-number">{String(index + 1).padStart(2, '0')}</span>
                  <span className="nova-service-option-name">{service.name}</span>
                  <span className="nova-service-arrow" aria-hidden="true">
                    <ArrowRight size={16} />
                  </span>
                </button>
              ))}
            </div>

            <article className="nova-service-preview">
              <img
                key={activeService.id}
                src={activeServiceImage}
                alt={serviceImageAlt[activeService.id]}
                width={640}
                height={640}
                loading="lazy"
              />
              <div className="nova-service-preview-copy">
                <span className="nova-service-preview-tag">{activeService.tag}</span>
                <h3>{activeService.name}</h3>
                <p>{activeService.description}</p>
                <a
                  href={whatsappLink(getServiceMessage(activeService.name))}
                  target="_blank"
                  rel="noreferrer"
                >
                  Agendar sobre este cuidado <ArrowRight size={15} aria-hidden="true" />
                </a>
              </div>
            </article>
          </div>
        </section>

        <section className="nova-team nova-section" id="equipe">
          <div className="nova-team-intro" data-nova-reveal>
            <div className="nova-section-index">
              <span>03</span>
              <span className="nova-index-rule" />
              <span>Equipe</span>
            </div>
            <h2>Especialidades diferentes. Um mesmo cuidado.</h2>
            <p>
              Profissionais com áreas de atuação complementares, trabalhando para oferecer um
              acompanhamento próximo.
            </p>
          </div>
          <div className="nova-team-list">
            {DENTISTS.map((dentist, index) => (
              <article className="nova-dentist" key={dentist.id} data-nova-reveal>
                <div className="nova-dentist-photo">
                  <img
                    src={dentist.photo}
                    alt={dentist.name}
                    width={640}
                    height={640}
                    loading="lazy"
                  />
                </div>
                <div className="nova-dentist-meta">
                  <span>{String(index + 1).padStart(2, '0')}</span>
                  <h3>{dentist.name}</h3>
                  <p>{dentist.specialties.join(' · ')}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="nova-plans nova-section" id="convenios">
          <div className="nova-section-heading" data-nova-reveal>
            <div className="nova-section-index">
              <span>04</span>
              <span className="nova-index-rule" />
              <span>Convênios</span>
            </div>
            <div className="nova-plans-heading">
              <h2>18 convênios para facilitar o próximo passo.</h2>
              <p>Consulte a lista e confirme a cobertura do seu procedimento com a nossa equipe.</p>
            </div>
          </div>

          <div className="nova-plan-controls" role="group" aria-label="Filtrar convênios">
            {planGroups.map((group) => (
              <button
                key={group.id}
                type="button"
                className={planGroup === group.id ? 'is-active' : undefined}
                aria-pressed={planGroup === group.id}
                onClick={() => setPlanGroup(group.id)}
              >
                {group.label}
                <span>
                  {group.id === 'todos'
                    ? INSURANCES.length
                    : INSURANCES.filter((plan) => plan.category === group.id).length}
                </span>
              </button>
            ))}
          </div>

          <ul className="nova-plan-list" aria-live="polite">
            {visiblePlans.map((plan, index) => (
              <li key={plan.id}>
                <span className="nova-plan-number">{String(index + 1).padStart(2, '0')}</span>
                <span>{plan.name}</span>
                {plan.subtitle && <span className="nova-plan-subtitle">{plan.subtitle}</span>}
              </li>
            ))}
          </ul>

          <p className="nova-plans-note">
            A cobertura pode variar conforme o procedimento.{' '}
            <a
              href={whatsappLink('Olá! Gostaria de confirmar a cobertura do meu plano odontológico.')}
              target="_blank"
              rel="noreferrer"
            >
              Consulte nossa equipe <ArrowRight size={14} aria-hidden="true" />
            </a>
          </p>
        </section>

        <section className="nova-contact nova-section" id="contato">
          <div className="nova-contact-copy" data-nova-reveal>
            <div className="nova-section-index">
              <span>05</span>
              <span className="nova-index-rule" />
              <span>Contato</span>
            </div>
            <h2>Vamos conversar sobre o seu cuidado?</h2>
            <p>Conte para a nossa equipe o que você precisa. Estamos no Parolin, em Curitiba.</p>
            <a
              className="nova-button nova-button-light"
              href={whatsappLink(getServiceMessage())}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle size={17} aria-hidden="true" />
              Fale com a equipe
              <ArrowRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="nova-contact-details" data-nova-reveal>
            <div>
              <MapPin size={17} aria-hidden="true" />
              <p>
                {CLINIC.addressLine1}
                <br />
                {CLINIC.addressLine2}
              </p>
              <a href={CLINIC.mapsUrl} target="_blank" rel="noreferrer">
                Ver no mapa <ArrowRight size={14} aria-hidden="true" />
              </a>
            </div>
            <div>
              <Clock3 size={17} aria-hidden="true" />
              <p>
                Segunda a sexta, 09h–19h
                <br />
                Sábado, 09h–14h
              </p>
            </div>
            <div>
              <Phone size={17} aria-hidden="true" />
              <p>{CLINIC.phoneDisplay}</p>
              <a href={`tel:+${CLINIC.phoneRaw}`}>Ligar para a clínica</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="nova-footer">
        <a
          href="#inicio"
          className="nova-brand"
          aria-label="AR Odontologia — voltar ao início"
          onClick={closeMenu}
        >
          <BrandLogo subtitle="Odontologia • Curitiba" />
        </a>
        <span>© {new Date().getFullYear()} AR Odontologia</span>
        <a href="#inicio" className="nova-footer-top">
          Voltar ao início <ArrowDown size={14} aria-hidden="true" />
        </a>
      </footer>
    </div>
  );
}
