import Eyebrow from './home/Eyebrow';

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  image?: { url: string; alt: string };
}

export default function PageHero({ eyebrow, title, description, image }: PageHeroProps) {
  const text = (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h1 className="mt-6 max-w-4xl break-words font-display text-4xl font-bold uppercase leading-[1.04] tracking-tight text-ink headline-3d-relief sm:text-5xl lg:text-6xl">
        {title}
      </h1>
      <p className="mt-6 max-w-2xl text-base leading-relaxed text-slate-600 sm:text-lg">{description}</p>
    </div>
  );

  return (
    <section className="relative px-4 pb-16 pt-32 sm:px-6 sm:pb-20 sm:pt-40 lg:px-8">
      {image ? (
        <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">{text}</div>
          <div className="lg:col-span-5">
            {/* Tilted 3D frame on lg; flat on smaller screens. */}
            <div className="rounded-3xl lg:shadow-[0_44px_60px_-28px_rgba(12,45,94,0.5)] lg:[transform:perspective(1000px)_rotateY(-8deg)_rotateX(3deg)]">
              <figure className="glass-card rounded-3xl p-3 sm:p-4">
                <img
                  src={image.url}
                  alt={image.alt}
                  width={1200}
                  height={900}
                  fetchPriority="high"
                  decoding="async"
                  className="aspect-[4/3] w-full rounded-2xl object-cover"
                />
              </figure>
            </div>
          </div>
        </div>
      ) : (
        <div className="mx-auto max-w-7xl">{text}</div>
      )}
    </section>
  );
}
