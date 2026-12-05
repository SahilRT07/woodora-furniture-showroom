import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trees, Hammer, SlidersHorizontal, ShieldCheck, ArrowRight } from 'lucide-react';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import SmartImage from '../components/common/SmartImage';
import CategoryCard from '../components/home/CategoryCard';
import ProductGrid from '../components/products/ProductGrid';
import Newsletter from '../components/home/Newsletter';
import PageTransition from '../components/common/PageTransition';
import { products } from '../data/products';
import { featuredCategories } from '../data/categories';
import {
  heroContent,
  brandStoryContent,
  whyChooseUsItems,
  roomInspirations,
  demoTestimonials,
} from '../data/siteContent';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './HomePage.css';

const pillarIcons = {
  materials: Trees,
  craftsmanship: Hammer,
  customization: SlidersHorizontal,
  quality: ShieldCheck,
};

export default function HomePage() {
  useDocumentTitle(
    '',
    'WOODORA — Modern furniture, timeless comfort. Explore handcrafted sofas, solid walnut dining tables, bedroom suites, and custom interiors.'
  );

  const bestSellers = products.filter((p) => p.bestSeller).slice(0, 6);
  const newArrivals = products.filter((p) => p.newArrival).slice(0, 4);

  return (
    <PageTransition>
      {/* 1. Hero Section */}
      <section className="hero" aria-label="WOODORA Showroom Introduction">
        <div className="hero__media">
          <img
            src={heroContent.image}
            alt={heroContent.imageAlt}
            className="hero__image"
            loading="eager"
          />
          <div className="hero__overlay" aria-hidden="true" />
        </div>

        <div className="container hero__content">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
            className="hero__inner"
          >
            <span className="hero__eyebrow">{heroContent.eyebrow}</span>
            <h1 className="hero__title">{heroContent.headline}</h1>
            <p className="hero__subtitle">{heroContent.subheadline}</p>
            <div className="hero__actions">
              <Button to="/collections" variant="light" size="lg">
                Explore Collection
              </Button>
              <Button to="/contact" variant="outline-light" size="lg">
                Contact Showroom
              </Button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Featured Categories */}
      <section className="section" aria-labelledby="categories-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Curated Spaces"
            title="Furniture by Category"
            subtitle="Thoughtfully proportioned pieces spanning living salons, dining halls, serene bedrooms, and private studies."
            action={
              <Button to="/collections" variant="outline" size="sm">
                View Full Catalogue
              </Button>
            }
          />

          <div className="home-categories">
            {featuredCategories.map((cat) => (
              <CategoryCard key={cat.name} category={cat} />
            ))}
          </div>
        </div>
      </section>

      {/* 3. Best-Selling Products */}
      <section className="section section--beige" aria-labelledby="bestsellers-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Showroom Favorites"
            title="Best-Selling Silhouettes"
            subtitle="Our most specified designs across private residences and interior architecture studios."
            action={
              <Button to="/collections" variant="outline" size="sm">
                Explore All 20 Pieces
              </Button>
            }
          />
          <ProductGrid products={bestSellers} columns={3} />
        </div>
      </section>

      {/* 4. New Arrivals */}
      <section className="section" aria-labelledby="arrivals-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Latest Releases"
            title="New Arrivals"
            subtitle="Freshly introduced forms in fluted teak, honed stone, and heavyweight bouclé."
          />
          <ProductGrid products={newArrivals} columns={4} />
        </div>
      </section>

      {/* 5. Brand Story Section */}
      <section className="section section--white" aria-labelledby="story-heading">
        <div className="container story-grid">
          <div className="story-grid__media">
            <SmartImage
              src={brandStoryContent.image}
              alt={brandStoryContent.imageAlt}
              aspectRatio="4 / 5"
            />
          </div>
          <div className="story-grid__body">
            <span className="eyebrow">{brandStoryContent.eyebrow}</span>
            <h2 id="story-heading" className="story-grid__title">
              {brandStoryContent.title}
            </h2>
            {brandStoryContent.paragraphs.map((text) => (
              <p key={text} className="story-grid__text">
                {text}
              </p>
            ))}
            <div className="story-grid__actions">
              <Button to="/about" variant="primary" size="md">
                Read Our Story
              </Button>
              <Button to="/custom-furniture" variant="outline" size="md">
                Bespoke Workshop
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* 6. Room Inspiration Showcase */}
      <section className="section" aria-labelledby="inspiration-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Interior Styling"
            title="Room Inspiration"
            subtitle="See how WOODORA pieces converse with natural daylight, plaster walls, and tactile rugs."
            action={
              <Button to="/gallery" variant="outline" size="sm">
                Open Gallery
              </Button>
            }
          />

          <div className="inspiration-grid">
            {roomInspirations.map((room) => (
              <Link
                key={room.title}
                to={`/collections?category=${encodeURIComponent(room.category)}`}
                className="inspiration-card"
              >
                <div className="inspiration-card__media">
                  <SmartImage
                    src={room.image}
                    alt={room.title}
                    aspectRatio="16 / 11"
                    className="inspiration-card__img"
                  />
                </div>
                <div className="inspiration-card__body">
                  <h3 className="inspiration-card__title">{room.title}</h3>
                  <p className="inspiration-card__caption">{room.caption}</p>
                  <span className="inspiration-card__link">
                    Shop {room.category} <ArrowRight size={14} />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Why Choose Us */}
      <section className="section section--beige" aria-labelledby="pillars-heading">
        <div className="container">
          <SectionHeading
            eyebrow="The WOODORA Standard"
            title="Why Discerning Spaces Choose Us"
            align="center"
          />

          <div className="pillars-grid">
            {whyChooseUsItems.map((pillar) => {
              const Icon = pillarIcons[pillar.key] || Trees;
              return (
                <div key={pillar.title} className="pillar-card">
                  <div className="pillar-card__icon" aria-hidden="true">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>
                  <h3 className="pillar-card__title">{pillar.title}</h3>
                  <p className="pillar-card__desc">{pillar.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. Promotional Bespoke Banner */}
      <section className="promo-banner" aria-labelledby="promo-heading">
        <div className="container promo-banner__inner">
          <div className="promo-banner__copy">
            <span className="eyebrow promo-banner__eyebrow">Bespoke Atelier Service</span>
            <h2 id="promo-heading" className="promo-banner__title">
              Tailored dimensions &amp; curated timber finishes for your residence.
            </h2>
            <p className="promo-banner__text">
              Collaborate with our showroom specialists on custom dining lengths, modular wardrobes,
              and upholstery palettes matched to your interior scheme.
            </p>
          </div>
          <div className="promo-banner__actions">
            <Button to="/custom-furniture" variant="light" size="lg">
              Request Custom Quote
            </Button>
            <Button to="/contact" variant="outline-light" size="lg">
              Book Consultation
            </Button>
          </div>
        </div>
      </section>

      {/* 9. Customer Testimonials (Clearly labeled Demo Showcase) */}
      <section className="section" aria-labelledby="testimonials-heading">
        <div className="container">
          <SectionHeading
            eyebrow="Demo Showcase Impressions"
            title="Showroom Voices & Perspectives"
            subtitle="Illustrative placeholder testimonials demonstrating how client and interior designer impressions appear in a live showroom."
            align="center"
          />

          <div className="testimonials-grid">
            {demoTestimonials.map((item) => (
              <blockquote key={item.author} className="testimonial-card">
                <p className="testimonial-card__quote">{item.quote}</p>
                <div className="testimonial-card__footer">
                  <strong>{item.author}</strong>
                  <span>{item.role}</span>
                </div>
              </blockquote>
            ))}
          </div>
        </div>
      </section>

      {/* 10. Newsletter UI (Demo only) */}
      <Newsletter />
    </PageTransition>
  );
}
