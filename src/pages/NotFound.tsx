import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';

export default function NotFound() {
  return (
    <>
      <Seo
        title="Page Not Found | Dispenso Digital"
        description="The page you are looking for could not be found on Dispenso Digital."
        path="/404"
        noindex
      />
      <section className="relative flex min-h-[80vh] items-center px-4 pb-20 pt-32 sm:px-6">
        <div className="relative mx-auto max-w-2xl text-center">
          <p className="text-xs font-extrabold uppercase tracking-[0.24em] text-royal">Error 404</p>
          <h1 className="mt-4 font-display text-4xl font-bold uppercase tracking-tight text-ink headline-3d-relief sm:text-5xl">Page not found</h1>
          <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">
            The page you are looking for may have moved. Let’s get you back on track.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/" className="btn btn-primary">
              <span>Back to home</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-ghost-light">
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
