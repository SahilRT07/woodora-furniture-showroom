import { useState, useEffect } from 'react';
import SmartImage from '../common/SmartImage';
import './ImageGallery.css';

export default function ImageGallery({ images = [], productName }) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [productName]);

  const activeImage = images[activeIndex] || images[0];

  return (
    <div className="product-gallery">
      <div className="product-gallery__main">
        <SmartImage
          key={activeImage}
          src={activeImage}
          alt={`${productName} — view ${activeIndex + 1}`}
          aspectRatio="4 / 3"
          loading="eager"
        />
      </div>

      {images.length > 1 && (
        <div className="product-gallery__thumbs" role="list" aria-label="Product angle thumbnails">
          {images.map((imgUrl, idx) => (
            <button
              key={`${imgUrl}-${idx}`}
              type="button"
              onClick={() => setActiveIndex(idx)}
              className={`product-gallery__thumb ${
                idx === activeIndex ? 'is-active' : ''
              }`}
              aria-label={`View image ${idx + 1} of ${productName}`}
              aria-current={idx === activeIndex ? 'true' : undefined}
            >
              <SmartImage
                src={imgUrl}
                alt={`${productName} thumbnail ${idx + 1}`}
                aspectRatio="4 / 3"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
