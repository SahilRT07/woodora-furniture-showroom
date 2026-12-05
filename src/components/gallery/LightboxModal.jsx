import { useEffect } from 'react';
import { X, ChevronLeft, ChevronRight } from 'lucide-react';
import './LightboxModal.css';

export default function LightboxModal({ item, onClose, onPrev, onNext, hasMultiple }) {
  useEffect(() => {
    if (!item) return undefined;

    const handleKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft' && hasMultiple) onPrev();
      if (e.key === 'ArrowRight' && hasMultiple) onNext();
    };

    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [item, onClose, onPrev, onNext, hasMultiple]);

  if (!item) return null;

  return (
    <div
      className="lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.title}
      onClick={onClose}
    >
      <div className="lightbox__dialog" onClick={(e) => e.stopPropagation()}>
        <button
          type="button"
          className="lightbox__close"
          onClick={onClose}
          aria-label="Close lightbox"
        >
          <X size={22} />
        </button>

        {hasMultiple && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--prev"
            onClick={onPrev}
            aria-label="Previous interior photograph"
          >
            <ChevronLeft size={24} />
          </button>
        )}

        <figure className="lightbox__figure">
          <img src={item.image} alt={item.title} className="lightbox__image" />
          <figcaption className="lightbox__caption">
            <span className="lightbox__meta">
              {item.category} • {item.location}
            </span>
            <h3 className="lightbox__title">{item.title}</h3>
            <p className="lightbox__desc">{item.description}</p>
          </figcaption>
        </figure>

        {hasMultiple && (
          <button
            type="button"
            className="lightbox__nav lightbox__nav--next"
            onClick={onNext}
            aria-label="Next interior photograph"
          >
            <ChevronRight size={24} />
          </button>
        )}
      </div>
    </div>
  );
}
