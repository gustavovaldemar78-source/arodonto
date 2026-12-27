import React, { useEffect } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { StructurePhoto } from '../data/clinic';

interface LightboxModalProps {
  photos: StructurePhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = activeIndex !== null;
  const photo = activeIndex !== null ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onChangeIndex((activeIndex + 1) % photos.length);
      if (e.key === 'ArrowLeft') onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKey);
    };
  }, [isOpen, activeIndex, photos.length, onClose, onChangeIndex]);

  return (
    <div
      className={`lightbox-backdrop ${isOpen ? 'is-open' : ''}`}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={photo ? photo.title : 'Visualizador de fotos da estrutura'}
      aria-hidden={!isOpen}
    >
      <div className="lightbox-dialog" onClick={(e) => e.stopPropagation()}>
        {photo && (
          <>
            <img src={photo.image} alt={photo.title} className="lightbox-img" />
            <button
              type="button"
              className="lightbox-close"
              onClick={onClose}
              aria-label="Fechar foto"
            >
              <X size={20} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="lightbox-nav prev"
              onClick={() => onChangeIndex(((activeIndex ?? 0) - 1 + photos.length) % photos.length)}
              aria-label="Foto anterior"
            >
              <ChevronLeft size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <button
              type="button"
              className="lightbox-nav next"
              onClick={() => onChangeIndex(((activeIndex ?? 0) + 1) % photos.length)}
              aria-label="Próxima foto"
            >
              <ChevronRight size={22} strokeWidth={2.2} aria-hidden="true" />
            </button>

            <div className="lightbox-bar">
              <div>
                <div className="lightbox-title">{photo.title}</div>
                <div className="lightbox-caption">{photo.caption}</div>
              </div>
              <span className="service-tag tabular-nums">
                {(activeIndex ?? 0) + 1} / {photos.length}
              </span>
            </div>
          </>
        )}
      </div>
    </div>
  );
};
