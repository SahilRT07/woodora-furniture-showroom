import Button from '../components/common/Button';
import PageTransition from '../components/common/PageTransition';
import { useDocumentTitle } from '../utils/useDocumentTitle';
import './NotFoundPage.css';

export default function NotFoundPage() {
  useDocumentTitle('Page Not Found', 'The requested WOODORA showroom page could not be found.');

  return (
    <PageTransition>
      <section className="section not-found">
        <div className="container not-found__inner">
          <span className="not-found__code">404</span>
          <span className="eyebrow">Room Not Found</span>
          <h1 className="not-found__title">This page seems to have been rearranged.</h1>
          <p className="not-found__desc">
            The link you followed may be outdated or mistyped. Return to our showroom foyer or
            explore our full furniture collection.
          </p>
          <div className="not-found__actions">
            <Button to="/" variant="primary" size="lg">
              Return Home
            </Button>
            <Button to="/collections" variant="outline" size="lg">
              Explore Collection
            </Button>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}
