import { useState } from 'react';
import { initialReviews } from '../../data/reviews';
import AlpanaMotif from '../ui/AlpanaMotif';

function AnonymousAvatar({ dark = false }) {
  return (
    <div
      className={`w-10 h-10 rounded-full border flex items-center justify-center shrink-0 overflow-hidden ${
        dark
          ? 'bg-parchment/15 border-parchment/25 text-parchment/70'
          : 'bg-forest/10 border-forest/20 text-forest/45'
      }`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 translate-y-0.5">
        <path d="M12 12c2.76 0 5-2.24 5-5s-2.24-5-5-5-5 2.24-5 5 2.24 5 5 5zm0 2c-3.33 0-10 1.67-10 5v3h20v-3c0-3.33-6.67-5-10-5z" />
      </svg>
    </div>
  );
}

function StarRow({ rating }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={`text-base leading-none ${
            star <= rating ? 'text-mustard' : 'text-forest/20'
          }`}
        >
          ★
        </span>
      ))}
    </div>
  );
}

export default function FeedbackAndReviews() {
  const [reviews, setReviews] = useState(initialReviews);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [hoverRating, setHoverRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(e) {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedComment = comment.trim();
    if (!trimmedName || !trimmedComment) return;

    const newReview = {
      id: `rev-${Date.now()}`,
      name: trimmedName,
      area: 'Dhaka',
      product: 'Pitha Post Box',
      rating,
      comment: trimmedComment,
    };

    setReviews((prev) => [newReview, ...prev]);
    setName('');
    setRating(5);
    setHoverRating(0);
    setComment('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  }

  return (
    <>
      {/* Feedback Section */}
      <section id="feedback" className="bg-cream py-20 lg:py-24 border-b-2 border-forest/15">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-center">
            {/* Left Intro */}
            <div className="lg:col-span-5 flex flex-col gap-5">
              <div>
                <span className="bg-forest text-mustard px-3 py-1 rounded-sm text-xs font-mono font-bold uppercase tracking-widest inline-block">
                  মতামত &bull; SHARE FEEDBACK
                </span>
                <h2 className="font-serif text-3xl sm:text-5xl font-black text-forest mt-3 text-balance leading-tight">
                  How did your pitha turn out?
                </h2>
              </div>
              <p className="text-forest/80 text-base leading-relaxed">
                Tried a box recently or have a suggestion for next month&rsquo;s menu? Leave a quick note below. We read every message to keep our flour milling and packaging on point.
              </p>
              <div className="bg-parchment rounded-2xl p-4 border-2 border-forest/15 text-xs text-forest/80 flex items-center gap-3">
                <span className="text-xl">💬</span>
                <span>Honest notes help other Dhaka families pick their first kit.</span>
              </div>
            </div>

            {/* Right Form Card */}
            <div className="lg:col-span-7">
              <form
                onSubmit={handleSubmit}
                className="bg-parchment rounded-3xl p-6 sm:p-8 border-2 border-forest shadow-stamp flex flex-col gap-5"
              >
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="feedback-name"
                      className="block text-xs font-mono font-bold uppercase tracking-wider text-forest mb-2"
                    >
                      Your Name / আপনার নাম
                    </label>
                    <input
                      id="feedback-name"
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Sadia Rahman"
                      className="w-full px-4 py-3 rounded-xl bg-cream border-2 border-forest/25 focus:border-forest focus:outline-none text-sm text-forest placeholder:text-forest/40 transition-colors"
                    />
                  </div>

                  <div>
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-forest mb-2">
                      Rating / রেটিং
                    </span>
                    <div
                      className="flex items-center gap-1.5 bg-cream px-4 py-2.5 rounded-xl border-2 border-forest/25"
                      role="radiogroup"
                      aria-label="Select star rating"
                    >
                      {[1, 2, 3, 4, 5].map((star) => {
                        const active = star <= (hoverRating || rating);
                        return (
                          <button
                            key={star}
                            type="button"
                            onClick={() => setRating(star)}
                            onMouseEnter={() => setHoverRating(star)}
                            onMouseLeave={() => setHoverRating(0)}
                            aria-label={`${star} star${star > 1 ? 's' : ''}`}
                            aria-checked={rating === star}
                            role="radio"
                            className={`text-2xl leading-none transition-transform hover:scale-110 cursor-pointer ${
                              active ? 'text-mustard' : 'text-forest/20'
                            }`}
                          >
                            ★
                          </button>
                        );
                      })}
                      <span className="ml-auto text-xs font-mono font-bold text-forest/70">
                        {rating}/5
                      </span>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="feedback-comment"
                    className="block text-xs font-mono font-bold uppercase tracking-wider text-forest mb-2"
                  >
                    Feedback or Suggestion / আপনার মতামত
                  </label>
                  <textarea
                    id="feedback-comment"
                    rows={3}
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Tell us how the box was, or any pitha you want us to add next..."
                    className="w-full px-4 py-3 rounded-xl bg-cream border-2 border-forest/25 focus:border-forest focus:outline-none text-sm text-forest placeholder:text-forest/40 transition-colors resize-none"
                  />
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                  {submitted ? (
                    <span className="text-xs font-mono font-bold text-forest bg-paddy/40 px-3 py-2 rounded-lg border border-forest/20">
                      ✓ Thanks! Your review is now listed below.
                    </span>
                  ) : (
                    <span className="text-xs text-forest/65 font-mono">
                      Takes 20 seconds. No login needed.
                    </span>
                  )}

                  <button
                    type="submit"
                    className="bg-terracotta hover:bg-terracotta-deep text-parchment-light font-bold text-sm px-7 py-3.5 rounded-full border-2 border-forest shadow-stamp active:translate-x-0.5 active:translate-y-0.5 active:shadow-none transition-all cursor-pointer whitespace-nowrap"
                  >
                    Submit Feedback &rarr;
                  </button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Section */}
      <section id="reviews" className="bg-parchment py-20 lg:py-28 border-b-2 border-forest/15">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          {/* Header + Rating Summary */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-14 gap-6">
            <div>
              <span className="bg-terracotta text-parchment-light px-3 py-1 rounded-sm text-xs font-mono font-bold uppercase tracking-widest">
                ক্রেতাদের কথা &bull; CUSTOMER REVIEWS
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-black text-forest mt-3 text-balance">
                Notes from Dhaka kitchens.
              </h2>
              <p className="text-sm sm:text-base text-forest/75 mt-2 max-w-lg">
                Homemade stories and honest thoughts from families who cooked along with our winter kits.
              </p>
            </div>

            {/* Elegant Rating Summary Pill */}
            <div className="bg-cream rounded-2xl px-6 py-4 border-2 border-forest/20 shadow-sm flex items-center gap-5 w-fit">
              <div className="font-serif text-3xl sm:text-4xl font-black text-forest leading-none">
                {(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length).toFixed(1)}
                <span className="text-base font-sans font-normal text-forest/50 ml-1">/ 5</span>
              </div>
              <div className="h-9 w-px bg-forest/15" aria-hidden="true" />
              <div className="flex flex-col gap-1">
                <StarRow rating={Math.round(reviews.reduce((sum, r) => sum + r.rating, 0) / reviews.length)} />
                <span className="text-[11px] font-mono font-bold uppercase tracking-wider text-forest/65">
                  {reviews.length} Kitchen Notes
                </span>
              </div>
            </div>
          </div>

          {/* Editorial Reviews Grid: Featured Card + Secondary Cards */}
          {(() => {
            const [featuredReview, ...otherReviews] = reviews;
            return (
              <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
                {/* Featured Review Card */}
                {featuredReview && (
                  <article className="lg:col-span-5 bg-forest text-parchment rounded-3xl p-8 sm:p-10 border-2 border-forest shadow-stamp-terra relative overflow-hidden flex flex-col justify-between gap-8 transition-transform duration-300 hover:-translate-y-1">
                    {/* Restrained Bengali Alpana Watermark */}
                    <div
                      className="absolute -bottom-12 -right-12 w-52 h-52 text-parchment/10 pointer-events-none select-none"
                      aria-hidden="true"
                    >
                      <AlpanaMotif className="w-full h-full" variant="flower" />
                    </div>

                    <div className="relative z-10 space-y-5">
                      <div className="flex items-center justify-between gap-3">
                        <StarRow rating={featuredReview.rating} />
                        {featuredReview.product && (
                          <span className="text-[10px] font-mono font-bold uppercase tracking-wider bg-parchment/15 text-mustard px-2.5 py-1 rounded-sm border border-parchment/15">
                            {featuredReview.product}
                          </span>
                        )}
                      </div>

                      <div className="relative">
                        <span
                          className="font-serif text-6xl leading-none text-mustard/45 block -mb-4 select-none"
                          aria-hidden="true"
                        >
                          &ldquo;
                        </span>
                        <p className="font-serif italic text-xl sm:text-2xl text-parchment leading-relaxed">
                          {featuredReview.comment}
                        </p>
                      </div>
                    </div>

                    <div className="relative z-10 pt-5 border-t border-parchment/15 flex items-center gap-3.5">
                      <AnonymousAvatar dark />
                      <div className="min-w-0">
                        <p className="font-serif font-bold text-base text-parchment truncate">
                          {featuredReview.name}
                        </p>
                        <p className="text-xs font-mono text-parchment/65">
                          {featuredReview.area}
                        </p>
                      </div>
                    </div>
                  </article>
                )}

                {/* Smaller Secondary Review Cards */}
                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-6">
                  {otherReviews.map((rev) => (
                    <article
                      key={rev.id}
                      className="bg-cream rounded-2xl p-6 border-2 border-forest/15 shadow-sm hover:border-forest hover:-translate-y-1 hover:shadow-stamp transition-all duration-300 flex flex-col justify-between gap-5"
                    >
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <StarRow rating={rev.rating} />
                          {rev.product && (
                            <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-terracotta bg-parchment px-2 py-0.5 rounded-sm border border-forest/10 truncate max-w-[140px]">
                              {rev.product}
                            </span>
                          )}
                        </div>

                        <div>
                          <span
                            className="font-serif text-4xl leading-none text-terracotta/30 block -mb-3 select-none"
                            aria-hidden="true"
                          >
                            &ldquo;
                          </span>
                          <p className="text-sm text-forest/85 leading-relaxed">
                            {rev.comment}
                          </p>
                        </div>
                      </div>

                      <div className="pt-4 border-t border-forest/10 flex items-center gap-3">
                        <AnonymousAvatar />
                        <div className="min-w-0">
                          <p className="font-serif font-bold text-sm text-forest truncate">
                            {rev.name}
                          </p>
                          <p className="text-[11px] font-mono text-forest/60">
                            {rev.area}
                          </p>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </div>
            );
          })()}
        </div>
      </section>
    </>
  );
}
