import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Star, Plus, X } from "lucide-react";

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
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newReview, setNewReview] = useState({ text: '', author: '', role: '', rating: 5 });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  const fetchReviews = () => {
    fetch('http://localhost:3001/api/reviews')
      .then(res => res.json())
      .then(data => {
        if (Array.isArray(data)) setReviews(data);
      })
      .catch(() => {});
  };

  useEffect(() => {
    fetchReviews();
  }, []);

  const handleSubmitReview = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    try {
      const res = await fetch('http://localhost:3001/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newReview)
      });
      if (res.ok) {
        setSubmitSuccess(true);
        fetchReviews(); // refresh reviews immediately
        setTimeout(() => {
          setIsModalOpen(false);
          setSubmitSuccess(false);
          setNewReview({ text: '', author: '', role: '', rating: 5 });
        }, 2000);
      }
    } catch (e) {
      console.error(e);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (reviews.length === 0 && !isModalOpen) return null;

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
          <p className="text-gray-600 dark:text-gray-400 max-w-2xl mx-auto mb-6">
            See what our clients say about our enterprise-grade cybersecurity solutions.
          </p>
          <button 
            onClick={() => setIsModalOpen(true)}
            className="inline-flex items-center gap-2 px-6 py-3 bg-cyan-500 hover:bg-cyan-600 text-white font-bold rounded-full transition-colors"
          >
            <Plus className="w-4 h-4" /> Add Review
          </button>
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

      {/* Add Review Modal */}
      <AnimatePresence>
        {isModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm"
          >
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-white dark:bg-[#0a0e14] border border-gray-200 dark:border-white/10 rounded-3xl p-8 shadow-2xl max-w-md w-full relative"
            >
              <button 
                onClick={() => setIsModalOpen(false)}
                className="absolute top-6 right-6 text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
              >
                <X className="w-6 h-6" />
              </button>
              
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-6">Write a Review</h3>
              
              {submitSuccess ? (
                <div className="text-center py-8">
                  <div className="w-16 h-16 bg-green-100 dark:bg-green-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
                    <Star className="w-8 h-8 text-green-500 fill-green-500" />
                  </div>
                  <h4 className="text-xl font-bold text-gray-900 dark:text-white mb-2">Thank You!</h4>
                  <p className="text-gray-600 dark:text-gray-400">Your review has been submitted successfully.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmitReview} className="space-y-4">
                  <div className="flex justify-center gap-2 mb-6">
                    {[1, 2, 3, 4, 5].map(star => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setNewReview({...newReview, rating: star})}
                        className="p-1 focus:outline-none transition-transform hover:scale-110"
                      >
                        <Star className={`w-8 h-8 ${star <= newReview.rating ? 'fill-cyan-500 text-cyan-500' : 'text-gray-200 dark:text-gray-800'}`} />
                      </button>
                    ))}
                  </div>
                  
                  <textarea
                    required
                    placeholder="Your review text..."
                    value={newReview.text}
                    onChange={e => setNewReview({...newReview, text: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 min-h-[120px] dark:text-white resize-none"
                  />
                  
                  <input
                    required
                    type="text"
                    placeholder="Your Name"
                    value={newReview.author}
                    onChange={e => setNewReview({...newReview, author: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 dark:text-white"
                  />
                  
                  <input
                    required
                    type="text"
                    placeholder="Your Role & Company (e.g. CTO, Acme Corp)"
                    value={newReview.role}
                    onChange={e => setNewReview({...newReview, role: e.target.value})}
                    className="w-full bg-gray-50 dark:bg-white/5 border border-gray-200 dark:border-white/10 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-cyan-500 dark:text-white"
                  />
                  
                  <button 
                    type="submit" 
                    disabled={isSubmitting}
                    className="w-full bg-cyan-500 hover:bg-cyan-600 text-white font-bold py-4 rounded-xl transition-colors disabled:opacity-50 mt-4"
                  >
                    {isSubmitting ? 'Submitting...' : 'Submit Review'}
                  </button>
                </form>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};
