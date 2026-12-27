import React, { useEffect, useLayoutEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  ArrowUp,
  Award,
  Calendar,
  Check,
  ChevronDown,
  Clock,
  Copy,
  ExternalLink,
  Instagram,
  Mail,
  MapPin,
  Maximize2,
  MessageCircle,
  Moon,
  Phone,
  Search,
  Send,
  ShieldCheck,
  Stethoscope,
  Sun,
  Users,
  X,
} from 'lucide-react';
import {
  CLINIC,
  DENTISTS,
  INSURANCE_TABS,
  INSURANCES,
  NAV_ITEMS,
  PILLARS,
  SERVICES,
  STATS,
  STRUCTURE_PHOTOS,
  type InsuranceCategory,
} from './data/clinic';
import { TRANSLATIONS, type Lang, type ThemeMode } from './data/i18n';
import { smoothScrollToElement, smoothScrollToSection } from './utils/scroll';
import { BrandLogo } from './components/BrandLogo';
import { Header } from './components/Header';
import { ScrollProgress } from './components/ScrollProgress';
import { AnimatedCounter } from './components/AnimatedCounter';
import { LightboxModal } from './components/LightboxModal';
import { QuickQuizModal } from './components/QuickQuizModal';
import { FlagBR, FlagUS } from './components/Flags';
import { Toast } from './components/Toast';
import {
  EmergencyCrossIcon,
  ToothIcon,
  ToothPlusIcon,
  ToothSparkleIcon,
} from './components/ClinicIcons';

function getClinicOpenStatus(lang: Lang): { isOpen: boolean; label: string } {
  const t = TRANSLATIONS[lang].why;
  try {
    const now = new Date();
    const parts = new Intl.DateTimeFormat('en-US', {
      timeZone: 'America/Sao_Paulo',
      weekday: 'short',
      hour: 'numeric',
      minute: 'numeric',
      hour12: false,
    }).formatToParts(now);

    const weekday = parts.find((p) => p.type === 'weekday')?.value ?? '';
    const hour = Number(parts.find((p) => p.type === 'hour')?.value ?? '0');
    const minute = Number(parts.find((p) => p.type === 'minute')?.value ?? '0');
    const totalMin = hour * 60 + minute;

    if (weekday === 'Sun') return { isOpen: false, label: t.closedToday };
    if (weekday === 'Sat') {
      const open = totalMin >= 9 * 60 && totalMin < 14 * 60;
      return { isOpen: open, label: open ? t.openNow : t.closedNow };
    }
    const open = totalMin >= 9 * 60 && totalMin < 19 * 60;
    return { isOpen: open, label: open ? t.openNow : t.closedNow };
  } catch {
    return { isOpen: false, label: lang === 'pt' ? 'Seg–Sáb' : 'Mon–Sat' };
  }
}

function buildWhatsAppUrl(text: string): string {
  return `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(text)}`;
}

