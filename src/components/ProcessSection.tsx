import { useState, type KeyboardEvent } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../data/content';
import SectionHeading from './SectionHeading';

export default function ProcessSection() {
  const [active, setActive] = useState(0);
  const count = PROCESS_STEPS.length;
  const step = PROCESS_STEPS[active];

  const focusTab = (index: number) => {
    setActive(index);
    document.getElementById(`process-tab-${index}`)?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === 'ArrowRight') {
      event.preventDefault();
      focusTab((active + 1) % count);
    }
    if (event.key === 'ArrowLeft') {
      event.preventDefault();
      focusTab((active - 1 + count) % count);
    }
  };

  return (
    <section id="process" className="bg-transparent px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="How we deliver"
          title="Our process"
          description="Four clear phases, from the first conversation to ongoing growth."
        />

        <div
          role="tablist"
          aria-label="Process phases"
          onKeyDown={onKeyDown}
          className="mt-10 grid grid-cols-2 gap-2 rounded-3xl border border-white bg-white p-2 shadow-card lg:grid-cols-4 lg:rounded-full"
        >
          {PROCESS_STEPS.map((item, index) => {
            const selected = index === active;
            return (
              <button
                key={item.step}
                id={`process-tab-${index}`}
                type="button"
                role="tab"
                aria-selected={selected}
                aria-controls="process-panel"
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(index)}
                className={`rounded-2xl px-4 py-3 text-xs font-bold uppercase tracking-wider transition-all duration-300 sm:text-sm lg:rounded-full ${
                  selected ? 'bg-gradient-to-br from-[#1E78CC] to-royal text-white shadow-[0_12px_24px_-10px_rgba(15,76,156,0.6)]' : 'text-slate-600 hover:bg-ocean/5 hover:text-royal'
                }`}
              >
                <span className="mr-1.5 opacity-75">{item.step}.</span>
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>

        <div id="process-panel" role="tabpanel" aria-labelledby={`process-tab-${active}`} className="card mt-6 p-6 sm:p-10">
          <div className="grid items-start gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <p className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-ocean">
                <span>Phase {step.step}</span>
                <span aria-hidden="true">•</span>
                <span>{step.label}</span>
              </p>
              <h3 className="font-display text-2xl font-bold text-ink sm:text-3xl">{step.title}</h3>
              <p className="text-base leading-relaxed text-slate-600">{step.summary}</p>
            </div>
            <div className="rounded-2xl border border-ocean/15 bg-ocean/[0.03] p-6 lg:col-span-5">
              <p className="text-xs font-bold uppercase tracking-widest text-slate-500">Key stage deliverables</p>
              <ul className="mt-4 space-y-3">
                {step.outputs.map((output) => (
                  <li key={output} className="flex items-start gap-3 text-sm font-semibold text-ink">
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                    <span>{output}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
