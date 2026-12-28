import { REVIEWS, SALON_INFO } from "@/data/salon";
export function ReviewsMarquee() {
  return (
    <section id="reviews" className="block-space">
      <div className="wrap">
        <h2 className="headline">
          Нам <em>доверяют</em> красоту
        </h2>
        <p className="intro">
          <a href={SALON_INFO.yandexMapsUrl}>
            {SALON_INFO.rating} · {SALON_INFO.reviewsCount} ↗
          </a>
        </p>
        <div className="tiles">
          {REVIEWS.map((r) => (
            <figure key={r.id}>
              <span>{"★".repeat(r.rating)}</span>
              <blockquote>{r.text}</blockquote>
              <figcaption>
                {r.author}
                <small>{r.service}</small>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
