import { Link } from 'react-router-dom';
import { ArrowRight, MessageCircle } from 'lucide-react';
import Reveal from '../Reveal';
import { whatsappLink } from '../../config';
import { STUDIO_PHOTOS } from '../../data/content';

export default function FinalCtaGlass() {
  return (
    <section className="px-4 pb-24 pt-8 sm:px-6 sm:pb-32 lg:px-8">
      <Reveal className="mx-auto max-w-5xl">
        <div className="relative isolate overflow-hidden rounded-[2rem] border border-white/80 px-6 py-16 text-center shadow-[0_30px_60px_-30px_rgba(12,45,94,0.45)] sm:px-14 sm:py-20">
          <img
            src={STUDIO_PHOTOS.ctaTeam.url}
            alt=""
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 -z-10 h-full w-full object-cover"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-white/85 backdrop-blur-[2px]" />
          <h2 className="mx-auto max-w-3xl break-words font-display text-3xl font-bold uppercase leading-[1.05] tracking-tight text-ink headline-3d-relief sm:text-5xl">
            Have a project in mind? Let’s talk.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
            Tell us about your website, app, brand or marketing goals, and we will map out a clear next step.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link to="/contact" className="btn btn-primary">
              <span>Start Your Project</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <a
              href={whatsappLink('Hello Dispenso Digital, I would like to discuss a project.')}
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-outline"
            >
              <MessageCircle className="h-4 w-4" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
