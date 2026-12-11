import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { setRequestLocale } from 'next-intl/server';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import { routing } from '@/i18n/routing';
import { itineraries, itineraryLabels, itinerarySlugs } from '@/lib/itineraries';
import { visitorGuide } from '@/lib/visitorGuide';

const base = 'https://www.oceanariumrosarioislands.com';
type Props = { params: Promise<{ locale: string; slug: string }> };

function resolveItinerary(locale: string, slug: string) {
  if (!routing.locales.some(value => value === locale)) notFound();
  const key = itinerarySlugs.find(value => value === slug);
  if (!key) notFound();
  const language = locale as keyof typeof itineraryLabels;

  return { language, itinerary: itineraries[key] };
}

function itineraryUrl(locale: string, slug: string) {
  return `${base}/${locale}/itineraries/${slug}`;
}

export function generateStaticParams() {
  return routing.locales.flatMap(locale => itinerarySlugs.map(slug => ({ locale, slug })));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale, slug } = await params;
  const { language, itinerary } = resolveItinerary(locale, slug);
  const { title, summary } = itinerary.copy[language];
  const canonical = itineraryUrl(locale, slug);
  return {
    title,
    description: summary,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(routing.locales.map(lang => [lang, itineraryUrl(lang, slug)])),
        'x-default': itineraryUrl(routing.defaultLocale, slug),
      },
    },
  };
}

export default async function ItineraryPage({ params }: Props) {
  const { locale, slug } = await params;
  const { language, itinerary } = resolveItinerary(locale, slug);
  setRequestLocale(locale);
  const copy = itinerary.copy[language];
  const labels = itineraryLabels[language];

  return (
    <>
      <Header />
      <main className="max-w-5xl mx-auto px-4 pt-28 pb-16 space-y-8">
        <a href={`/${locale}#nearby`} className="underline">{labels.home}</a>
        <header className="space-y-4">
          <h1 className="font-display text-4xl sm:text-5xl font-semibold">{copy.title}</h1>
          <p className="text-lg">{copy.summary}</p>
        </header>
        <section className="rounded-2xl p-6 space-y-2" style={{ background: 'var(--bg-secondary)' }}>
          <h2 className="font-display text-2xl font-semibold">{labels.plan}</h2>
          <p>{copy.planning}</p>
        </section>
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold">{labels.stops}</h2>
          <ol className="space-y-5 list-decimal pl-7">
            {itinerary.stops.map((stop, index) => {
              const place = visitorGuide(stop, language);
              return (
                <li key={stop} className="rounded-2xl p-5 space-y-3" style={{ background: 'var(--bg-secondary)' }}>
                  <a href={`/${locale}/nearby/${stop}`} className="block space-y-3">
                    <img src={place.image} alt={place.c.caption} className="w-full h-44 sm:h-64 rounded-xl object-cover" loading="lazy" />
                    <h3 className="font-display text-xl font-semibold underline">{place.c.title}</h3>
                  </a>
                  <p>{copy.steps[index]}</p>
                  <a href={place.map} className="inline-block underline">{labels.map} · {place.c.title} ↗</a>
                </li>
              );
            })}
          </ol>
        </section>
        <section className="space-y-2">
          <h2 className="font-display text-2xl font-semibold">{labels.sources}</h2>
          <ul className="space-y-2">
            {itinerary.sources.map(source => <li key={source.url}><a className="underline" href={source.url}>{source.name} ↗</a></li>)}
          </ul>
        </section>
      </main>
      <Footer />
    </>
  );
}
