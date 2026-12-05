import { Compass, HeartHandshake, Leaf, Sparkles } from 'lucide-react';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import SmartImage from '../components/common/SmartImage';
import PageTransition from '../components/common/PageTransition';
import { brandStoryContent, aboutCraftGallery } from '../data/siteContent';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './AboutPage.css';

const values = [
  {
    icon: Leaf,
    title: 'Seasoned Natural Timber',
    description:
      'Every hardwood frame is kiln-dried to controlled moisture tolerances so joints remain stable across changing humidities.',
  },
  {
    icon: Compass,
    title: 'Architectural Proportion',
    description:
      'Our silhouettes balance seat depth, table clearance, and visual lightness so rooms feel open and composed.',
  },
  {
    icon: Sparkles,
    title: 'Tactile Hand Finishing',
    description:
      'Multi-stage sanding and low-VOC matte hardwax oils preserve the natural warmth and open pores of real wood.',
  },
  {
    icon: HeartHandshake,
    title: 'Collaborative Showroom',
    description:
      'We partner closely with homeowners, interior designers, and boutique hospitality studios from concept to placement.',
  },
];

export default function AboutPage() {
  useDocumentTitle(
    'About Us',
    'Discover WOODORA — our design philosophy, timber craftsmanship, natural upholstery materials, and showroom heritage.'
  );

  return (
    <PageTransition>
      {/* Page Header */}
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">About WOODORA</span>
          <h1 className="page-header__title">Modern Furniture, Timeless Comfort.</h1>
          <p className="page-header__subtitle">
            An editorial furniture showroom built around honest joinery, enduring materials, and
            calm architectural living.
          </p>
        </div>
      </section>

      {/* Brand Introduction & Story */}
      <section className="section">
        <div className="container about-split">
          <div className="about-split__media">
            <SmartImage
              src="https://images.unsplash.com/photo-1628744876497-eb30460be9f6?auto=format&fit=crop&w=1200&q=80"
              alt="WOODORA calm living room interior showcase"
              aspectRatio="4 / 3"
              loading="eager"
            />
          </div>

          <div className="about-split__content">
            <span className="eyebrow">Our Story</span>
            <h2 className="about-split__title">{brandStoryContent.title}</h2>
            <p className="about-split__text">
              WOODORA was conceived as an antidote to disposable, trend-driven furnishings. Our
              demo showroom model showcases how independent timber workshops and contemporary
              design houses present heirloom furniture with editorial clarity.
            </p>
            <p className="about-split__text">
              From hand-selected American walnut planks to breathable Belgian-weave linens and
              powder-coated steel subframes, every piece is designed to elevate quiet daily
              rituals — morning coffee, family dinners, and unhurried evenings.
            </p>
          </div>
        </div>
      </section>

      {/* Craftsmanship Gallery */}
      <section className="section section--beige">
        <div className="container">
          <SectionHeading
            eyebrow="Workshop & Joinery"
            title="Craftsmanship in Every Detail"
            subtitle="Traditional mortise-and-tenon joinery meets modern precision milling and hand-rubbed natural finishes."
          />

          <div className="craft-grid">
            {aboutCraftGallery.map((item) => (
              <figure key={item.title} className="craft-card">
                <SmartImage src={item.image} alt={item.title} aspectRatio="4 / 3" />
                <figcaption className="craft-card__caption">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Materials & Quality */}
      <section className="section section--white">
        <div className="container about-materials">
          <div className="about-materials__copy">
            <span className="eyebrow">Materials &amp; Quality</span>
            <h2 className="about-split__title">Selected for Touch, Weight, and Longevity.</h2>
            <p className="about-split__text">
              We pair solid teak, American walnut, and white ash with high-resilience multi-layer
              cushions, brushed brass details, and European soft-close hardware. Rather than hiding
              structure behind thick synthetic lacquers, we finish timber to invite touch.
            </p>
            <ul className="about-materials__list">
              <li>Kiln-dried solid hardwoods with book-matched tabletop grain</li>
              <li>High-rub linen, heavy bouclé, and full-grain leather options</li>
              <li>Honed natural marble tops sealed for daily dining and lounge use</li>
              <li>Clean mortise-and-tenon joinery reinforced for multi-decade service</li>
            </ul>
          </div>

          <div className="about-materials__image">
            <SmartImage
              src="https://images.unsplash.com/photo-1558942548-89bf85600e32?auto=format&fit=crop&w=1200&q=80"
              alt="Minimalist architectural interior showing natural timber and warm textures"
              aspectRatio="4 / 4"
            />
          </div>
        </div>
      </section>

      {/* Brand Values */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="What Guides Us"
            title="Our Brand Values"
            align="center"
          />

          <div className="values-grid">
            {values.map((val) => {
              const Icon = val.icon;
              return (
                <div key={val.title} className="value-card">
                  <div className="value-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="value-card__title">{val.title}</h3>
                  <p className="value-card__desc">{val.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Showroom CTA */}
      <section className="section section--dark about-cta">
        <div className="container about-cta__inner">
          <div>
            <span className="eyebrow" style={{ color: 'var(--color-gold-soft)' }}>
              Experience In Person
            </span>
            <h2 className="about-cta__title">Visit the WOODORA Showroom or Schedule a Review.</h2>
            <p className="about-cta__text">
              Explore wood samples, compare cushion firmness, or collaborate on bespoke room
              proportions with our showroom specialists.
            </p>
          </div>
          <div className="about-cta__actions">
            <Button to="/contact" variant="light" size="lg">
              Contact Showroom
            </Button>
            <Button to="/collections" variant="outline-light" size="lg">
              Browse Collections
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
