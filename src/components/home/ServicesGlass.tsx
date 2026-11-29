import { Link } from 'react-router-dom';
import Reveal from '../Reveal';
import { SERVICES } from '../../data/content';

export default function ServicesGlass() {
  return (
    <section id="services" className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-bold uppercase tracking-tight text-ink headline-3d-relief sm:text-5xl">
            Our services
          </h2>
        </Reveal>

        <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, index) => {
            const Icon = service.icon;
            return (
              <Reveal key={service.id} delay={index * 90} className="h-full">
                <Link
                  to={`/services#${service.id}`}
                  className="glass-card glass-card-hover group flex h-full flex-col overflow-hidden rounded-2xl"
                >
                  <div className="relative">
                    <img
                      src={service.image}
                      alt={service.imageAlt}
                      width={1000}
                      height={625}
                      loading="lazy"
                      decoding="async"
                      className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span
                      aria-hidden="true"
                      className="absolute -bottom-6 left-6 flex h-12 w-12 items-center justify-center rounded-xl border border-white bg-white text-royal shadow-[0_12px_24px_-10px_rgba(12,45,94,0.45)]"
                    >
                      <Icon className="h-6 w-6" strokeWidth={1.6} aria-hidden="true" />
                    </span>
                  </div>
                  <div className="flex flex-1 flex-col p-7 pt-10">
                    <h3 className="font-display text-lg font-bold uppercase leading-snug text-ink">{service.title}</h3>
                    <p className="mt-3 text-sm leading-relaxed text-slate-600">{service.shortDesc}</p>
                  </div>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
