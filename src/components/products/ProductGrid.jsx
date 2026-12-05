import ProductCard from './ProductCard';
import './ProductGrid.css';

export default function ProductGrid({
  products,
  columns = 3,
  emptyTitle = 'No furniture pieces matched your criteria.',
  emptyDescription = 'Try clearing your search query or selecting another category.',
  onResetFilters,
}) {
  if (!products || products.length === 0) {
    return (
      <div className="product-grid__empty">
        <h3>{emptyTitle}</h3>
        <p>{emptyDescription}</p>
        {onResetFilters && (
          <button
            type="button"
            onClick={onResetFilters}
            className="product-grid__reset-btn"
          >
            Reset Filters
          </button>
        )}
      </div>
    );
  }

  return (
    <div className={`product-grid product-grid--cols-${columns}`}>
      {products.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
    </div>
  );
}
