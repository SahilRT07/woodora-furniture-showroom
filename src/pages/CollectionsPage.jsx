import { useMemo, useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import ProductGrid from '../components/products/ProductGrid';
import PageTransition from '../components/common/PageTransition';
import { products, CATEGORIES } from '../data/products';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './CollectionsPage.css';

const ALL_CATEGORIES = ['All', ...CATEGORIES];

export default function CollectionsPage() {
  useDocumentTitle(
    'Collections',
    'Browse the complete WOODORA furniture showroom catalogue across sofas, beds, dining tables, chairs, wardrobes, coffee tables, office furniture, and home decor.'
  );

  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = searchParams.get('category') || 'All';
  const validInitialCategory = ALL_CATEGORIES.includes(initialCategory) ? initialCategory : 'All';

  const [selectedCategory, setSelectedCategory] = useState(validInitialCategory);
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');

  useEffect(() => {
    const paramCat = searchParams.get('category') || 'All';
    if (ALL_CATEGORIES.includes(paramCat)) {
      setSelectedCategory(paramCat);
    } else {
      setSelectedCategory('All');
    }
  }, [searchParams]);

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
    if (category === 'All') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category }, { replace: true });
    }
  };

  const resetFilters = () => {
    setSelectedCategory('All');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    const matched = products.filter((item) => {
      const categoryOk = selectedCategory === 'All' || item.category === selectedCategory;
      if (!categoryOk) return false;

      if (!query) return true;
      return (
        item.name.toLowerCase().includes(query) ||
        item.category.toLowerCase().includes(query) ||
        item.material.toLowerCase().includes(query) ||
        item.shortDescription.toLowerCase().includes(query)
      );
    });

    const sorted = [...matched];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'newest') {
      sorted.sort((a, b) => Number(b.newArrival) - Number(a.newArrival));
    } else {
      sorted.sort(
        (a, b) =>
          Number(b.featured) - Number(a.featured) || Number(b.bestSeller) - Number(a.bestSeller)
      );
    }

    return sorted;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <PageTransition>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Showroom Catalogue</span>
          <h1 className="page-header__title">Curated Furniture Collections</h1>
          <p className="page-header__subtitle">
            Explore 20 handcrafted demo furniture pieces across eight living, bedroom, dining, and
            studio categories. All prices are listed in Indian Rupees (₹).
          </p>
        </div>
      </section>

      <section className="section collections-section">
        <div className="container">
          {/* Controls Bar */}
          <div className="collections-controls">
            <div className="collections-search">
              <Search size={17} className="collections-search__icon" aria-hidden="true" />
              <label htmlFor="product-search" className="sr-only">
                Search furniture products
              </label>
              <input
                id="product-search"
                type="search"
                placeholder="Search by piece, timber, or room..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="collections-search__input"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="collections-search__clear"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>

            <div className="collections-sort">
              <label htmlFor="product-sort" className="collections-sort__label">
                <SlidersHorizontal size={15} aria-hidden="true" />
                <span>Sort by</span>
              </label>
              <select
                id="product-sort"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="collections-sort__select"
              >
                <option value="featured">Featured Curated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="newest">New Arrivals First</option>
              </select>
            </div>
          </div>

          {/* Category Filter Chips */}
          <div className="collections-filters" role="group" aria-label="Filter by furniture category">
            {ALL_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => handleCategoryChange(category)}
                  className={`filter-chip ${active ? 'filter-chip--active' : ''}`}
                  aria-pressed={active}
                >
                  {category}
                </button>
              );
            })}
          </div>

          {/* Product Count & Active Reset */}
          <div className="collections-status">
            <p className="collections-status__count">
              Showing <strong>{filteredProducts.length}</strong> of{' '}
              <strong>{products.length}</strong> pieces
              {selectedCategory !== 'All' ? ` in ${selectedCategory}` : ''}
              {searchQuery.trim() ? ` matching “${searchQuery.trim()}”` : ''}
            </p>

            {(selectedCategory !== 'All' || searchQuery.trim() || sortBy !== 'featured') && (
              <button
                type="button"
                onClick={resetFilters}
                className="collections-status__reset"
              >
                Clear all filters
              </button>
            )}
          </div>

          {/* Product Grid */}
          <ProductGrid
            products={filteredProducts}
            columns={3}
            onResetFilters={resetFilters}
          />
        </div>
      </section>
    </PageTransition>
  );
}
