import React, { useEffect, useState } from 'react';
import { ArrowLeft, ArrowRight, Check, MessageCircle, X } from 'lucide-react';
import { CLINIC } from '../data/clinic';
import type { Lang } from '../data/i18n';
import { TRANSLATIONS } from '../data/i18n';

interface QuickQuizModalProps {
  isOpen: boolean;
  lang: Lang;
  onClose: () => void;
  onSent: (msg: string) => void;
}

export const QuickQuizModal: React.FC<QuickQuizModalProps> = ({
  isOpen,
  lang,
  onClose,
  onSent,
}) => {
  const t = TRANSLATIONS[lang].quiz;
  const serviceOptions = TRANSLATIONS[lang].services.items.map((s) => s.name);

  const [step, setStep] = useState(0);
  const [selectedService, setSelectedService] = useState('');
  const [coverage, setCoverage] = useState('');
  const [planName, setPlanName] = useState('');
  const [period, setPeriod] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, onClose]);

  const canAdvance = () => {
    if (step === 0) return Boolean(selectedService);
    if (step === 1) return Boolean(coverage);
    if (step === 2) return Boolean(period);
    return true;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError(t.missingContact);
      return;
    }
    setError('');
    const planLine = planName.trim() ? ` (${planName.trim()})` : '';
    const msg =
      lang === 'pt'
        ? `Olá, AR Odontologia! Fiz o pré-agendamento rápido pelo site:\n1. Serviço: ${selectedService}\n2. Atendimento: ${coverage}${planLine}\n3. Período preferido: ${period}\n4. Nome: ${name.trim()} | WhatsApp: ${phone.trim()}`
        : `Hello, AR Odontologia! I completed the quick pre-booking on the website:\n1. Service: ${selectedService}\n2. Coverage: ${coverage}${planLine}\n3. Preferred time: ${period}\n4. Name: ${name.trim()} | WhatsApp: ${phone.trim()}`;

    window.open(
      `https://wa.me/${CLINIC.phoneRaw}?text=${encodeURIComponent(msg)}`,
      '_blank',
      'noopener,noreferrer'
    );
    onSent(t.sentToast);
    setStep(0);
    setSelectedService('');
    setCoverage('');
    setPlanName('');
    setPeriod('');
    setName('');
    setPhone('');
    onClose();
  };

  const progress = ((step + 1) / 4) * 100;

  return (
    <div
      className={`lightbox-backdrop ${isOpen ? 'is-open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={t.title}
      aria-hidden={!isOpen}
    >
      <div className="quiz-dialog" onClick={(e) => e.stopPropagation()}>
        <div className="quiz-top">
          <div>
            <span className="quiz-step-label tabular-nums">
              {t.stepLabel} {step + 1} {t.of} 4
            </span>
            <h3 className="quiz-title">{t.title}</h3>
          </div>
          <button type="button" className="quiz-close-btn" onClick={onClose} aria-label="Fechar">
            <X size={19} strokeWidth={2.2} aria-hidden="true" />
          </button>
        </div>

        <div className="quiz-progress-track" aria-hidden="true">
          <div className="quiz-progress-fill" style={{ transform: `scaleX(${progress / 100})` }} />
        </div>

        <form onSubmit={handleSubmit} className="quiz-body">
          {step === 0 && (
            <div className="quiz-step">
              <p className="quiz-question">{t.q1}</p>
              <div className="quiz-options-grid">
                {serviceOptions.map((opt) => {
                  const active = selectedService === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option ${active ? 'is-selected' : ''}`}
                      onClick={() => {
                        setSelectedService(opt);
                        setError('');
                      }}
                    >
                      <span>{opt}</span>
                      {active && <Check size={16} strokeWidth={2.6} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 1 && (
            <div className="quiz-step">
              <p className="quiz-question">{t.q2}</p>
              <div className="quiz-options-stack">
                {t.q2Options.map((opt) => {
                  const active = coverage === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option ${active ? 'is-selected' : ''}`}
                      onClick={() => {
                        setCoverage(opt);
                        setError('');
                      }}
                    >
                      <span>{opt}</span>
                      {active && <Check size={16} strokeWidth={2.6} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
              {coverage === t.q2Options[0] || coverage === t.q2Options[2] ? (
                <input
                  type="text"
                  className="field-input"
                  style={{ marginTop: 14 }}
                  placeholder={t.q2PlanPlaceholder}
                  value={planName}
                  onChange={(e) => setPlanName(e.target.value)}
                />
              ) : null}
            </div>
          )}

          {step === 2 && (
            <div className="quiz-step">
              <p className="quiz-question">{t.q3}</p>
              <div className="quiz-options-grid">
                {t.q3Options.map((opt) => {
                  const active = period === opt;
                  return (
                    <button
                      key={opt}
                      type="button"
                      className={`quiz-option ${active ? 'is-selected' : ''}`}
                      onClick={() => {
                        setPeriod(opt);
                        setError('');
                      }}
                    >
                      <span>{opt}</span>
                      {active && <Check size={16} strokeWidth={2.6} aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="quiz-step">
              <p className="quiz-question">{t.q4}</p>
              <div className="quiz-inputs">
                <input
                  type="text"
                  className="field-input"
                  placeholder={t.namePlaceholder}
                  value={name}
                  onChange={(e) => {
                    setName(e.target.value);
                    setError('');
                  }}
                />
                <input
                  type="tel"
                  className="field-input tabular-nums"
                  placeholder={t.phonePlaceholder}
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    setError('');
                  }}
                />
              </div>
              {error && <p className="quiz-error">{error}</p>}
            </div>
          )}

          <div className="quiz-footer">
            {step > 0 ? (
              <button
                type="button"
                className="btn-secondary"
                style={{ height: 48, padding: '0 20px' }}
                onClick={() => setStep((s) => s - 1)}
              >
                <ArrowLeft size={16} strokeWidth={2.2} aria-hidden="true" />
                <span>{t.back}</span>
              </button>
            ) : (
              <span />
            )}

            {step < 3 ? (
              <button
                type="button"
                className="btn-primary"
                style={{ height: 48, padding: '0 24px', opacity: canAdvance() ? 1 : 0.5 }}
                disabled={!canAdvance()}
                onClick={() => setStep((s) => s + 1)}
              >
                <span>{t.next}</span>
                <ArrowRight size={16} strokeWidth={2.2} aria-hidden="true" />
              </button>
            ) : (
              <button type="submit" className="btn-primary" style={{ height: 48, padding: '0 24px' }}>
                <MessageCircle size={17} strokeWidth={2.2} aria-hidden="true" />
                <span>{t.finish}</span>
              </button>
            )}
          </div>
        </form>
      </div>
    </div>
  );
};
