import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Reveal from '../Reveal';
import Eyebrow from './Eyebrow';
import { ABOUT_STORY, STUDIO_PHOTOS } from '../../data/content';

export default function AboutGlass() {
  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <Reveal className="mx-auto max-w-6xl">
        <div className="glass-card grid gap-10 rounded-[2rem] p-6 sm:p-10 lg:grid-cols-12 lg:items-center lg:gap-12">
          <img
            src={STUDIO_PHOTOS.aboutTeam.url}
            alt={STUDIO_PHOTOS.aboutTeam.alt}
            width={1200}
            height={800}
            loading="lazy"
            decoding="async"
            className="aspect-[4/3] w-full rounded-2xl object-cover lg:col-span-5"
          />
          <div className="lg:col-span-7">
            <Eyebrow>Who we are</Eyebrow>
            <h2 className="mt-6 font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight text-ink sm:text-4xl">
              About Dispenso Digital
            </h2>
            <p className="mt-5 text-base leading-relaxed text-slate-600 sm:text-lg">{ABOUT_STORY[0]}</p>
            <div className="mt-8">
              <Link to="/about" className="btn btn-primary">
                <span>More about us</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