export function App() {
  const [theme, setTheme] = useState<ThemeMode>(() => {
    try {
      const saved = window.localStorage.getItem('ar-theme');
      if (saved === 'dark' || saved === 'light') return saved;
    } catch {
      // ignore storage errors
    }
    return 'light';
  });

  const [lang, setLang] = useState<Lang>(() => {
    try {
      const saved = window.localStorage.getItem('ar-lang');
      if (saved === 'en' || saved === 'pt') return saved;
    } catch {
      // ignore storage errors
    }
    return 'pt';
  });

  const t = TRANSLATIONS[lang];

  const [activeSection, setActiveSection] = useState('home');
  const [toastMsg, setToastMsg] = useState<string | null>(null);
  const [phoneCopied, setPhoneCopied] = useState(false);
  const toastTimer = useRef<number | null>(null);
  const toastPaused = useRef(false);

  // Booking bar state
  const [bookingEmail, setBookingEmail] = useState('');
  const [bookingPhone, setBookingPhone] = useState('');
  const [bookingService, setBookingService] = useState('');
  const [bookingHighlighted, setBookingHighlighted] = useState(false);
  const bookingBarRef = useRef<HTMLFormElement>(null);
  const bookingPhoneRef = useRef<HTMLInputElement>(null);
  const bookingHighlightTimer = useRef<number | null>(null);

  // Insurance filter state + sliding tab indicator
  const [insuranceTab, setInsuranceTab] = useState<InsuranceCategory>('todos');
  const [insuranceQuery, setInsuranceQuery] = useState('');
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const tabIndicatorRef = useRef<HTMLSpanElement>(null);
  const tabsWrapRef = useRef<HTMLDivElement>(null);

  // Contact form state
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');

  // Structure lightbox & 4-question quick quiz modal
  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [quizOpen, setQuizOpen] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try {
      window.localStorage.setItem('ar-theme', theme);
    } catch {
      // ignore
    }
  }, [theme]);

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en';
    try {
      window.localStorage.setItem('ar-lang', lang);
    } catch {
      // ignore
    }
  }, [lang]);

  const clinicStatus = useMemo(() => getClinicOpenStatus(lang), [lang]);

  const showToast = (msg: string) => {
    setToastMsg(msg);
    if (toastTimer.current) window.clearTimeout(toastTimer.current);
    if (!toastPaused.current) {
      toastTimer.current = window.setTimeout(() => setToastMsg(null), 3600);
    }
  };

  useEffect(() => {
    return () => {
      if (toastTimer.current) window.clearTimeout(toastTimer.current);
    };
  }, []);

  // Scroll-spy for navbar active underline
  useEffect(() => {
    const ids = NAV_ITEMS.map((item) => item.id);
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => Boolean(el));

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      { rootMargin: '-28% 0px -56% 0px', threshold: [0.05, 0.25, 0.5] }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  // Single IntersectionObserver for scroll reveals + metric bars
  useEffect(() => {
    const targets = document.querySelectorAll<HTMLElement>('[data-reveal], .why-metrics');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      targets.forEach((el) => el.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -48px 0px' }
    );

    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Sliding pill indicator for Insurance tabs
  const updateTabIndicator = () => {
    const wrap = tabsWrapRef.current;
    const ind = tabIndicatorRef.current;
    const activeBtn = tabRefs.current[insuranceTab];
    if (!wrap || !ind || !activeBtn) return;

    const x = activeBtn.offsetLeft - 4;
    ind.style.width = `${activeBtn.offsetWidth}px`;
    ind.style.transform = `translateX(${x}px)`;
  };

  useLayoutEffect(() => {
    updateTabIndicator();
    window.addEventListener('resize', updateTabIndicator, { passive: true });
    document.fonts?.ready.then(updateTabIndicator);
    return () => window.removeEventListener('resize', updateTabIndicator);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [insuranceTab, lang]);

  const filteredInsurances = useMemo(() => {
    const q = insuranceQuery.trim().toLowerCase();
    return INSURANCES.filter((item) => {
      const catMatch = insuranceTab === 'todos' || item.category === insuranceTab;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        item.name.toLowerCase().includes(q) ||
        (item.subtitle?.toLowerCase().includes(q) ?? false)
      );
    });
  }, [insuranceTab, insuranceQuery]);

  const navigateTo = (sectionId: string) => {
    setActiveSection(sectionId);
    smoothScrollToSection(sectionId);
  };

  const scheduleBookingHighlightReset = (delay: number) => {
    if (bookingHighlightTimer.current !== null) {
      window.clearTimeout(bookingHighlightTimer.current);
    }
    bookingHighlightTimer.current = window.setTimeout(() => {
      setBookingHighlighted(false);
      bookingHighlightTimer.current = null;
    }, delay);
  };

  const focusBooking = (serviceName?: string) => {
    if (serviceName) setBookingService(serviceName);
    scheduleBookingHighlightReset(4200);

    if (bookingBarRef.current) {
      smoothScrollToElement(
        bookingBarRef.current,
        Math.round(window.innerHeight * 0.35),
        () => {
          bookingPhoneRef.current?.focus({ preventScroll: true });
          scheduleBookingHighlightReset(900);
        }
      );
    }
    setBookingHighlighted(true);
  };

  const copyText = async (value: string, successMessage: string, isPhone = false) => {
    try {
      await navigator.clipboard.writeText(value);
    } catch {
      // Fallback ignored gracefully
    }
    showToast(successMessage);
    if (isPhone) {
      setPhoneCopied(true);
      window.setTimeout(() => setPhoneCopied(false), 2200);
    }
  };

  const openWhatsAppDirect = () => {
    const text =
      lang === 'pt'
        ? 'Olá, AR Odontologia! Gostaria de agendar uma avaliação.'
        : 'Hello, AR Odontologia! I would like to book a dental evaluation.';
    window.open(buildWhatsAppUrl(text), '_blank', 'noopener,noreferrer');
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!bookingPhone.trim()) {
      bookingPhoneRef.current?.focus();
      showToast(t.toasts.bookingPhoneMissing);
      return;
    }

    const serviceText =
      bookingService || (lang === 'pt' ? 'Avaliação odontológica' : 'Dental evaluation');
    const emailPart = bookingEmail.trim()
      ? `\n${lang === 'pt' ? 'E-mail' : 'Email'}: ${bookingEmail.trim()}`
      : '';
    const msg =
      lang === 'pt'
        ? `Olá, equipe AR Odontologia! Gostaria de agendar uma consulta.\nServiço: ${serviceText}\nTelefone/WhatsApp: ${bookingPhone.trim()}${emailPart}`
        : `Hello, AR Odontologia! I would like to book an appointment.\nService: ${serviceText}\nPhone/WhatsApp: ${bookingPhone.trim()}${emailPart}`;

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    showToast(`${t.toasts.bookingOpening} ${serviceText}`);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim()) {
      showToast(t.toasts.contactMissing);
      return;
    }

    const subjectPart =
      contactSubject.trim() || (lang === 'pt' ? 'Atendimento pelo site' : 'Website inquiry');
    const msg =
      lang === 'pt'
        ? `Olá, AR Odontologia!\nNome: ${contactName.trim()}\nE-mail: ${contactEmail.trim()}\nAssunto: ${subjectPart}`
        : `Hello, AR Odontologia!\nName: ${contactName.trim()}\nEmail: ${contactEmail.trim()}\nSubject: ${subjectPart}`;

    window.open(buildWhatsAppUrl(msg), '_blank', 'noopener,noreferrer');
    showToast(t.toasts.contactPrepared);
    setContactName('');
    setContactEmail('');
    setContactSubject('');
  };

  const renderPillarIcon = (icon: (typeof PILLARS)[number]['icon']) => {
    switch (icon) {
      case 'tooth':
        return <ToothIcon size={40} strokeWidth={1.75} />;
      case 'sparkles':
        return <ToothSparkleIcon size={40} strokeWidth={1.75} />;
      case 'emergency':
        return <ToothPlusIcon size={40} strokeWidth={1.75} />;
      case 'shield':
        return <ShieldCheck size={38} strokeWidth={1.75} aria-hidden="true" />;
    }
  };

  const renderStatIcon = (icon: (typeof STATS)[number]['icon']) => {
    switch (icon) {
      case 'award':
        return <Award size={32} strokeWidth={1.75} className="stat-icon" aria-hidden="true" />;
      case 'users':
        return <Users size={32} strokeWidth={1.75} className="stat-icon" aria-hidden="true" />;
      case 'shield':
        return <ShieldCheck size={32} strokeWidth={1.75} className="stat-icon" aria-hidden="true" />;
      case 'team':
        return <Stethoscope size={32} strokeWidth={1.75} className="stat-icon" aria-hidden="true" />;
    }
  };

  const localizedStructure = STRUCTURE_PHOTOS.map((photo, idx) => ({
    ...photo,
    title: t.about.structureItems[idx]?.title ?? photo.title,
    caption: t.about.structureItems[idx]?.caption ?? photo.caption,
  }));

  return (
    <>
      <ScrollProgress />

      <Header
        activeSection={activeSection}
        theme={theme}
        lang={lang}
        onChangeTheme={setTheme}
        onChangeLang={setLang}
        onNavigate={navigateTo}
        onWhatsAppClick={openWhatsAppDirect}
        onCopyPhone={() =>
          copyText(
            CLINIC.phoneDisplay,
            lang === 'pt'
              ? `Telefone ${CLINIC.phoneDisplay} copiado!`
              : `Phone ${CLINIC.phoneDisplay} copied!`,
            true
          )
        }
        phoneCopied={phoneCopied}
      />

      <main>
        {/* =====================================================
            SECTION 3 — HERO
            ===================================================== */}
        <section id="home" className="hero">
          <div className="hero-bg-wrap" aria-hidden="true">
            <img
              src="/images/hero-dentista.webp"
              alt=""
              className="hero-bg-img"
              width={1344}
              height={756}
              fetchPriority="high"
            />
            <div className="hero-bg-fade" />
          </div>

          <div className="container hero-inner">
            <div className="hero-top-grid">
              <div className="hero-copy">
                <span className="section-pill hero-anim-pill">
                  <ToothIcon size={16} strokeWidth={2} />
                  <span>{t.tagline}</span>
                </span>

                <h1 className="hero-title hero-anim-lead">
                  {t.hero.titleLine1}
                  <span className="accent">{t.hero.titleLine2}</span>
                </h1>

                <p className="hero-desc hero-anim-sub">{t.hero.desc}</p>
              </div>

              <div className="hero-proof-slot">
                <div className="hero-proof-float">
                  <div className="hero-proof-card hero-anim-proof">
                    <div className="proof-row-top">
                      <div className="avatar-stack">
                        {DENTISTS.map((doc) => (
                          <img
                            key={doc.id}
                            src={doc.photo}
                            alt={doc.name}
                            width={34}
                            height={34}
                            loading="eager"
                          />
                        ))}
                      </div>
                      <div>
                        <div className="proof-num tabular-nums">967</div>
                        <div className="proof-label">{t.hero.proofLabel}</div>
                      </div>
                    </div>
                    <div className="proof-row-bottom">
                      <span className="proof-dot" aria-hidden="true" />
                      <span className="tabular-nums">{t.hero.proofSub}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <form
              ref={bookingBarRef}
              id="agendamento"
              className={`booking-bar hero-anim-bar ${bookingHighlighted ? 'is-highlighted' : ''}`}
              onSubmit={handleBookingSubmit}
              aria-label="Agendamento rápido"
            >
              <div className="field-group">
                <label htmlFor="booking-email" className="field-label">
                  <Mail size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{t.hero.emailLabel}</span>
                </label>
                <input
                  id="booking-email"
                  type="email"
                  className="field-input"
                  placeholder={t.hero.emailPlaceholder}
                  autoComplete="email"
                  value={bookingEmail}
                  onChange={(e) => setBookingEmail(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="booking-phone" className="field-label">
                  <Phone size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{t.hero.phoneLabel}</span>
                </label>
                <input
                  ref={bookingPhoneRef}
                  id="booking-phone"
                  type="tel"
                  className="field-input tabular-nums"
                  placeholder="(41) 99999-9999"
                  autoComplete="tel"
                  value={bookingPhone}
                  onChange={(e) => setBookingPhone(e.target.value)}
                />
              </div>

              <div className="field-group">
                <label htmlFor="booking-service" className="field-label">
                  <Stethoscope size={15} strokeWidth={2} aria-hidden="true" />
                  <span>{t.hero.serviceLabel}</span>
                </label>
                <div className="select-wrap">
                  <select
                    id="booking-service"
                    className="field-select"
                    value={bookingService}
                    onChange={(e) => setBookingService(e.target.value)}
                  >
                    <option value="">{t.hero.servicePlaceholder}</option>
                    {t.services.items.map((srv) => (
                      <option key={srv.name} value={srv.name}>
                        {srv.name}
                      </option>
                    ))}
                  </select>
                  <ChevronDown size={16} strokeWidth={2} className="select-chevron" aria-hidden="true" />
                </div>
              </div>

              <button type="submit" className="btn-primary booking-submit">
                <Calendar size={17} strokeWidth={2} aria-hidden="true" />
                <span>{t.hero.bookNow}</span>
              </button>
            </form>
          </div>
        </section>

        {/* =====================================================
            SECTION 4 — 4 PILLARS STRIP
            ===================================================== */}
        <section className="pillars-section" aria-label={t.tagline}>
          <div className="container">
            <div className="pillars-grid">
              {PILLARS.map((pillar, idx) => {
                const delays = ['0ms', '45ms', '80ms', '110ms'];
                const copy = t.pillars[idx];
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    className="pillar-card"
                    data-reveal
                    style={{ '--reveal-delay': delays[idx] } as React.CSSProperties}
                    onClick={() => navigateTo(pillar.targetSection)}
                  >
                    <span className="pillar-icon-box">{renderPillarIcon(pillar.icon)}</span>
                    <h2 className="pillar-title">{copy.title}</h2>
                    <p className="pillar-desc">{copy.description}</p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 5 — NOSSOS SERVIÇOS (6 REAL SERVICES)
            ===================================================== */}
        <section id="servicos" className="services-section">
          <div className="container">
            <div className="section-head-center" data-reveal>
              <span className="section-pill">{t.services.pill}</span>
              <h2 className="section-title">
                {t.services.titlePrefix} <span className="accent">{t.services.titleAccent}</span>
              </h2>
              <p className="section-subtitle">{t.services.subtitle}</p>
            </div>

            <div className="services-grid">
              {SERVICES.map((srv, idx) => {
                const delays = ['0ms', '40ms', '75ms', '105ms', '130ms', '155ms'];
                const copy = t.services.items[idx];
                return (
                  <article
                    key={srv.id}
                    className="service-card"
                    data-reveal
                    style={{ '--reveal-delay': delays[idx] } as React.CSSProperties}
                  >
                    <div className="service-card-top">
                      {srv.isEmergency ? (
                        <div className="service-emergency-box" aria-hidden="true">
                          <EmergencyCrossIcon size={34} />
                        </div>
                      ) : (
                        <img
                          src={srv.image}
                          alt={copy.name}
                          className="service-thumb"
                          width={78}
                          height={78}
                          loading="lazy"
                        />
                      )}
                      <span className={`service-tag ${srv.isEmergency ? 'is-urgent' : ''}`}>
                        {copy.tag}
                      </span>
                    </div>

                    <h3 className="service-title">{copy.name}</h3>
                    <p className="service-desc">{copy.description}</p>

                    <button
                      type="button"
                      className="service-link"
                      onClick={() => focusBooking(copy.name)}
                    >
                      <span>{t.services.scheduleCta}</span>
                      <ArrowRight size={15} strokeWidth={2.2} aria-hidden="true" />
                    </button>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 6 — QUEM SOMOS + ESTRUTURA
            ===================================================== */}
        <section id="quem-somos" className="about-section">
          <div className="container">
            <div className="about-split">
              <div className="about-visual" data-reveal="fade">
                <svg
                  className="about-blob-svg"
                  viewBox="0 0 520 500"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                  aria-hidden="true"
                >
                  <path
                    d="M112 110C148 44 242 26 300 76C348 117 368 48 418 82C462 112 454 204 422 276C396 334 456 394 404 446C342 508 176 502 108 438C50 383 28 290 66 226C92 182 82 164 112 110Z"
                    fill="#E8F4FC"
                  />
                </svg>

                <svg
                  className="about-accent-strokes"
                  viewBox="0 0 36 60"
                  fill="none"
                  aria-hidden="true"
                >
                  <path d="M11 4L6 52" stroke="#186CF0" strokeWidth="3.5" strokeLinecap="round" />
                  <path
                    d="M28 16L18 54"
                    stroke="#186CF0"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                    strokeOpacity="0.65"
                  />
                </svg>

                <img
                  src="/images/quem-somos-dentista-consultorio.png"
                  alt="Dentista em consultório odontológico"
                  className="about-doctor-img"
                  width={1109}
                  height={586}
                  loading="lazy"
                />

                <img
                  src="/images/quem-somos-contato-card.png"
                  alt="Cartão de contato da AR Odontologia com WhatsApp e telefone"
                  className="about-circle-top"
                  width={156}
                  height={156}
                  loading="lazy"
                />

                <img
                  src="/images/estrutura-consultorio.webp"
                  alt={t.about.structureItems[1].title}
                  className="about-circle-bottom"
                  width={146}
                  height={146}
                  loading="lazy"
                />
              </div>

              <div className="about-copy" data-reveal>
                <span className="section-pill">{t.about.pill}</span>
                <h2 className="section-title">
                  {t.about.titleLine1}
                  <br />
                  <span className="accent">{t.about.titleLine2}</span>
                </h2>
                <p className="about-text">{t.about.text}</p>

                <div className="about-checks">
                  {t.about.checks.map((item) => (
                    <div key={item} className="check-item">
                      <span className="check-circle" aria-hidden="true">
                        <Check size={14} strokeWidth={3} />
                      </span>
                      <span>{item}</span>
                    </div>
                  ))}
                </div>

                <div className="about-ctas">
                  <button type="button" className="btn-primary" onClick={() => navigateTo('equipe')}>
                    <span>{t.about.ctaTeam}</span>
                    <ArrowRight size={17} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    className="btn-secondary"
                    onClick={() => navigateTo('servicos')}
                  >
                    {t.about.ctaServices}
                  </button>
                </div>
              </div>
            </div>

            <div className="structure-wrap">
              <div className="section-head-center" data-reveal>
                <span className="section-pill">{t.about.structurePill}</span>
                <p className="section-subtitle">{t.about.structureSub}</p>
              </div>

              <div className="structure-grid">
                {localizedStructure.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    className="structure-card"
                    data-reveal="clip"
                    style={{ '--reveal-delay': `${idx * 65}ms` } as React.CSSProperties}
                    onClick={() => setLightboxIdx(idx)}
                  >
                    <div className="structure-img-box">
                      <img
                        src={item.image}
                        alt={item.title}
                        className="structure-img"
                        width={1200}
                        height={900}
                        loading="lazy"
                      />
                      <span className="structure-zoom-hint" aria-hidden="true">
                        <Maximize2 size={15} strokeWidth={2.2} />
                      </span>
                    </div>
                    <div className="structure-meta">
                      <div className="structure-meta-top">
                        <h3 className="structure-title">{item.title}</h3>
                        {item.isIllustrative && (
                          <span className="structure-badge">{t.about.illustrative}</span>
                        )}
                      </div>
                      <p className="structure-caption">{item.caption}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 7 — NOSSOS DENTISTAS
            ===================================================== */}
        <section id="equipe" className="team-section">
          <div className="container">
            <div className="section-head-center" data-reveal>
              <span className="section-pill">{t.team.pill}</span>
              <h2 className="section-title">
                {t.team.titlePrefix} <span className="accent">{t.team.titleAccent}</span>
              </h2>
              <p className="section-subtitle">{t.team.subtitle}</p>
            </div>

            <div className="team-grid">
              {DENTISTS.map((doc, idx) => {
                const delays = ['0ms', '60ms', '105ms'];
                const specs = t.team.specialties[idx] ?? doc.specialties;
                return (
                  <article
                    key={doc.id}
                    className="team-card"
                    data-reveal
                    style={{ '--reveal-delay': delays[idx] } as React.CSSProperties}
                  >
                    <div className="team-photo-ring">
                      <img
                        src={doc.photo}
                        alt={`${doc.name} — ${specs.join(', ')}`}
                        className="team-photo"
                        width={640}
                        height={640}
                        loading="lazy"
                      />
                    </div>
                    <div
                      className="team-accent-bar"
                      style={{ backgroundColor: doc.accentColor }}
                      aria-hidden="true"
                    />
                    <h3 className="team-name">{doc.name}</h3>
                    <div className="team-specs">
                      {specs.map((spec) => (
                        <span key={spec}>{spec}</span>
                      ))}
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 8 — POR QUE NOS ESCOLHER + CARD HORÁRIOS
            ===================================================== */}
        <section className="why-section">
          <div className="container">
            <div className="why-grid">
              <div className="why-copy" data-reveal>
                <span className="section-pill">{t.why.pill}</span>
                <h2 className="section-title">
                  {t.why.titleLine1}
                  <br />
                  <span className="accent">{t.why.titleLine2}</span>
                </h2>
                <p className="why-desc">{t.why.desc}</p>

                <div className="why-metrics">
                  <div>
                    <div className="metric-bar-head">
                      <span className="metric-bar-label">{t.why.metric1Label}</span>
                      <span className="metric-bar-val tabular-nums">{t.why.metric1Val}</span>
                    </div>
                    <div className="metric-bar-track">
                      <div
                        className="metric-bar-fill"
                        style={{ '--bar-ratio': 0.92 } as React.CSSProperties}
                      />
                    </div>
                  </div>

                  <div>
                    <div className="metric-bar-head">
                      <span className="metric-bar-label">{t.why.metric2Label}</span>
                      <span className="metric-bar-val tabular-nums">{t.why.metric2Val}</span>
                    </div>
                    <div className="metric-bar-track">
                      <div
                        className="metric-bar-fill"
                        style={{ '--bar-ratio': 0.86 } as React.CSSProperties}
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="why-doctor-wrap" data-reveal="fade">
                <svg className="why-blob-svg" viewBox="0 0 420 440" fill="none" aria-hidden="true">
                  <path
                    d="M42 140C10 218 28 360 88 430H352C398 370 402 220 356 146C312 76 232 98 188 76C124 44 74 62 42 140Z"
                    fill="#E8F4FC"
                  />
                </svg>
                <img
                  src="/images/why-dentista-arcada.png"
                  alt="AR Odontologia"
                  className="why-doctor-img"
                  width={900}
                  height={1200}
                  loading="lazy"
                />
              </div>

              <aside className="appointment-card" data-reveal>
                <div className="appointment-head">
                  <span
                    className="section-pill"
                    style={{ height: 30, fontSize: 12, padding: '0 12px' }}
                  >
                    Parolin • Curitiba
                  </span>
                  <span className={`status-pill ${clinicStatus.isOpen ? 'is-open' : 'is-closed'}`}>
                    <span className="status-dot" aria-hidden="true" />
                    <span>{clinicStatus.label}</span>
                  </span>
                </div>

                <h3 className="appointment-title">{t.why.cardTitle}</h3>
                <p className="appointment-desc">{t.why.cardDesc}</p>

                <ul className="hours-list tabular-nums">
                  {t.why.hours.map((row) => (
                    <li key={row.day} className="hours-row">
                      <span className="hours-day">
                        <Calendar size={16} strokeWidth={2} aria-hidden="true" />
                        <span>{row.day}</span>
                      </span>
                      <span className="hours-time">{row.time}</span>
                    </li>
                  ))}
                </ul>

                <button
                  type="button"
                  aria-controls="agendamento"
                  onClick={() => focusBooking()}
                  className="btn-primary appointment-cta tabular-nums"
                >
                  <Calendar size={17} strokeWidth={2.2} aria-hidden="true" />
                  <span>{t.services.scheduleCta}</span>
                </button>

                <button
                  type="button"
                  onClick={openWhatsAppDirect}
                  className="appointment-wa-link tabular-nums"
                  style={{ width: '100%' }}
                >
                  <MessageCircle size={15} strokeWidth={2.2} aria-hidden="true" />
                  <span>WhatsApp: {CLINIC.whatsappDisplay}</span>
                </button>
              </aside>
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 9 — STATS BAR
            ===================================================== */}
        <section className="stats-bar" aria-label="Números da AR Odontologia">
          <div className="container">
            <div className="stats-grid">
              {STATS.map((stat, idx) => (
                <div key={stat.id} className="stat-item">
                  {renderStatIcon(stat.icon)}
                  <div className="stat-number">
                    <AnimatedCounter value={stat.value} />
                  </div>
                  <div className="stat-label">{t.stats[idx]}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 10 — MACRO SMILE BANNER
            ===================================================== */}
        <section className="smile-banner" aria-label="Sorriso saudável">
          <img
            src="/images/banner-sorriso-macro.webp"
            alt={t.banner.headline}
            className="smile-banner-img"
            width={1344}
            height={756}
            loading="lazy"
            data-reveal="clip-banner"
            style={{ position: 'absolute', inset: 0 }}
          />
          <div className="smile-banner-tint" aria-hidden="true" />
          <div className="container smile-banner-content">
            <div className="smile-banner-caption" data-reveal>
              <p>{t.banner.headline}</p>
              <span>{t.banner.sub}</span>
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 11 — PLANOS CREDENCIADOS (18 LOGOS)
            ===================================================== */}
        <section id="planos" className="plans-section">
          <div className="container">
            <div className="section-head-center" data-reveal>
              <span className="section-pill">{t.plans.pill}</span>
              <h2 className="section-title">
                {t.plans.titlePrefix} <span className="accent">{t.plans.titleAccent}</span>
              </h2>
              <p className="section-subtitle">{t.plans.subtitle}</p>
            </div>

            <div className="plans-toolbar">
              <div
                ref={tabsWrapRef}
                className="plans-tabs"
                role="tablist"
                aria-label={t.plans.pill}
              >
                <span ref={tabIndicatorRef} className="plans-tab-indicator" aria-hidden="true" />
                {INSURANCE_TABS.map((tab) => (
                  <button
                    key={tab.id}
                    ref={(node) => {
                      tabRefs.current[tab.id] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={insuranceTab === tab.id}
                    className={`plans-tab-btn ${insuranceTab === tab.id ? 'is-active' : ''}`}
                    onClick={() => setInsuranceTab(tab.id)}
                  >
                    <span>{t.plans.tabs[tab.id]}</span>
                    <span className="plans-tab-count tabular-nums">{tab.count}</span>
                  </button>
                ))}
              </div>

              <div className="plans-search-wrap">
                <Search size={16} strokeWidth={2} className="plans-search-icon" aria-hidden="true" />
                <input
                  type="search"
                  className="plans-search-input"
                  placeholder={t.plans.searchPlaceholder}
                  aria-label={t.plans.searchPlaceholder}
                  value={insuranceQuery}
                  onChange={(e) => setInsuranceQuery(e.target.value)}
                />
                {insuranceQuery && (
                  <button
                    type="button"
                    className="plans-search-clear"
                    onClick={() => setInsuranceQuery('')}
                    aria-label="Limpar"
                  >
                    <X size={15} strokeWidth={2.2} aria-hidden="true" />
                  </button>
                )}
              </div>
            </div>

            <div className="plans-grid" role="list">
              {filteredInsurances.length > 0 ? (
                filteredInsurances.map((plan) => (
                  <div
                    key={plan.id}
                    className="plan-tile"
                    role="listitem"
                    title={plan.subtitle ? `${plan.name} — ${plan.subtitle}` : plan.name}
                  >
                    <img
                      src={plan.logo}
                      alt={plan.name}
                      className={plan.keepBoxBg ? 'is-keep-bg' : undefined}
                      loading="lazy"
                    />
                  </div>
                ))
              ) : (
                <div className="plans-empty">
                  {t.plans.emptyPrefix} &ldquo;{insuranceQuery}&rdquo;. {t.plans.emptyAction}{' '}
                  <a
                    href={buildWhatsAppUrl(
                      lang === 'pt'
                        ? `Olá! Gostaria de confirmar se vocês atendem o plano ${insuranceQuery}.`
                        : `Hello! I would like to confirm if you accept the ${insuranceQuery} plan.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ color: 'var(--color-primary)', fontWeight: 700 }}
                  >
                    WhatsApp {CLINIC.whatsappDisplay}
                  </a>{' '}
                  {t.plans.emptySuffix}
                </div>
              )}
            </div>

            <p className="plans-note">
              {t.plans.notePrefix}{' '}
              <a
                href={buildWhatsAppUrl(
                  lang === 'pt'
                    ? 'Olá! Gostaria de consultar cobertura do meu plano odontológico.'
                    : 'Hello! I would like to check coverage for my dental plan.'
                )}
                target="_blank"
                rel="noopener noreferrer"
              >
                {t.plans.noteLink}
              </a>
            </p>
          </div>
        </section>

        {/* =====================================================
            SECTION 12 — DARK PRE-FOOTER CTA CARD (User Reference)
            ===================================================== */}
        <section className="cta-banner-section" aria-label={t.ctaBanner.line1}>
          <div className="container">
            <div className="cta-banner-card" data-reveal>
              <h2 className="cta-banner-title">
                {t.ctaBanner.line1}
                <br />
                {t.ctaBanner.line2}
              </h2>

              <div className="cta-banner-actions">
                <button type="button" className="cta-banner-wa-btn" onClick={openWhatsAppDirect}>
                  <MessageCircle size={19} strokeWidth={2.2} aria-hidden="true" />
                  <span>{t.ctaBanner.whatsapp}</span>
                </button>

                <button
                  type="button"
                  className="cta-banner-quiz-btn"
                  onClick={() => setQuizOpen(true)}
                >
                  <span>
                    <span className="cta-quiz-title">{t.ctaBanner.quizTitle}</span>
                    <span className="cta-quiz-sub">{t.ctaBanner.quizSub}</span>
                  </span>
                  <ArrowRight size={19} strokeWidth={2.2} aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* =====================================================
            SECTION 13 — FALE CONOSCO
            ===================================================== */}
        <section id="contato" className="contact-section">
          <div className="container">
            <div className="section-head-center" data-reveal>
              <span className="section-pill">{t.contact.pill}</span>
              <h2 className="section-title">
                {t.contact.titlePrefix} <span className="accent">{t.contact.titleAccent}</span>
              </h2>
              <p className="section-subtitle">{t.contact.subtitle}</p>
            </div>

            <div className="contact-grid">
              <div className="contact-card" data-reveal>
                <div className="contact-info-list">
                  <div className="contact-info-row">
                    <span className="contact-icon-circle" aria-hidden="true">
                      <MapPin size={19} strokeWidth={2} />
                    </span>
                    <div>
                      <div className="contact-info-label">{t.contact.addressLabel}</div>
                      <p className="contact-info-text">
                        {CLINIC.addressLine1}
                        <br />
                        {CLINIC.addressLine2}
                      </p>
                      <button
                        type="button"
                        className="contact-inline-action"
                        onClick={() =>
                          copyText(
                            `${CLINIC.addressLine1} - ${CLINIC.addressLine2}`,
                            t.contact.addressCopied
                          )
                        }
                      >
                        <Copy size={13} strokeWidth={2.2} aria-hidden="true" />
                        <span>{t.contact.copyAddress}</span>
                      </button>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <span className="contact-icon-circle" aria-hidden="true">
                      <Phone size={19} strokeWidth={2} />
                    </span>
                    <div>
                      <div className="contact-info-label">{t.contact.phoneLabel}</div>
                      <p className="contact-info-text tabular-nums">
                        Tel: {CLINIC.phoneDisplay} | WhatsApp: {CLINIC.whatsappDisplay}
                      </p>
                    </div>
                  </div>

                  <div className="contact-info-row">
                    <span className="contact-icon-circle" aria-hidden="true">
                      <Clock size={19} strokeWidth={2} />
                    </span>
                    <div>
                      <div className="contact-info-label">{t.contact.hoursLabel}</div>
                      <p className="contact-info-text tabular-nums">
                        {t.contact.hoursLine1}
                        <br />
                        {t.contact.hoursLine2}
                      </p>
                    </div>
                  </div>
                </div>

                <form className="contact-form" onSubmit={handleContactSubmit}>
                  <div className="contact-form-row">
                    <div className="field-group">
                      <label htmlFor="contact-name" className="field-label">
                        {t.contact.nameLabel}
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        className="field-input"
                        placeholder={t.contact.namePlaceholder}
                        autoComplete="name"
                        value={contactName}
                        onChange={(e) => setContactName(e.target.value)}
                      />
                    </div>

                    <div className="field-group">
                      <label htmlFor="contact-email" className="field-label">
                        {t.contact.emailLabel}
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        className="field-input"
                        placeholder={t.contact.emailPlaceholder}
                        autoComplete="email"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                    </div>
                  </div>

                  <div className="field-group">
                    <label htmlFor="contact-subject" className="field-label">
                      {t.contact.subjectLabel}
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      className="field-input"
                      placeholder={t.contact.subjectPlaceholder}
                      value={contactSubject}
                      onChange={(e) => setContactSubject(e.target.value)}
                    />
                  </div>

                  <div className="contact-submit-row">
                    <button
                      type="submit"
                      className="btn-primary"
                      style={{ height: 50, padding: '0 30px' }}
                    >
                      <Send size={16} strokeWidth={2.2} aria-hidden="true" />
                      <span>{t.contact.sendBtn}</span>
                    </button>
                    <span className="contact-submit-hint">{t.contact.sendHint}</span>
                  </div>
                </form>
              </div>

              <div
                className="map-card"
                data-reveal
                style={{ '--reveal-delay': '70ms' } as React.CSSProperties}
              >
                <iframe
                  title="Mapa de localização da AR Odontologia em Curitiba"
                  src={CLINIC.mapsEmbedUrl}
                  className="map-iframe"
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
                <a
                  href={CLINIC.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="map-open-pill"
                >
                  <span>{t.contact.openMaps}</span>
                  <ExternalLink size={14} strokeWidth={2.2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* =====================================================
          SECTION 14 — FOOTER WITH TEMA, IDIOMA & VOLTAR AO TOPO
          ===================================================== */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <BrandLogo subtitle={t.brandSubtitle} />
              <p className="footer-about">{t.about.text}</p>
            </div>

            <div>
              <h3 className="footer-heading">{t.footer.navHeading}</h3>
              <ul className="footer-links">
                {NAV_ITEMS.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigateTo(item.id);
                      }}
                    >
                      {t.nav[item.id as keyof typeof t.nav]}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">{t.footer.contactHeading}</h3>
              <ul className="footer-links tabular-nums">
                <li>{CLINIC.addressLine1}</li>
                <li>{CLINIC.addressLine2}</li>
                <li>
                  <a href={`tel:+${CLINIC.phoneRaw}`}>Tel: {CLINIC.phoneDisplay}</a>
                </li>
                <li>
                  <a
                    href={buildWhatsAppUrl('Olá, AR Odontologia!')}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    WhatsApp: {CLINIC.whatsappDisplay}
                  </a>
                </li>
                <li>{t.hoursShort}</li>
              </ul>
            </div>

            <div>
              <h3 className="footer-heading">{t.footer.socialHeading}</h3>
              <div className="footer-social-links">
                <a
                  href={CLINIC.facebookPlaceholder}
                  className="footer-social-btn"
                  aria-label="Facebook da AR Odontologia"
                  onClick={(e) => {
                    e.preventDefault();
                    showToast(t.footer.fbToast);
                  }}
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z" />
                  </svg>
                </a>
                <a
                  href="https://www.instagram.com/ar.odont/"
                  className="footer-social-btn"
                  aria-label="Instagram da AR Odontologia"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Instagram size={18} strokeWidth={2} aria-hidden="true" />
                </a>
              </div>
            </div>
          </div>

          {/* Bottom Control Bar matching user reference: Copyright | TEMA | IDIOMA | Voltar ao topo */}
          <div className="footer-bottom-bar">
            <span className="footer-copy-text">{t.footer.copyright}</span>

            <div className="footer-controls">
              <div className="footer-control-group">
                <span className="footer-control-label">{t.footer.themeHeading}</span>
                <div className="segmented-control" role="group" aria-label={t.footer.themeHeading}>
                  <button
                    type="button"
                    className={`segmented-option ${theme === 'light' ? 'is-active' : ''}`}
                    aria-pressed={theme === 'light'}
                    onClick={() => setTheme('light')}
                  >
                    <Sun size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span>{t.footer.light}</span>
                  </button>
                  <button
                    type="button"
                    className={`segmented-option ${theme === 'dark' ? 'is-active' : ''}`}
                    aria-pressed={theme === 'dark'}
                    onClick={() => setTheme('dark')}
                  >
                    <Moon size={14} strokeWidth={2.2} aria-hidden="true" />
                    <span>{t.footer.dark}</span>
                  </button>
                </div>
              </div>

              <div className="footer-control-group">
                <span className="footer-control-label">{t.footer.langHeading}</span>
                <div className="segmented-control" role="group" aria-label={t.footer.langHeading}>
                  <button
                    type="button"
                    className={`segmented-option ${lang === 'pt' ? 'is-active' : ''}`}
                    aria-pressed={lang === 'pt'}
                    onClick={() => setLang('pt')}
                  >
                    <FlagBR width={17} height={12} />
                    <span>Português</span>
                  </button>
                  <button
                    type="button"
                    className={`segmented-option ${lang === 'en' ? 'is-active' : ''}`}
                    aria-pressed={lang === 'en'}
                    onClick={() => setLang('en')}
                  >
                    <FlagUS width={17} height={12} />
                    <span>English</span>
                  </button>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="back-to-top-wrap"
              onClick={() => navigateTo('home')}
              aria-label={t.footer.backToTop}
            >
              <span>{t.footer.backToTop}</span>
              <span className="back-to-top" aria-hidden="true">
                <ArrowUp size={17} strokeWidth={2.4} />
              </span>
            </button>
          </div>
        </div>
      </footer>

      <button
        type="button"
        onClick={openWhatsAppDirect}
        className="wa-fab"
        aria-label={t.whatsappBtn}
        title={`${t.whatsappBtn} — ${CLINIC.phoneDisplay}`}
      >
        <MessageCircle size={25} strokeWidth={2.1} aria-hidden="true" />
      </button>

      <LightboxModal
        photos={localizedStructure}
        activeIndex={lightboxIdx}
        onClose={() => setLightboxIdx(null)}
        onChangeIndex={(i) => setLightboxIdx(i)}
      />

      <QuickQuizModal
        isOpen={quizOpen}
        lang={lang}
        onClose={() => setQuizOpen(false)}
        onSent={(msg) => showToast(msg)}
      />

      <Toast
        message={toastMsg}
        onMouseEnter={() => {
          toastPaused.current = true;
          if (toastTimer.current) window.clearTimeout(toastTimer.current);
        }}
        onMouseLeave={() => {
          toastPaused.current = false;
          if (toastMsg) {
            toastTimer.current = window.setTimeout(() => setToastMsg(null), 1600);
          }
        }}
      />
    </>
  );
}

export default App;
