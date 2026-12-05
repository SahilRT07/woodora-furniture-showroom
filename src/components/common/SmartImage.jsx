import { useState, useEffect, useRef } from 'react';
import { ImageOff } from 'lucide-react';
import './SmartImage.css';

export default function SmartImage({
  src,
  alt,
  aspectRatio = '4 / 3',
  className = '',
  loading = 'eager',
  objectPosition = 'center',
}) {
  const [status, setStatus] = useState('loading');
  const imgRef = useRef(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0) {
      setStatus('loaded');
    } else {
      setStatus('loading');
    }
  }, [src]);

  return (
    <div
      className={`smart-image ${status === 'loaded' ? 'is-loaded' : ''} ${className}`}
      style={{ aspectRatio }}
    >
      {status !== 'error' ? (
        <img
          ref={imgRef}
          src={src}
          alt={alt}
          loading={loading}
          decoding="async"
          style={{ objectPosition }}
          onLoad={() => setStatus('loaded')}
          onError={() => setStatus('error')}
        />
      ) : (
        <div className="smart-image__fallback" role="img" aria-label={alt}>
          <ImageOff size={24} strokeWidth={1.5} />
          <span>WOODORA Showroom Visual</span>
        </div>
      )}
    </div>
  );
}
