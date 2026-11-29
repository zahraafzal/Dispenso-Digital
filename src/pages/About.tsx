import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';
import ImageFrame from '../components/ImageFrame';
import SectionHeading from '../components/SectionHeading';
import CTASection from '../components/CTASection';
import { ABOUT_STORY, MISSION, PROCESS_STEPS, STUDIO_PHOTOS, VISION, WHY_CHOOSE_US } from '../data/content';

export default function About() {
  return (
    <>
      <Seo
        title="About Us | Dispenso Digital"
        description="Learn about Dispenso Digital, our mission and vision, and how we help businesses with e-commerce, import, export, logistics and sourcing."
        path="/about"
      />

      <PageHero
        eyebrow="About Dispenso Digital"
        title="Creative and technical support built on clarity."
        description="Dispenso Digital is a creative and technical studio helping businesses launch websites, mobile apps, brand identities and digital marketing with dependable execution."
        image={STUDIO_PHOTOS.aboutHero}
      />

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <div className="card p-3 sm:p-4">
              <ImageFrame
                src={STUDIO_PHOTOS.aboutStory.url}
                alt={STUDIO_PHOTOS.aboutStory.alt}
                aspectClass="aspect-[4/3]"
                className="rounded-2xl"
              />
            </div>
          </Reveal>
          <Reveal delay={120} className="space-y-5 lg:col-span-6">
            <SectionHeading eyebrow="Our story" title="One partner for design, development, branding and growth" />
            {ABOUT_STORY.map((paragraph) => (
              <p key={paragraph.slice(0, 32)} className="text-base leading-relaxed text-slate-600">
                {paragraph}
              </p>
            ))}
          </Reveal>
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-6 md:grid-cols-2">
          {[MISSION, VISION].map((item, index) => {
            const Icon = item.icon;
            return (
              <Reveal key={item.title} delay={index * 120} className="h-full">
                <article className="card card-hover h-full p-8 sm:p-10">
                  <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-royal text-white shadow-[0_12px_24px_-10px_rgba(15,76,156,0.6)]">
                    <Icon className="h-6 w-6" aria-hidden="true" />
                  </span>
                  <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-ocean">
                    {index === 0 ? 'Our mission' : 'Our vision'}
                  </p>
                  <h2 className="mt-3 font-display text-2xl font-bold leading-snug text-ink sm:text-3xl">{item.title}</h2>
                  <p className="mt-4 text-base leading-relaxed text-slate-600">{item.body}</p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </section>

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Our values"
              title="How we work"
              description="Four principles guide every engagement, from the first brief to post-launch support."
            />
          </Reveal>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE_US.map((item, index) => {
              const Icon = item.icon;
              return (
                <Reveal key={item.title} delay={index * 90} className="h-full">
                  <div className="card card-hover h-full p-6">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-royal/10 text-royal">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-bold text-ink">{item.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.desc}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      <section className="bg-[#F5F8FC] px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <Reveal>
            <SectionHeading
              eyebrow="Our approach"
              title="From first call to ongoing growth"
              description="A structured four-phase process keeps scope, quality and communication clear."
            />
          </Reveal>
          <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS_STEPS.map((step, index) => (
              <Reveal key={step.step} delay={index * 90} className="h-full">
                <li className="card h-full list-none p-6">
                  <p className="font-display text-3xl font-bold text-royal/30">{step.step}</p>
                  <p className="mt-3 text-xs font-bold uppercase tracking-widest text-ocean">{step.label}</p>
                  <h3 className="mt-2 font-display text-lg font-bold leading-snug text-ink">{step.title}</h3>
                </li>
              </Reveal>
            ))}
          </ol>
          <div className="mt-10">
            <Link to="/services" className="btn btn-outline">
              Explore our services
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      <Reveal>
        <CTASection />
      </Reveal>
    </>
  );
}
