import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';
import ImageFrame from '../components/ImageFrame';
import ProcessSection from '../components/ProcessSection';
import CTASection from '../components/CTASection';
import { SERVICES, STUDIO_PHOTOS } from '../data/content';

export default function Services() {
  return (
    <>
      <Seo
        title="Our Services | Dispenso Digital"
        description="Dispenso Digital offers e-commerce solutions, import and export services, logistics and shipping, buyer and sourcing support, and web development."
        path="/services"
      />

      <PageHero
        eyebrow="What we do"
        title="End-to-end capabilities engineered for growth."
        description="From e-commerce and sourcing to import, export, shipping and web development, every service is structured around practical execution."
        image={STUDIO_PHOTOS.servicesHero}
      />

      {SERVICES.map((service, index) => {
        const Icon = service.icon;
        const reversed = index % 2 === 1;
        return (
          <section
            key={service.id}
            id={service.id}
            aria-labelledby={`${service.id}-title`}
            className={`scroll-mt-28 px-4 py-20 sm:px-6 sm:py-24 lg:px-8 ${index % 2 === 0 ? 'bg-transparent' : 'bg-white/40'}`}
          >
            <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-16">
              <Reveal className={reversed ? 'lg:order-2' : ''}>
                <div className="relative">
                  <div className="card p-3 sm:p-4">
                    <ImageFrame
                      src={service.image}
                      alt={service.imageAlt}
                      aspectClass="aspect-[4/3]"
                      className="rounded-2xl"
                    />
                  </div>
                  <span className="absolute -bottom-5 left-8 flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-royal shadow-card">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                </div>
              </Reveal>

              <Reveal delay={120} className={reversed ? 'lg:order-1' : ''}>
                <p className="text-sm font-bold text-ocean">{service.number}</p>
                <h2 id={`${service.id}-title`} className="mt-2 font-display text-3xl font-bold leading-tight text-ink sm:text-4xl">
                  {service.title}
                </h2>
                <p className="mt-5 text-base leading-relaxed text-slate-600">{service.fullDesc}</p>

                <h3 className="mt-8 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Included deliverables</h3>
                <ul className="mt-4 space-y-3">
                  {service.deliverables.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm font-medium text-ink">
                      <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  to={`/contact?service=${encodeURIComponent(service.title)}`}
                  className="btn btn-primary mt-10"
                >
                  <span>Request this service</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </Reveal>
            </div>
          </section>
        );
      })}

      <ProcessSection />

      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
