import { useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import { PROCESS_STEPS } from '../../data/content';
import Reveal from '../Reveal';

export default function ProcessTabs() {
  const [active, setActive] = useState(0);
  const step = PROCESS_STEPS[active];

  return (
    <section className="px-4 py-20 sm:px-6 sm:py-28 lg:px-8">
      <div className="mx-auto max-w-5xl">
        <Reveal>
          <h2 className="text-center font-display text-4xl font-bold uppercase tracking-tight text-ink headline-3d-relief sm:text-5xl">
            Our process
          </h2>
        </Reveal>

        <Reveal delay={100}>
          <div
            role="tablist"
            aria-label="Process phases"
            className="mt-12 grid grid-cols-2 gap-2 rounded-3xl border border-white/80 bg-white/60 p-2 shadow-card backdrop-blur-md lg:grid-cols-4 lg:rounded-full"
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
                  className={`min-h-11 rounded-2xl px-3 py-3 font-display text-xs font-bold uppercase tracking-[0.14em] transition-all duration-300 sm:text-sm lg:rounded-full ${
                    selected
                      ? 'bg-gradient-to-br from-[#1E78CC] via-[#1466B5] to-[#0F4C9C] text-white shadow-[0_0_26px_rgba(20,102,181,0.6)]'
                      : 'text-ink/70 hover:bg-white hover:text-royal'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        </Reveal>

        <div id="process-panel" role="tabpanel" aria-labelledby={`process-tab-${active}`} className="glass-card mt-8 rounded-3xl p-7 sm:p-10">
          <p className="text-xs font-extrabold uppercase tracking-[0.2em] text-royal">Step {step.step}</p>
          <h3 className="mt-3 font-display text-2xl font-bold uppercase leading-tight text-ink sm:text-3xl">{step.title}</h3>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-600">{step.summary}</p>
          <ul className="mt-8 grid gap-3 sm:grid-cols-3">
            {step.outputs.map((output) => (
              <li
                key={output}
                className="flex items-start gap-3 rounded-2xl border border-royal/10 bg-white/70 p-4 text-sm font-semibold text-ink"
              >
                <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-royal" aria-hidden="true" />
                <span>{output}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
