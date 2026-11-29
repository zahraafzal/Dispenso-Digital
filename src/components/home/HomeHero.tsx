import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import HeroGlobe from './HeroGlobe';
import Eyebrow from './Eyebrow';

export default function HomeHero() {
  return (
    <section className="relative overflow-hidden px-4 pb-16 pt-32 sm:px-6 sm:pt-40 lg:px-8 lg:pb-24">
      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-14 lg:grid-cols-2 lg:gap-10">
        <div className="flex flex-col items-center text-center">
          <div className="hero-rise" style={{ animationDelay: '0ms' }}>
            <Eyebrow>Premier digital agency</Eyebrow>
          </div>
          <h1
            className="hero-rise headline-3d-relief mt-7 max-w-3xl break-words font-display text-[2.4rem] font-bold uppercase leading-[1.06] tracking-tight text-ink sm:text-6xl lg:text-[4rem]"
            style={{ animationDelay: '120ms' }}
          >
            We make global trade simple.
          </h1>
          <p
            className="hero-rise mt-7 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg"
            style={{ animationDelay: '260ms' }}
          >
            From sourcing and shipping to selling online, we handle import, export, logistics, and e-commerce for your business.
          </p>
          <div className="hero-rise mt-10 flex w-full flex-wrap justify-center gap-4" style={{ animationDelay: '400ms' }}>
            <Link to="/services" className="btn btn-primary">
              <span>Explore Services</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link to="/contact" className="btn btn-outline">
              Start Your Project
            </Link>
          </div>
        </div>

        <div className="hero-rise flex justify-center" style={{ animationDelay: '300ms' }}>
          <HeroGlobe />
        </div>
      </div>
    </section>
  );
}
