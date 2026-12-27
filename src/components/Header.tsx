import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Check, ChevronDown, Clock, MapPin, Menu, MessageCircle, Moon, Phone, Sun, X } from 'lucide-react';
import { CLINIC, NAV_ITEMS } from '../data/clinic';
import type { Lang, ThemeMode } from '../data/i18n';
import { TRANSLATIONS } from '../data/i18n';
import { BrandLogo } from './BrandLogo';
import { FlagBR, FlagUS } from './Flags';

interface HeaderProps {
  activeSection: string;
  theme: ThemeMode;
  lang: Lang;
  onChangeTheme: (theme: ThemeMode) => void;
  onChangeLang: (lang: Lang) => void;
  onNavigate: (sectionId: string) => void;
  onWhatsAppClick: () => void;
  onCopyPhone: () => void;
  phoneCopied: boolean;
}

export const Header: React.FC<HeaderProps> = ({
  activeSection,
  theme,
  lang,
  onChangeTheme,
  onChangeLang,
  onNavigate,
  onWhatsAppClick,
  onCopyPhone,
  phoneCopied,
}) => {
  const t = TRANSLATIONS[lang];
  const [isScrolled, setIsScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [langOpen, setLangOpen] = useState(false);

  const navRef = useRef<HTMLUListElement>(null);
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const langWrapRef = useRef<HTMLDivElement>(null);
  const pendingNavigation = useRef<string | null>(null);

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [menuOpen]);

  useEffect(() => {
    if (menuOpen || pendingNavigation.current === null) return;
    const sectionId = pendingNavigation.current;
    pendingNavigation.current = null;
    onNavigate(sectionId);
  }, [menuOpen, onNavigate]);

  // Close language popover on outside click / Escape
  useEffect(() => {
    if (!langOpen) return;
    const onClick = (e: MouseEvent) => {
      if (!langWrapRef.current?.contains(e.target as Node)) setLangOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLangOpen(false);
    };
    document.addEventListener('mousedown', onClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [langOpen]);

  // Sliding underline via compositor-only transform
  const positionIndicator = () => {
    const navEl = navRef.current;
    const indEl = indicatorRef.current;
    const activeEl = linkRefs.current[activeSection];
    if (!navEl || !indEl || !activeEl) return;

    const navRect = navEl.getBoundingClientRect();
    const linkRect = activeEl.getBoundingClientRect();
    const x = linkRect.left - navRect.left;
    const scaleX = Math.max(linkRect.width / Math.max(navRect.width, 1), 0.01);
    indEl.style.transform = `translateX(${x}px) scaleX(${scaleX})`;
    indEl.style.opacity = '1';
  };

  useLayoutEffect(() => {
    positionIndicator();
    window.addEventListener('resize', positionIndicator, { passive: true });
    document.fonts?.ready.then(positionIndicator);
    return () => window.removeEventListener('resize', positionIndicator);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeSection, lang]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    if (menuOpen) {
      pendingNavigation.current = id;
      setMenuOpen(false);
      return;
    }
    onNavigate(id);
  };

  const navLabel = (id: string) => t.nav[id as keyof typeof t.nav] ?? id;
  const nextTheme: ThemeMode = theme === 'dark' ? 'light' : 'dark';

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <div className="topbar-left">
            <button
              type="button"
              className="topbar-copy-btn tabular-nums"
              onClick={onCopyPhone}
              aria-label={t.copyPhoneAria}
              title={t.copyPhoneAria}
            >
              {phoneCopied ? (
                <Check size={14} strokeWidth={2.4} style={{ color: '#07BC83' }} aria-hidden="true" />
              ) : (
                <Phone size={14} strokeWidth={1.9} aria-hidden="true" />
              )}
              <span>{phoneCopied ? t.phoneCopied : CLINIC.phoneDisplay}</span>
            </button>

            <a
              href="#contato"
              className="topbar-item topbar-address"
              onClick={(e) => handleLinkClick(e, 'contato')}
            >
              <MapPin size={14} strokeWidth={1.9} aria-hidden="true" />
              <span>{CLINIC.addressCompact}</span>
            </a>
          </div>

          <div className="topbar-item topbar-right tabular-nums">
            <Clock size={14} strokeWidth={1.9} aria-hidden="true" />
            <span>{t.hoursShort}</span>
          </div>
        </div>
      </div>

      <header className={`navbar ${isScrolled ? 'is-scrolled' : ''}`}>
        <div className="container navbar-inner">
          <a
            href="#home"
            onClick={(e) => handleLinkClick(e, 'home')}
            aria-label="AR Odontologia — Home"
          >
            <BrandLogo subtitle={t.brandSubtitle} />
          </a>

          <nav aria-label="Navegação principal">
            <ul ref={navRef} className="nav-links">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const fullText = navLabel(item.id);
                const isPlanos = item.id === 'planos';
                return (
                  <li key={item.id}>
                    <a
                      ref={(node) => {
                        linkRefs.current[item.id] = node;
                      }}
                      href={`#${item.id}`}
                      className={`nav-link ${isActive ? 'is-active' : ''}`}
                      onClick={(e) => handleLinkClick(e, item.id)}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      {isPlanos ? (
                        <>
                          <span className="nav-link-full">{fullText}</span>
                          <span className="nav-link-short">{t.nav.planosShort}</span>
                        </>
                      ) : (
                        fullText
                      )}
                    </a>
                  </li>
                );
              })}
              <span
                ref={indicatorRef}
                className="nav-indicator"
                style={{ opacity: 0 }}
                aria-hidden="true"
              />
            </ul>
          </nav>

          <div className="nav-actions">
            {/* Compact origin-aware language selector */}
            <div ref={langWrapRef} className="lang-picker">
              <button
                type="button"
                className="lang-trigger"
                onClick={() => setLangOpen((v) => !v)}
                aria-haspopup="menu"
                aria-expanded={langOpen}
                aria-label="Selecionar idioma / Select language"
              >
                {lang === 'pt' ? <FlagBR width={18} height={13} /> : <FlagUS width={18} height={13} />}
                <span>{lang.toUpperCase()}</span>
                <ChevronDown
                  size={14}
                  strokeWidth={2}
                  style={{
                    transform: langOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                    transition: 'transform 180ms var(--ease-out)',
                  }}
                  aria-hidden="true"
                />
              </button>

              <div className={`lang-popover ${langOpen ? 'is-open' : ''}`} role="menu">
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'pt'}
                  className={`lang-option ${lang === 'pt' ? 'is-active' : ''}`}
                  onClick={() => {
                    onChangeLang('pt');
                    setLangOpen(false);
                  }}
                >
                  <FlagBR width={18} height={13} />
                  <span>Português</span>
                  {lang === 'pt' && <Check size={14} strokeWidth={2.5} className="lang-check" />}
                </button>
                <button
                  type="button"
                  role="menuitemradio"
                  aria-checked={lang === 'en'}
                  className={`lang-option ${lang === 'en' ? 'is-active' : ''}`}
                  onClick={() => {
                    onChangeLang('en');
                    setLangOpen(false);
                  }}
                >
                  <FlagUS width={18} height={13} />
                  <span>English</span>
                  {lang === 'en' && <Check size={14} strokeWidth={2.5} className="lang-check" />}
                </button>
              </div>
            </div>

            <button
              type="button"
              className="nav-theme-toggle"
              onClick={() => onChangeTheme(nextTheme)}
              aria-label={`${t.footer.themeHeading}: ${nextTheme === 'dark' ? t.footer.dark : t.footer.light}`}
              aria-pressed={theme === 'dark'}
              title={`${t.footer.themeHeading}: ${nextTheme === 'dark' ? t.footer.dark : t.footer.light}`}
            >
              {nextTheme === 'dark' ? (
                <Moon size={18} strokeWidth={2} aria-hidden="true" />
              ) : (
                <Sun size={18} strokeWidth={2} aria-hidden="true" />
              )}
            </button>

            <button type="button" className="nav-wa-btn" onClick={onWhatsAppClick}>
              <span>{t.whatsappBtn}</span>
              <MessageCircle size={17} strokeWidth={2.1} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="nav-menu-btn"
              onClick={() => setMenuOpen(true)}
              aria-label="Abrir menu"
              aria-expanded={menuOpen}
            >
              <Menu size={21} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <div
        className={`drawer-backdrop ${menuOpen ? 'is-open' : ''}`}
        onClick={() => setMenuOpen(false)}
        aria-hidden={!menuOpen}
      />
      <aside
        className={`drawer-panel ${menuOpen ? 'is-open' : ''}`}
        aria-label="Menu mobile"
        aria-hidden={!menuOpen}
      >
        <div>
          <div className="drawer-header">
            <BrandLogo compact />
            <button
              type="button"
              className="nav-menu-btn"
              style={{ display: 'inline-flex' }}
              onClick={() => setMenuOpen(false)}
              aria-label="Fechar menu"
            >
              <X size={20} strokeWidth={2} aria-hidden="true" />
            </button>
          </div>

          <ul className="drawer-links">
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  className={`drawer-link ${activeSection === item.id ? 'is-active' : ''}`}
                  onClick={(e) => handleLinkClick(e, item.id)}
                >
                  <span>{navLabel(item.id)}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="drawer-footer">
          <div className="drawer-theme-control">
            <span className="footer-control-label">{t.footer.themeHeading}</span>
            <div className="segmented-control" role="group" aria-label={t.footer.themeHeading}>
              <button
                type="button"
                className={`segmented-option ${theme === 'light' ? 'is-active' : ''}`}
                aria-pressed={theme === 'light'}
                onClick={() => onChangeTheme('light')}
              >
                <Sun size={14} strokeWidth={2.2} aria-hidden="true" />
                <span>{t.footer.light}</span>
              </button>
              <button
                type="button"
                className={`segmented-option ${theme === 'dark' ? 'is-active' : ''}`}
                aria-pressed={theme === 'dark'}
                onClick={() => onChangeTheme('dark')}
              >
                <Moon size={14} strokeWidth={2.2} aria-hidden="true" />
                <span>{t.footer.dark}</span>
              </button>
            </div>
          </div>

          <div className="drawer-lang-row">
            <button
              type="button"
              className={`seg-btn ${lang === 'pt' ? 'is-active' : ''}`}
              onClick={() => onChangeLang('pt')}
            >
              <FlagBR width={16} height={12} />
              <span>PT</span>
            </button>
            <button
              type="button"
              className={`seg-btn ${lang === 'en' ? 'is-active' : ''}`}
              onClick={() => onChangeLang('en')}
            >
              <FlagUS width={16} height={12} />
              <span>EN</span>
            </button>
          </div>

          <button
            type="button"
            className="nav-wa-btn"
            style={{ width: '100%', justifyContent: 'center', display: 'inline-flex' }}
            onClick={() => {
              setMenuOpen(false);
              onWhatsAppClick();
            }}
          >
            <span>{t.whatsappBtn}</span>
            <MessageCircle size={17} strokeWidth={2.1} aria-hidden="true" />
          </button>

          <a
            href={`tel:+${CLINIC.phoneRaw}`}
            className="topbar-item tabular-nums"
            style={{ justifyContent: 'center' }}
          >
            <Phone size={14} strokeWidth={2} aria-hidden="true" />
            <span>Tel / WhatsApp: {CLINIC.phoneDisplay}</span>
          </a>
        </div>
      </aside>
    </>
  );
};
