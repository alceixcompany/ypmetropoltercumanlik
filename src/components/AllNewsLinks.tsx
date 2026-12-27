import Link from 'next/link';
import type { Haber } from '@/app/haberler/[slug]/NewsDetailClient';
import { createNewsSlug } from '@/lib/news-server';

// SEO: liste sayfası ilk 8 yazıyı gösteriyor, kalanlar yalnız düğmeyle açılıyordu; Google bu yüzden
// diğer yazılara link bulamıyordu. Tüm yazıların linki sunucuda, ilk HTML'de verilir (ALCEIX).
export default function AllNewsLinks({ news }: { news: readonly Haber[] }) {
  if (!news.length) return null;
  return (
    <section className="lale-light-section px-5 pb-24 pt-4">
      <div className="relative mx-auto max-w-5xl">
        <h2 className="font-serif text-2xl text-[var(--dream-dark)] sm:text-3xl">Tüm yazılar</h2>
        <ul className="mt-6 grid gap-x-10 gap-y-3 md:grid-cols-2">
          {news.map((h) => (
            <li key={h.id}>
              <Link href={`/haberler/${createNewsSlug(h.title)}`} className="text-sm leading-6 text-[var(--dream-text)] underline-offset-4 hover:text-[var(--lale-gold)] hover:underline">{h.title}</Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
