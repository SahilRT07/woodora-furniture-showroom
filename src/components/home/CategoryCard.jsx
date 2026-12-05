import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import SmartImage from '../common/SmartImage';
import './CategoryCard.css';

export default function CategoryCard({ category }) {
  return (
    <Link
      to={`/collections?category=${encodeURIComponent(category.name)}`}
      className="category-card"
    >
      <div className="category-card__media">
        <SmartImage
          src={category.image}
          alt={`${category.name} furniture collection`}
          aspectRatio="4 / 5"
          className="category-card__img"
        />
        <div className="category-card__scrim" aria-hidden="true" />
      </div>

      <div className="category-card__content">
        <h3 className="category-card__title">{category.name}</h3>
        <p className="category-card__subtitle">{category.subtitle}</p>
        <span className="category-card__link">
          <span>Explore</span>
          <ArrowRight size={14} />
        </span>
      </div>
    </Link>
  );
}
