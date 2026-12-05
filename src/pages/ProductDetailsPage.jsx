import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import {
  ChevronRight,
  Minus,
  Plus,
  Ruler,
  Layers,
  CheckCircle2,
  ArrowLeft,
} from 'lucide-react';
import ImageGallery from '../components/products/ImageGallery';
import ProductGrid from '../components/products/ProductGrid';
import Button from '../components/common/Button';
import WhatsAppButton from '../components/common/WhatsAppButton';
import SectionHeading from '../components/common/SectionHeading';
import PageTransition from '../components/common/PageTransition';
import { getProductById, getRelatedProducts } from '../data/products';
import { formatINR, buildProductInquiryMessage } from '../utils/formatters';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './ProductDetailsPage.css';

export default function ProductDetailsPage() {
  const { id } = useParams();
  const product = getProductById(id);

  useDocumentTitle(
    product ? product.name : 'Piece Not Found',
    product ? product.shortDescription : 'WOODORA furniture piece details.'
  );

  const [selectedColor, setSelectedColor] = useState(
    product?.colors?.[0]?.name || ''
  );
  const [quantity, setQuantity] = useState(1);
  const [inquiryOpen, setInquiryOpen] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryError, setInquiryError] = useState('');
  const [inquirySubmitted, setInquirySubmitted] = useState(false);

  useEffect(() => {
    if (product) {
      setSelectedColor(product.colors?.[0]?.name || '');
      setQuantity(1);
      setInquiryOpen(false);
      setInquirySubmitted(false);
      setInquiryError('');
    }
  }, [product]);

  if (!product) {
    return (
      <PageTransition>
        <section className="section container product-missing">
          <span className="eyebrow">Catalogue Reference</span>
          <h1>Furniture Piece Not Found</h1>
          <p>
            The requested piece could not be located in our showroom catalogue. It may have been
            archived or renamed.
          </p>
          <Button to="/collections" variant="primary" size="md">
            <ArrowLeft size={16} />
            <span>Back to Collections</span>
          </Button>
        </section>
      </PageTransition>
    );
  }

  const related = getRelatedProducts(product, 4);
  const whatsappMessage = buildProductInquiryMessage(product, selectedColor, quantity);

  const handleInquirySubmit = (e) => {
    e.preventDefault();
    if (!inquiryName.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(inquiryEmail.trim())) {
      setInquiryError('Please enter your name and a valid email address.');
      return;
    }
    setInquiryError('');
    setInquirySubmitted(true);
  };

  return (
    <PageTransition>
      <section className="product-detail-wrap">
        <div className="container">
          {/* Breadcrumbs */}
          <nav className="breadcrumbs" aria-label="Breadcrumb">
            <Link to="/">Home</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to="/collections">Collections</Link>
            <ChevronRight size={14} aria-hidden="true" />
            <Link to={`/collections?category=${encodeURIComponent(product.category)}`}>
              {product.category}
            </Link>
            <ChevronRight size={14} aria-hidden="true" />
            <span aria-current="page">{product.name}</span>
          </nav>

          {/* Main Product Split */}
          <div className="product-detail">
            <div className="product-detail__gallery">
              <ImageGallery images={product.gallery} productName={product.name} />
            </div>

            <div className="product-detail__info">
              <span className="eyebrow">{product.category}</span>
              <h1 className="product-detail__title">{product.name}</h1>

              <div className="product-detail__price-row">
                <span className="product-detail__price">{formatINR(product.price)}</span>
                <span className="product-detail__price-note">
                  Indicative Showroom Price (Demo)
                </span>
              </div>

              <p className="product-detail__desc">{product.fullDescription}</p>

              {/* Specs */}
              <div className="product-detail__specs">
                <div className="product-spec">
                  <Layers size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <span className="product-spec__label">Materials &amp; Finish</span>
                    <p className="product-spec__value">{product.material}</p>
                  </div>
                </div>
                <div className="product-spec">
                  <Ruler size={18} className="product-spec__icon" aria-hidden="true" />
                  <div>
                    <span className="product-spec__label">Dimensions</span>
                    <p className="product-spec__value">{product.dimensions}</p>
                  </div>
                </div>
              </div>

              {/* Color Swatches */}
              <div className="product-detail__option">
                <div className="product-detail__option-head">
                  <span>Available Finish / Color</span>
                  <strong>{selectedColor}</strong>
                </div>
                <div className="swatch-row" role="radiogroup" aria-label="Select finish">
                  {product.colors.map((color) => {
                    const active = selectedColor === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        role="radio"
                        aria-checked={active}
                        onClick={() => setSelectedColor(color.name)}
                        className={`swatch-btn ${active ? 'is-selected' : ''}`}
                        title={color.name}
                      >
                        <span
                          className="swatch-btn__dot"
                          style={{ backgroundColor: color.hex }}
                        />
                        <span className="swatch-btn__label">{color.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="product-detail__option">
                <div className="product-detail__option-head">
                  <span>Inquiry Quantity</span>
                  <span className="product-detail__subtotal">
                    Est. {formatINR(product.price * quantity)}
                  </span>
                </div>
                <div className="qty-selector">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    disabled={quantity <= 1}
                    aria-label="Decrease quantity"
                    className="qty-selector__btn"
                  >
                    <Minus size={16} />
                  </button>
                  <span className="qty-selector__value" aria-live="polite">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.min(20, q + 1))}
                    disabled={quantity >= 20}
                    aria-label="Increase quantity"
                    className="qty-selector__btn"
                  >
                    <Plus size={16} />
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="product-detail__actions">
                <Button
                  variant="primary"
                  size="lg"
                  fullWidth
                  onClick={() => setInquiryOpen((prev) => !prev)}
                  aria-expanded={inquiryOpen}
                >
                  Request Showroom Inquiry
                </Button>

                <WhatsAppButton
                  message={whatsappMessage}
                  label="Inquire via WhatsApp"
                  variant="outline"
                  size="lg"
                  fullWidth
                />
              </div>

              {/* Inline Demo Inquiry Drawer */}
              {inquiryOpen && (
                <div className="product-inquiry-box">
                  <h2 className="product-inquiry-box__title">
                    Showroom Inquiry — {product.name}
                  </h2>
                  <p className="product-inquiry-box__note">
                    Demo frontend inquiry form (no data is transmitted or stored). Selected:{' '}
                    <strong>{selectedColor}</strong> × {quantity}.
                  </p>

                  {inquirySubmitted ? (
                    <div className="product-inquiry-box__success" role="status">
                      <CheckCircle2 size={18} />
                      <div>
                        <strong>Demo Inquiry Prepared</strong>
                        <p>
                          Thank you, {inquiryName}. In a live client deployment, your inquiry for{' '}
                          {quantity} × {product.name} ({selectedColor}) would be routed to the
                          showroom desk.
                        </p>
                      </div>
                    </div>
                  ) : (
                    <form onSubmit={handleInquirySubmit} className="product-inquiry-form" noValidate>
                      <div className="product-inquiry-form__field">
                        <label htmlFor="inq-name">Full Name *</label>
                        <input
                          id="inq-name"
                          type="text"
                          value={inquiryName}
                          onChange={(e) => setInquiryName(e.target.value)}
                          placeholder="Your name"
                        />
                      </div>
                      <div className="product-inquiry-form__field">
                        <label htmlFor="inq-email">Email Address *</label>
                        <input
                          id="inq-email"
                          type="email"
                          value={inquiryEmail}
                          onChange={(e) => setInquiryEmail(e.target.value)}
                          placeholder="you@example.com"
                        />
                      </div>
                      {inquiryError && (
                        <p className="product-inquiry-form__error" role="alert">
                          {inquiryError}
                        </p>
                      )}
                      <div className="product-inquiry-form__footer">
                        <Button type="submit" variant="secondary" size="md">
                          Submit Demo Inquiry
                        </Button>
                        <Link
                          to={`/contact?product=${encodeURIComponent(product.name)}`}
                          className="product-inquiry-form__link"
                        >
                          Open Full Contact Page →
                        </Link>
                      </div>
                    </form>
                  )}
                </div>
              )}

              <p className="product-detail__disclaimer">
                Note: This is a frontend showroom demonstration. Custom sizing, wood stain samples,
                and upholstery swatches are arranged through showroom consultation.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Related Products */}
      <section className="section section--beige">
        <div className="container">
          <SectionHeading
            eyebrow="Complementary Pieces"
            title="Pair With From the Collection"
            action={
              <Button to="/collections" variant="outline" size="sm">
                View All Pieces
              </Button>
            }
          />
          <ProductGrid products={related} columns={4} />
        </div>
      </section>
    </PageTransition>
  );
}
