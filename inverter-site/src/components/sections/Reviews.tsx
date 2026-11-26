import { Quote, Star } from 'lucide-react';
import { dict, site } from '@/lib/site';
import { RatingBadge, Section, SectionTitle, Stars } from '../ui';

/** Real Google reviews, word for word: name, 5 gold stars, "من تقييمات Google". */
export function Reviews() {
  const { items, googleUrl } = site.reviews;
  if (!items.length) return null;
  return (
    <Section id="reviews" labelledBy="reviews-title">
      <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <SectionTitle id="reviews-title">{dict.reviews.title}</SectionTitle>
        <RatingBadge />
      </div>

      <ul className="mt-8 grid gap-4 md:mt-10 md:grid-cols-3 md:gap-5">
        {items.map((review) => (
          <li key={review.author}>
            <figure className="flex h-full flex-col rounded-card border border-line bg-surface p-6 md:p-7">
              <Quote aria-hidden className="size-7 -scale-x-100 text-brand" strokeWidth={1.5} />
              <blockquote className="mt-3 flex-1 text-lg leading-relaxed whitespace-pre-line">
                <p>{review.text}</p>
              </blockquote>
              <figcaption className="mt-5 border-t border-line pt-4">
                <span className="block font-semibold">
                  <bdi>{review.author}</bdi>
                </span>
                <span className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.95rem] text-muted">
                  {review.rating ? <Stars rating={review.rating} /> : null}
                  {dict.reviews.fromGoogle}
                </span>
              </figcaption>
            </figure>
          </li>
        ))}
      </ul>

      <a href={googleUrl} target="_blank" rel="noopener" className="btn btn-line mt-8">
        <Star aria-hidden className="size-5 fill-star text-star" strokeWidth={1.5} />
        {dict.reviews.google}
      </a>
    </Section>
  );
}
