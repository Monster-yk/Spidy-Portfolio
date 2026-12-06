import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingSpiders } from '../../components/SpiderSymbols';
import { BookOpen, Star, Plus, Search, Sparkles, User, Quote, X } from 'lucide-react';

const initialBooks = [
  {
    id: 'b1',
    title: 'The Perks of Being a Wallflower',
    author: 'Stephen Chbosky',
    genre: 'Fiction / Coming of Age',
    myRating: 9.8,
    summary: 'Deeply poignant exploration of youth, trauma, empathy, and quiet solace in literature.',
    quote: '"We accept the love we think we deserve."',
    badgeClass: 'badge-red',
  },
  {
    id: 'b2',
    title: 'The Brothers Karamazov',
    author: 'Fyodor Dostoevsky',
    genre: 'Philosophy / Classic',
    myRating: 10,
    summary: 'Pinnacle of psychological inquiry into faith, doubt, morality, and free will.',
    quote: '"The mystery of human existence lies in finding something to live for."',
    badgeClass: 'badge-blue',
  },
  {
    id: 'b3',
    title: 'White Nights',
    author: 'Fyodor Dostoevsky',
    genre: 'Classic / Romance',
    myRating: 9.5,
    summary: 'Tender four-night encounter capturing the intense yearning of a lonely dreamer.',
    quote: '"A whole moment of bliss! Is that not enough for a whole lifetime?"',
    badgeClass: 'badge-red',
  },
  {
    id: 'b4',
    title: 'Red Rising',
    author: 'Pierce Brown',
    genre: 'Sci-Fi / Dystopian',
    myRating: 9.6,
    summary: 'Revolutionary space opera blending Roman martial aesthetic with caste warfare.',
    quote: '"I live for the dream that my children will be born free."',
    badgeClass: 'badge-blue',
  },
  {
    id: 'b5',
    title: 'The Cruel Prince',
    author: 'Holly Black',
    genre: 'Dark Fantasy',
    myRating: 9.0,
    summary: 'Sharp political maneuvering, lethal faerie hierarchy, and survival instinct.',
    quote: '"If I cannot be better than them, I will become so much worse."',
    badgeClass: 'badge-red',
  },
  {
    id: 'b6',
    title: 'Designing Data-Intensive Applications',
    author: 'Martin Kleppmann',
    genre: 'Distributed Systems',
    myRating: 10,
    summary: 'The bible for modern software engineers on replication, partitioning, and consensus.',
    quote: '"Data is at the center of modern applications."',
    badgeClass: 'badge-blue',
  },
];

