import { Link } from 'react-router-dom';
import BrandLogo from './BrandLogo';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../config';
import { NAV_LINKS, SERVICES } from '../data/content';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-white/80 bg-white/55 text-ink backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-12">
          <div className="space-y-5 lg:col-span-4">
            <BrandLogo height={52} />
            <p className="max-w-sm text-sm leading-relaxed text-slate-600">
              Websites, mobile apps, brand identities and digital marketing for brands that value clarity.
            </p>
          </div>

          <div className="lg:col-span-2">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">Navigation</h2>
            <ul className="mt-5 space-y-3">
              {NAV_LINKS.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="inline-flex min-h-11 items-center text-sm text-slate-700 transition-colors hover:text-royal">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">Services</h2>
            <ul className="mt-5 space-y-3">
              {SERVICES.map((service) => (
                <li key={service.id}>
                  <Link
                    to={`/services#${service.id}`}
                    className="inline-flex min-h-11 items-center text-sm text-slate-700 transition-colors hover:text-royal"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3">
            <h2 className="text-xs font-extrabold uppercase tracking-[0.22em] text-royal">Contact</h2>
            <ul className="mt-5 space-y-3 text-sm text-slate-700">
              <li>
                <a href={`mailto:${EMAIL}`} className="inline-flex min-h-11 items-center break-all transition-colors hover:text-royal">
                  {EMAIL}
                </a>
              </li>
              <li>
                <a href={`tel:${PHONE_TEL}`} className="inline-flex min-h-11 items-center transition-colors hover:text-royal">
                  {PHONE_DISPLAY}
                </a>
              </li>
              <li>
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-11 items-center transition-colors hover:text-royal"
                >
                  WhatsApp chat
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 border-t border-royal/10 pt-8 text-sm text-slate-500">
          <p>© {year} Dispenso Digital. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
