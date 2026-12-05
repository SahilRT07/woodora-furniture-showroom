import { useState } from 'react';
import { Ruler, Palette, Layers, Settings2, CheckCircle2 } from 'lucide-react';
import Button from '../components/common/Button';
import SectionHeading from '../components/common/SectionHeading';
import SmartImage from '../components/common/SmartImage';
import PageTransition from '../components/common/PageTransition';
import { customProcessSteps, customMaterials } from '../data/siteContent';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './CustomFurniturePage.css';

const possibilities = [
  {
    icon: Ruler,
    title: 'Exact Room Scaling',
    description:
      'Adjust dining table lengths, sofa L-chaise orientations, or wardrobe heights to fit niche alcoves and open-plan salons.',
  },
  {
    icon: Layers,
    title: 'Hardwood & Veneer Species',
    description:
      'Specify seasoned Indian teak, American walnut, white ash, or smoked oak finished in low-sheen natural oils.',
  },
  {
    icon: Palette,
    title: 'Tailored Upholstery',
    description:
      'Choose from heavyweight bouclé, Belgian linen, performance velvet, or full-grain saddle leather across 30+ curated tones.',
  },
  {
    icon: Settings2,
    title: 'Bespoke Internal Storage',
    description:
      'Configure wardrobes, media consoles, and study desks with concealed cable channels, cedar drawers, and brass hardware.',
  },
];

const bespokeGallery = [
  {
    title: 'Custom 10-Seater Walnut Dining Table',
    image:
      'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Floor-to-Ceiling Recessed Wardrobe',
    image:
      'https://images.unsplash.com/photo-1778313878852-1bbe70eae16b?auto=format&fit=crop&w=1000&q=80',
  },
  {
    title: 'Bespoke Study Millwork & Desk',
    image:
      'https://images.unsplash.com/photo-1772475385529-92037713a057?auto=format&fit=crop&w=1000&q=80',
  },
];

const initialForm = {
  name: '',
  email: '',
  phone: '',
  pieceType: 'Dining Table',
  preferredMaterial: 'American Walnut',
  dimensions: '',
  notes: '',
};