export default function BooksPage() {
  const [books, setBooks] = useState(() => {
    try {
      const s = localStorage.getItem('spidy_books_data');
      return s ? JSON.parse(s) : initialBooks;
    } catch {
      return initialBooks;
    }
  });

  const [userRatings, setUserRatings] = useState(() => {
    try {
      const s = localStorage.getItem('spidy_books_user_ratings');
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });

  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newBook, setNewBook] = useState({ title: '', author: '', genre: '', quote: '', summary: '' });

  useEffect(() => {
    localStorage.setItem('spidy_books_data', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('spidy_books_user_ratings', JSON.stringify(userRatings));
  }, [userRatings]);

  const handleRate = (id, score) => setUserRatings((prev) => ({ ...prev, [id]: score }));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newBook.title.trim()) return;
    setBooks([
      { id: 'b_' + Date.now(), ...newBook, myRating: 8.8, badgeClass: 'badge-blue' },
      ...books,
    ]);
    setShowModal(false);
    setNewBook({ title: '', author: '', genre: '', quote: '', summary: '' });
  };

  const filtered = books.filter(
    (b) =>
      b.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.author.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen pt-8 sm:pt-12 pb-20 px-4 sm:px-8 max-w-4xl mx-auto relative z-10">
      <FloatingSpiders count={3} />

      {/* Centered Header */}
      <div className="text-center mb-10">
        <div className="flex justify-center">
          <div className="section-badge">
            <BookOpen size={14} />
            <span>Bookshelf</span>
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 font-heading"
        >
          Literary <span className="gradient-text-red">Bookshelf</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto"
        >
          Philosophy, dark fantasy, and distributed systems architecture volumes.
        </motion.p>
      </div>

      {/* Search and Action Bar */}
      <div className="card p-4 sm:p-5 mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative flex-1 w-full sm:max-w-md">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
          <input
            type="text"
            placeholder="Search books, authors..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="input pl-9 py-2 text-xs"
          />
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="btn-primary py-2 px-4 text-xs w-full sm:w-auto justify-center"
        >
          <Plus size={14} />
          <span>Add Book</span>
        </button>
      </div>

      {/* Books Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((b, idx) => {
          const us = userRatings[b.id] || 0;
          return (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="mb-2.5">
                  <span className={b.badgeClass}>{b.genre}</span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-white mb-1 font-heading">{b.title}</h2>
                <p className="text-xs font-mono text-[#7BA7DB] mb-3 flex items-center gap-1.5">
                  <User size={12} className="text-[#DF1F2D]" /> {b.author}
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-4">{b.summary}</p>

                {b.quote && (
                  <div className="p-3 rounded-xl italic text-xs text-slate-300 mb-5 flex items-start gap-2 bg-slate-950/60 border border-slate-800">
                    <Quote size={13} className="text-[#DF1F2D] shrink-0 mt-0.5" />
                    <span>{b.quote}</span>
                  </div>
                )}
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Yuvraj's Score:</span>
                  <span className="font-bold text-white flex items-center gap-1 badge-red">
                    <Star size={11} fill="#DF1F2D" stroke="#DF1F2D" /> {b.myRating} / 10
                  </span>
                </div>

                <div className="p-3 rounded-xl bg-slate-950/60 border border-slate-800">
                  <div className="flex items-center justify-between text-xs font-mono mb-1.5">
                    <span className="text-[#447BBE] font-semibold flex items-center gap-1">
                      <Sparkles size={12} /> Your Rating:
                    </span>
                    <span className="text-white font-bold">{us > 0 ? `${us} / 10 ★` : 'Tap star'}</span>
                  </div>

                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((star) => (
                      <button
                        key={star}
                        onClick={() => handleRate(b.id, star)}
                        className="p-0.5 hover:scale-125 transition-transform cursor-hover"
                      >
                        <Star
                          size={14}
                          className={star <= us ? 'text-[#DF1F2D] fill-[#DF1F2D]' : 'text-slate-700'}
                        />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {showModal && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowModal(false)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-md card p-6 bg-[#141620] border-slate-700"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <h3 className="text-base font-bold text-white font-heading">Add a Book</h3>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-slate-400 hover:text-white cursor-hover"
                >
                  <X size={18} />
                </button>
              </div>

              <form onSubmit={handleAdd} className="space-y-3 text-xs font-mono">
                <div>
                  <label className="block uppercase text-slate-300 mb-1">Title</label>
                  <input
                    type="text"
                    required
                    placeholder="1984"
                    value={newBook.title}
                    onChange={(e) => setNewBook({ ...newBook, title: e.target.value })}
                    className="input text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block uppercase text-slate-300 mb-1">Author</label>
                    <input
                      type="text"
                      placeholder="George Orwell"
                      value={newBook.author}
                      onChange={(e) => setNewBook({ ...newBook, author: e.target.value })}
                      className="input text-xs"
                    />
                  </div>
                  <div>
                    <label className="block uppercase text-slate-300 mb-1">Genre</label>
                    <input
                      type="text"
                      placeholder="Dystopian"
                      value={newBook.genre}
                      onChange={(e) => setNewBook({ ...newBook, genre: e.target.value })}
                      className="input text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block uppercase text-slate-300 mb-1">Quote</label>
                  <input
                    type="text"
                    placeholder="War is peace..."
                    value={newBook.quote}
                    onChange={(e) => setNewBook({ ...newBook, quote: e.target.value })}
                    className="input text-xs"
                  />
                </div>

                <div>
                  <label className="block uppercase text-slate-300 mb-1">Notes</label>
                  <textarea
                    rows={3}
                    placeholder="Key takeaways..."
                    value={newBook.summary}
                    onChange={(e) => setNewBook({ ...newBook, summary: e.target.value })}
                    className="input text-xs"
                    style={{ resize: 'none' }}
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowModal(false)}
                    className="btn-secondary flex-1 justify-center text-xs py-2.5"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex-1 justify-center text-xs py-2.5"
                  >
                    Save
                  </button>
                </div>
              </form>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
