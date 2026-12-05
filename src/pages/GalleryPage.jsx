import { useMemo, useState } from 'react';
import { Maximize2 } from 'lucide-react';
import SmartImage from '../components/common/SmartImage';
import LightboxModal from '../components/gallery/LightboxModal';
import PageTransition from '../components/common/PageTransition';
import { GALLERY_CATEGORIES, galleryItems } from '../data/gallery';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './GalleryPage.css';

export default function GalleryPage() {
  useDocumentTitle(
    'Interior Gallery',
    'Explore WOODORA interior inspiration across living rooms, bedrooms, dining spaces, and private studies.'
  );

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeIndex, setActiveIndex] = useState(-1);

  const visibleItems = useMemo(() => {
    if (selectedCategory === 'All') return galleryItems;
    return galleryItems.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  const activeItem = activeIndex >= 0 ? visibleItems[activeIndex] || null : null;

  const handleCategorySwitch = (cat) => {
    setSelectedCategory(cat);
    setActiveIndex(-1);
  };

  const handlePrev = () => {
    setActiveIndex((idx) => (idx <= 0 ? visibleItems.length - 1 : idx - 1));
  };

  const handleNext = () => {
    setActiveIndex((idx) => (idx >= visibleItems.length - 1 ? 0 : idx + 1));
  };

  return (
    <PageTransition>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Interior Lookbook</span>
          <h1 className="page-header__title">Room Inspiration Gallery</h1>
          <p className="page-header__subtitle">
            Curated residential and studio vignettes illustrating how WOODORA timber and upholstered
            pieces harmonize across light-filled interiors. Select any image to view in lightbox.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Category Tabs */}
          <div className="gallery-filters" role="group" aria-label="Filter interior gallery">
            {GALLERY_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategorySwitch(category)}
                  className={`filter-chip ${active ? 'filter-chip--active' : ''}`}
                  aria-pressed={active}
                >
                  {category}
                </button>
              );
            })}
          </div>

          <div className="gallery-grid">
            {visibleItems.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                className="gallery-card"
                aria-label={`Open ${item.title} in lightbox`}
              >
                <div className="gallery-card__media">
                  <SmartImage
                    src={item.image}
                    alt={item.title}
                    aspectRatio="4 / 3"
                    className="gallery-card__img"
                  />
                  <span className="gallery-card__zoom" aria-hidden="true">
                    <Maximize2 size={16} />
                  </span>
                </div>
                <div className="gallery-card__body">
                  <span className="gallery-card__cat">{item.category}</span>
                  <h2 className="gallery-card__title">{item.title}</h2>
                  <p className="gallery-card__desc">{item.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      <LightboxModal
        item={activeItem}
        onClose={() => setActiveIndex(-1)}
        onPrev={handlePrev}
        onNext={handleNext}
        hasMultiple={visibleItems.length > 1}
      />
    </PageTransition>
  );
}
