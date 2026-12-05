import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import SmartImage from '../common/SmartImage';
import { formatINR } from '../../utils/formatters';
import './ProductCard.css';

export default function ProductCard({ product }) {
  return (
    <article className="product-card">
      <Link to={`/product/${product.id}`} className="product-card__media-link">
        <div className="product-card__media">
          <SmartImage
            src={product.image}
            alt={product.name}
            aspectRatio="4 / 3"
            className="product-card__img"
          />
          <div className="product-card__badges">
            {product.newArrival && (
              <span className="product-card__badge product-card__badge--new">New Arrival</span>
            )}
            {product.bestSeller && !product.newArrival && (
              <span className="product-card__badge">Best Seller</span>
            )}
          </div>
        </div>
      </Link>

      <div className="product-card__body">
        <div className="product-card__meta">
          <span className="product-card__category">{product.category}</span>
          <span className="product-card__price">{formatINR(product.price)}</span>
        </div>

        <h3 className="product-card__title">
          <Link to={`/product/${product.id}`}>{product.name}</Link>
        </h3>

        <p className="product-card__desc">{product.shortDescription}</p>

        <div className="product-card__footer">
          <div className="product-card__swatches" aria-label="Available finishes">
            {product.colors.slice(0, 3).map((color) => (
              <span
                key={color.name}
                className="product-card__swatch"
                style={{ backgroundColor: color.hex }}
                title={color.name}
              />
            ))}
          </div>

          <Link to={`/product/${product.id}`} className="product-card__cta">
            <span>View Piece</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </article>
  );
}
