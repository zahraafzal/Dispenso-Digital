import { useSearchParams } from 'react-router-dom';
import { Mail, MessageCircle, Phone } from 'lucide-react';
import Seo from '../components/Seo';
import Reveal from '../components/Reveal';
import PageHero from '../components/PageHero';
import ImageFrame from '../components/ImageFrame';
import ContactForm from '../components/ContactForm';
import { EMAIL, PHONE_DISPLAY, PHONE_TEL, whatsappLink } from '../config';
import { GENERAL_SERVICE, SERVICE_OPTIONS, STUDIO_PHOTOS } from '../data/content';

export default function Contact() {
  const [params] = useSearchParams();
  const requested = params.get('service') ?? '';
  const initialService = SERVICE_OPTIONS.includes(requested) ? requested : GENERAL_SERVICE;

  return (
    <>
      <Seo
        title="Contact Us | Dispenso Digital"
        description="Contact Dispenso Digital for import, export, logistics, sourcing or e-commerce help. Reach us by form, email or WhatsApp."
        path="/contact"
      />

      <PageHero
        eyebrow="Start a conversation"
        title="Let’s build something extraordinary together."
        description="Share your project goals using the form below, or reach us directly by email or WhatsApp."
        image={STUDIO_PHOTOS.contactHero}
      />

      <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-7">
            <div className="card p-6 sm:p-10">
              <h2 className="font-display text-2xl font-bold text-ink sm:text-3xl">Project inquiry</h2>
              <p className="mt-2 text-sm text-slate-600">Fields marked with * are required.</p>
              <div className="mt-8">
                <ContactForm key={initialService} initialService={initialService} />
              </div>
            </div>
          </Reveal>

          <Reveal delay={120} className="space-y-6 lg:col-span-5">
            <div className="card overflow-hidden p-4 sm:p-5">
              <ImageFrame
                src={STUDIO_PHOTOS.contactStudio.url}
                alt={STUDIO_PHOTOS.contactStudio.alt}
                aspectClass="aspect-[16/10]"
                className="rounded-2xl"
              />
              <div className="px-1 pb-2 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-ocean">Direct channels</p>
                <h2 className="mt-2 font-display text-2xl font-bold text-ink">Contact Dispenso Digital</h2>

                <ul className="mt-6 space-y-4">
                  <li className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-[#F5F8FC] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-royal shadow-sm">
                      <Mail className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Email</p>
                      <a href={`mailto:${EMAIL}`} className="break-all text-sm font-bold text-ink hover:text-royal">
                        {EMAIL}
                      </a>
                    </div>
                  </li>
                  <li className="flex items-start gap-4 rounded-2xl border border-navy/10 bg-[#F5F8FC] p-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-royal shadow-sm">
                      <Phone className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Phone &amp; WhatsApp</p>
                      <a href={`tel:${PHONE_TEL}`} className="text-sm font-bold text-ink hover:text-royal">
                        {PHONE_DISPLAY}
                      </a>
                    </div>
                  </li>
                </ul>

                <a
                  href={whatsappLink('Hello Dispenso Digital, I would like to inquire about your digital services.')}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-primary mt-6 w-full"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Start a WhatsApp chat</span>
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