export default function CustomFurniturePage() {
  useDocumentTitle(
    'Custom Furniture',
    'Commission bespoke timber and upholstered furniture at WOODORA. Explore custom dimensions, wood finishes, fabrics, and our 4-step studio process.'
  );

  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submittedData, setSubmittedData] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const next = {};
    if (!form.name.trim()) next.name = 'Please enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!form.phone.trim() || form.phone.replace(/[^\d]/g, '').length < 8) {
      next.phone = 'Please enter a valid contact number.';
    }
    if (!form.notes.trim() || form.notes.trim().length < 10) {
      next.notes = 'Please share a brief description of your custom requirements (min. 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = validate();
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    setSubmittedData({ ...form });
    setForm(initialForm);
    setErrors({});
  };

  return (
    <PageTransition>
      {/* Header */}
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Bespoke Atelier</span>
          <h1 className="page-header__title">Custom Furniture, Proportioned for Your Space.</h1>
          <p className="page-header__subtitle">
            Every residence has its own architectural rhythm. Collaborate with our workshop to adapt
            WOODORA silhouettes — or commission a one-of-one solid timber centerpiece.
          </p>
        </div>
      </section>

      {/* Intro & Possibilities */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Customization Scope"
            title="What We Tailor"
            subtitle="From subtle dimension adjustments on standard catalogue pieces to complete room packages for interior architects."
          />

          <div className="possibilities-grid">
            {possibilities.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="possibility-card">
                  <div className="possibility-card__icon" aria-hidden="true">
                    <Icon size={22} strokeWidth={1.6} />
                  </div>
                  <h3 className="possibility-card__title">{item.title}</h3>
                  <p className="possibility-card__desc">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Materials & Finishes */}
      <section className="section section--beige">
        <div className="container">
          <SectionHeading
            eyebrow="Material Library"
            title="Timber, Stone &amp; Textile Finishes"
            subtitle="Curated organic palettes selected to pair effortlessly with warm plaster, limewash, and natural stone interiors."
          />

          <div className="materials-grid">
            {customMaterials.map((mat) => (
              <div key={mat.name} className="material-swatch-card">
                <div
                  className="material-swatch-card__color"
                  style={{ backgroundColor: mat.swatch }}
                  aria-hidden="true"
                />
                <div>
                  <h3 className="material-swatch-card__name">{mat.name}</h3>
                  <p className="material-swatch-card__note">{mat.note}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process Steps */}
      <section className="section section--white">
        <div className="container">
          <SectionHeading
            eyebrow="Studio Workflow"
            title="From Sketch to In-Room Placement"
            align="center"
          />

          <div className="process-grid">
            {customProcessSteps.map((step) => (
              <div key={step.step} className="process-card">
                <span className="process-card__num">{step.step}</span>
                <h3 className="process-card__title">{step.title}</h3>
                <p className="process-card__desc">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Project Inspiration Gallery */}
      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="Bespoke Commissions"
            title="Custom Project Inspiration"
          />
          <div className="bespoke-gallery">
            {bespokeGallery.map((item) => (
              <figure key={item.title} className="bespoke-gallery__card">
                <SmartImage src={item.image} alt={item.title} aspectRatio="4 / 3" />
                <figcaption className="bespoke-gallery__caption">{item.title}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      {/* Custom Inquiry Form */}
      <section className="section section--beige" id="custom-inquiry">
        <div className="container container--narrow">
          <div className="custom-form-panel">
            <div className="custom-form-panel__head">
              <span className="eyebrow">Bespoke Consultation (Demo Frontend Form)</span>
              <h2 className="custom-form-panel__title">Start a Custom Furniture Brief</h2>
              <p className="custom-form-panel__subtitle">
                Share your piece type, target dimensions, and preferred wood or upholstery finish.
                Note: This is a frontend-only demo form; submissions validate locally and are not
                sent to a server.
              </p>
            </div>

            {submittedData && (
              <div className="custom-form-success" role="status">
                <CheckCircle2 size={20} />
                <div>
                  <strong>Demo Custom Brief Validated</strong>
                  <p>
                    Thank you, {submittedData.name}. Your sample request for a custom{' '}
                    <strong>{submittedData.pieceType}</strong> in{' '}
                    <strong>{submittedData.preferredMaterial}</strong> passed client-side
                    validation. In production, this brief would be routed to a showroom specialist.
                  </p>
                </div>
              </div>
            )}

            <form className="custom-form" onSubmit={handleSubmit} noValidate>
              <div className="custom-form__row">
                <div className="custom-form__field">
                  <label htmlFor="cf-name">Full Name *</label>
                  <input
                    id="cf-name"
                    name="name"
                    type="text"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="e.g., Aarav Mehta"
                    aria-invalid={Boolean(errors.name)}
                  />
                  {errors.name && <span className="field-error">{errors.name}</span>}
                </div>

                <div className="custom-form__field">
                  <label htmlFor="cf-email">Email Address *</label>
                  <input
                    id="cf-email"
                    name="email"
                    type="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && <span className="field-error">{errors.email}</span>}
                </div>
              </div>

              <div className="custom-form__row">
                <div className="custom-form__field">
                  <label htmlFor="cf-phone">Phone / WhatsApp *</label>
                  <input
                    id="cf-phone"
                    name="phone"
                    type="tel"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+91 98XXX XXXXX"
                    aria-invalid={Boolean(errors.phone)}
                  />
                  {errors.phone && <span className="field-error">{errors.phone}</span>}
                </div>

                <div className="custom-form__field">
                  <label htmlFor="cf-piece">Furniture Category</label>
                  <select
                    id="cf-piece"
                    name="pieceType"
                    value={form.pieceType}
                    onChange={handleChange}
                  >
                    <option value="Dining Table">Dining Table</option>
                    <option value="Sofa / Sectional">Sofa / Sectional</option>
                    <option value="King / Queen Bed">King / Queen Bed</option>
                    <option value="Wardrobe Cabinetry">Wardrobe Cabinetry</option>
                    <option value="Office Desk & Shelving">Office Desk &amp; Shelving</option>
                    <option value="Full Room Package">Full Room Package</option>
                  </select>
                </div>
              </div>

              <div className="custom-form__row">
                <div className="custom-form__field">
                  <label htmlFor="cf-material">Preferred Timber / Finish</label>
                  <select
                    id="cf-material"
                    name="preferredMaterial"
                    value={form.preferredMaterial}
                    onChange={handleChange}
                  >
                    {customMaterials.map((m) => (
                      <option key={m.name} value={m.name}>
                        {m.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="custom-form__field">
                  <label htmlFor="cf-dimensions">Approximate Dimensions (Optional)</label>
                  <input
                    id="cf-dimensions"
                    name="dimensions"
                    type="text"
                    value={form.dimensions}
                    onChange={handleChange}
                    placeholder="e.g., 240 cm × 105 cm × 76 cm"
                  />
                </div>
              </div>

              <div className="custom-form__field">
                <label htmlFor="cf-notes">Project Details &amp; Design Notes *</label>
                <textarea
                  id="cf-notes"
                  name="notes"
                  rows={4}
                  value={form.notes}
                  onChange={handleChange}
                  placeholder="Describe your room layout, seating capacity, finish preferences, or target timeline..."
                  aria-invalid={Boolean(errors.notes)}
                />
                {errors.notes && <span className="field-error">{errors.notes}</span>}
              </div>

              <div className="custom-form__submit">
                <Button type="submit" variant="primary" size="lg">
                  Submit Custom Brief (Demo)
                </Button>
              </div>
            </form>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
