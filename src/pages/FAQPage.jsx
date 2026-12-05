import FAQAccordion from '../components/common/FAQAccordion';
import Button from '../components/common/Button';
import PageTransition from '../components/common/PageTransition';
import { faqCategories } from '../data/faq';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './FAQPage.css';

export default function FAQPage() {
  useDocumentTitle(
    'FAQ',
    'Frequently asked questions on WOODORA furniture delivery, customization, solid wood care, warranty, returns, and demo payment guidelines.'
  );

  return (
    <PageTransition>
      <section className="page-header">
        <div className="container">
          <span className="eyebrow">Client Guidance</span>
          <h1 className="page-header__title">Frequently Asked Questions</h1>
          <p className="page-header__subtitle">
            Everything you need to know about showroom timelines, custom dimensions, solid wood
            care, warranty terms, and demo capabilities.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container faq-layout">
          <aside className="faq-sidebar">
            <h2 className="faq-sidebar__title">Topics</h2>
            <ul className="faq-sidebar__links">
              {faqCategories.map((group) => (
                <li key={group.id}>
                  <a href={`#${group.id}`}>{group.category}</a>
                </li>
              ))}
            </ul>
          </aside>

          <div className="faq-content">
            {faqCategories.map((group) => (
              <div key={group.id} id={group.id} className="faq-group">
                <h2 className="faq-group__title">{group.category}</h2>
                <FAQAccordion items={group.items} defaultOpenIndex={0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--beige">
        <div className="container faq-cta">
          <div>
            <span className="eyebrow">Still Have Questions?</span>
            <h2 className="faq-cta__title">Speak directly with our showroom team.</h2>
            <p className="faq-cta__text">
              Whether you need stair clearance advice or bespoke timber stain samples, we are ready
              to assist.
            </p>
          </div>
          <Button to="/contact" variant="primary" size="lg">
            Contact Showroom
          </Button>
        </div>
      </section>
    </PageTransition>
  );
}
