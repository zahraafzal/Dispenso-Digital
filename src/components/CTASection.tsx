import { Link } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { whatsappLink } from '../config';
import Eyebrow from './home/Eyebrow';

export default function CTASection() {
  return (
    <section className="px-4 pb-24 pt-8 sm:px-6 lg:px-8">
      <div className="glass-card mx-auto max-w-5xl rounded-[2rem] px-6 py-16 text-center sm:px-12">
        <div className="flex justify-center">
          <Eyebrow>Ready to elevate your brand?</Eyebrow>
        </div>
        <h2 className="mx-auto mt-6 max-w-2xl break-words font-display text-3xl font-bold uppercase leading-[1.08] tracking-tight text-ink sm:text-5xl">
          Ready to grow your business worldwide?
        </h2>
        <p className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-slate-600">
          Connect with our team to discuss your web, mobile, design, branding, or marketing goals.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link to="/contact" className="btn btn-primary">
            Book a Consultation
          </Link>
          <a
            href={whatsappLink('Hello Dispenso Digital, I would like to discuss a project.')}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline"
          >
            <MessageCircle className="h-4 w-4" aria-hidden="true" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
