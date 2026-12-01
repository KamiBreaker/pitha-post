import { useState } from 'react';
import { initialReviews } from '../../data/reviews';

function AnonymousAvatar() {
  return (
    <div
      className="w-10 h-10 rounded-full bg-forest/10 border border-forest/20 flex items-center justify-center shrink-0 overflow-hidden text-forest/45"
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
      <section id="reviews" className="bg-parchment py-20 lg:py-24 border-b-2 border-forest/15">
        <div className="max-w-editorial mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4">
            <div>
              <span className="bg-terracotta text-parchment-light px-3 py-1 rounded-sm text-xs font-mono font-bold uppercase tracking-widest">
                ক্রেতাদের কথা &bull; CUSTOMER REVIEWS
              </span>
              <h2 className="font-serif text-3xl sm:text-5xl font-black text-forest mt-3 text-balance">
                Notes from Dhaka kitchens.
              </h2>
            </div>
            <p className="text-sm text-forest/70 max-w-sm">
              What families across Dhaka had to say after making their weekend batches.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {reviews.map((rev) => (
              <article
                key={rev.id}
                className="bg-cream rounded-2xl p-6 border-2 border-forest/20 shadow-sm flex flex-col justify-between gap-5"
              >
                <div className="space-y-3">
                  <StarRow rating={rev.rating} />
                  <p className="text-sm text-forest/85 leading-relaxed">
                    &ldquo;{rev.comment}&rdquo;
                  </p>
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
      </section>
    </>
  );
}
