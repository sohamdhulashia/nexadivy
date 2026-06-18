import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useState, useEffect } from "react";

const ReviewCard = ({ review }: { review: any }) => (
  <div className="w-[350px] sm:w-[400px] shrink-0 bg-gray-50 dark:bg-[#0d131b] border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-sm hover:shadow-md transition-shadow relative group">
    <div className="absolute -inset-0.5 bg-gradient-to-r from-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/20 group-hover:to-blue-500/20 rounded-3xl blur opacity-0 group-hover:opacity-100 transition duration-500 z-0"></div>
    <div className="relative z-10">
      <div className="flex items-center gap-1 mb-6">
        {[...Array(review.rating)].map((_: unknown, i: number) => (
          <Star key={i} className="w-5 h-5 fill-cyan-500 text-cyan-500" />
        ))}
      </div>
      <p className="text-gray-700 dark:text-gray-300 text-lg leading-relaxed mb-8 font-medium">
        "{review.text}"
      </p>
      <div className="flex items-center gap-4">
        <div className="w-12 h-12 rounded-full bg-cyan-100 dark:bg-cyan-900/30 flex items-center justify-center text-cyan-600 dark:text-cyan-400 font-bold text-lg border border-cyan-200 dark:border-cyan-800/50">
          {review.author.charAt(0)}
        </div>
        <div>
          <h4 className="text-gray-900 dark:text-white font-bold tracking-wide">
            {review.author}
          </h4>
          <p className="text-xs text-gray-500 dark:text-gray-400 uppercase tracking-wider font-semibold mt-0.5">
            {review.role}
          </p>
        </div>
      </div>
    </div>
  </div>
);

export const ReviewCarousel = () => {
  const [reviews, setReviews] = useState<any[]>([]);

  useEffect(() => {
    fetch('http://localhost:3001/api/reviews')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(() => {});
  }, []);

  if (reviews.length === 0) return null;

  const useScrolling = reviews.length >= 4;

  return (
    <section className="py-24 relative overflow-hidden bg-white dark:bg-[#0a0e14] border-t border-b border-gray-100 dark:border-white/5">
      <div className="absolute inset-0 z-[0] bg-grid-slate-100 dark:bg-grid-white/[0.02] bg-[size:3rem_3rem] pointer-events-none" />
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white dark:from-[#0a0e14] to-transparent z-10 pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white dark:from-[#0a0e14] to-transparent z-10 pointer-events-none" />

      <div className="container mx-auto px-6 max-w-[1440px] relative z-10 mb-12">
        <div className="text-center">
          <h2 className="text-3xl md:text-4xl font-black text-gray-900 dark:text-white uppercase tracking-tight font-display mb-4">
            Trusted by Industry Leaders
          </h2>
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            See what our clients say about our enterprise-grade cybersecurity solutions.
          </p>
        </div>
      </div>

      {useScrolling ? (
        /* Infinite scroll for 4+ reviews */
        <div className="flex overflow-hidden relative w-full">
          <motion.div
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 35,
            }}
            className="flex gap-6 px-4 w-max"
            style={{ willChange: "transform" }}
          >
            {[...reviews, ...reviews].map((review, idx) => (
              <ReviewCard key={`${review.id}-${idx}`} review={review} />
            ))}
          </motion.div>
        </div>
      ) : (
        /* Static centered layout for few reviews */
        <div className="flex justify-center gap-6 px-4 flex-wrap">
          {reviews.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>
      )}
    </section>
  );
};
