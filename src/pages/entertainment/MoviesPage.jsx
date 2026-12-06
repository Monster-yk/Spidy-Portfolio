import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingSpiders } from '../../components/SpiderSymbols';
import { Film, Star, Plus, Search, User, Sparkles, X } from 'lucide-react';

const initialMovies = [
  {
    id: 'm1',
    title: 'Spider-Man: Into the Spider-Verse',
    year: '2018',
    director: 'Bob Persichetti, Peter Ramsey',
    genre: 'Superhero / Animation',
    myRating: 10,
    summary:
      'Groundbreaking comic-book aesthetic, immaculate soundtrack, and a profound story about taking the leap of faith.',
    badgeClass: 'badge-red',
  },
  {
    id: 'm2',
    title: 'Spider-Man: Across the Spider-Verse',
    year: '2023',
    director: 'Joaquim Dos Santos, Kemp Powers',
    genre: 'Superhero / Animation',
    myRating: 10,
    summary:
      'Multi-dimensional visual triumph redefining animation across Earth-1610, Earth-65, and Earth-2099.',
    badgeClass: 'badge-blue',
  },
  {
    id: 'm3',
    title: 'Interstellar',
    year: '2014',
    director: 'Christopher Nolan',
    genre: 'Sci-Fi / Space',
    myRating: 10,
    summary:
      'Philosophical and scientific epic on gravity, time dilation, and human endurance scored by Hans Zimmer.',
    badgeClass: 'badge-blue',
  },
  {
    id: 'm4',
    title: 'The Dark Knight',
    year: '2008',
    director: 'Christopher Nolan',
    genre: 'Crime / Superhero',
    myRating: 9.8,
    summary:
      'The definitive superhero noir thriller. Heath Ledger delivered the most iconic antagonist in history.',
    badgeClass: 'badge-red',
  },
  {
    id: 'm5',
    title: 'Inception',
    year: '2010',
    director: 'Christopher Nolan',
    genre: 'Sci-Fi / Heist',
    myRating: 9.5,
    summary:
      'Multilayered subconscious reality heist that provokes analytical wonder.',
    badgeClass: 'badge-blue',
  },
  {
    id: 'm6',
    title: 'The Shawshank Redemption',
    year: '1994',
    director: 'Frank Darabont',
    genre: 'Drama',
    myRating: 9.7,
    summary:
      'Timeless testament to human resilience, patience, and hope under impossible circumstances.',
    badgeClass: 'badge-red',
  },
  {
    id: 'm7',
    title: 'Navra Maza Navsacha',
    year: '2004',
    director: 'Sachin Pilgaonkar',
    genre: 'Comedy / Marathi',
    myRating: 9.2,
    summary:
      'Undisputed king of Marathi comedy journeys. Unmatched comedic timing and memorable ST bus characters.',
    badgeClass: 'badge-blue',
  },
];

export default function MoviesPage() {
  const [movies, setMovies] = useState(() => {
    try {
      const s = localStorage.getItem('spidy_movies_data');
      return s ? JSON.parse(s) : initialMovies;
    } catch {
      return initialMovies;
    }
  });

  const [userRatings, setUserRatings] = useState(() => {
    try {
      const s = localStorage.getItem('spidy_movies_user_ratings');
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });

  const [selectedGenre, setSelectedGenre] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [newMovie, setNewMovie] = useState({ title: '', year: '', director: '', genre: 'Sci-Fi', summary: '' });

  useEffect(() => {
    localStorage.setItem('spidy_movies_data', JSON.stringify(movies));
  }, [movies]);

  useEffect(() => {
    localStorage.setItem('spidy_movies_user_ratings', JSON.stringify(userRatings));
  }, [userRatings]);

  const handleRate = (id, score) => setUserRatings((prev) => ({ ...prev, [id]: score }));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newMovie.title.trim()) return;
    setMovies([
      { id: 'm_' + Date.now(), ...newMovie, myRating: 8.5, badgeClass: 'badge-blue' },
      ...movies,
    ]);
    setShowAddModal(false);
    setNewMovie({ title: '', year: '', director: '', genre: 'Sci-Fi', summary: '' });
  };

  const genres = ['All', 'Superhero', 'Sci-Fi', 'Crime', 'Drama', 'Comedy'];
  const filtered = movies.filter((m) => {
    const g = selectedGenre === 'All' || m.genre.toLowerCase().includes(selectedGenre.toLowerCase());
    const s =
      m.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      m.director.toLowerCase().includes(searchQuery.toLowerCase());
    return g && s;
  });

  return (
    <div className="min-h-screen pt-8 sm:pt-12 pb-20 px-4 sm:px-8 max-w-4xl mx-auto relative z-10">
      <FloatingSpiders count={3} />

      {/* Centered Header */}
      <div className="text-center mb-10">
        <div className="flex justify-center">
          <div className="section-badge">
            <Film size={14} />
            <span>Cinematic Archives</span>
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 font-heading"
        >
          Movie <span className="gradient-text-red">Vault</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto"
        >
          All-time favorite masterworks — <span className="text-[#DF1F2D] font-bold">cast your own ratings!</span>
        </motion.p>
      </div>

      {/* Filters & Actions */}
      <div className="card p-4 sm:p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {genres.map((g) => (
            <button
              key={g}
              onClick={() => setSelectedGenre(g)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-hover ${
                selectedGenre === g
                  ? 'bg-[#DF1F2D]/15 text-white border border-[#DF1F2D]/40'
                  : 'text-slate-400 border border-transparent hover:bg-white/5 hover:text-white'
              }`}
            >
              {g}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-52">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search movies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-9 py-2 text-xs"
            />
          </div>

          <button
            onClick={() => setShowAddModal(true)}
            className="btn-primary py-2 px-4 text-xs shrink-0"
          >
            <Plus size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Movies Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((movie, idx) => {
          const us = userRatings[movie.id] || 0;
          return (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className={movie.badgeClass}>{movie.genre}</span>
                  <span className="text-xs font-mono text-slate-400">{movie.year}</span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-white mb-1 font-heading">{movie.title}</h2>
                <p className="text-xs font-mono text-[#7BA7DB] mb-3 flex items-center gap-1.5">
                  <User size={12} className="text-[#DF1F2D]" /> {movie.director}
                </p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5">{movie.summary}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Yuvraj's Score:</span>
                  <span className="font-bold text-white flex items-center gap-1 badge-red">
                    <Star size={11} fill="#DF1F2D" stroke="#DF1F2D" /> {movie.myRating} / 10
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
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((s) => (
                      <button
                        key={s}
                        onClick={() => handleRate(movie.id, s)}
                        className="p-0.5 hover:scale-125 transition-transform cursor-hover"
                        title={`Rate ${s}/10`}
                      >
                        <Star
                          size={14}
                          className={s <= us ? 'text-[#DF1F2D] fill-[#DF1F2D]' : 'text-slate-700'}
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
        {showAddModal && (
          <>
            <motion.div
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-md"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setShowAddModal(false)}
            />
            <motion.div
              className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-50 w-[92%] max-w-md card p-6 bg-[#141620] border-slate-700"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
            >
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-800">
                <h3 className="text-base font-bold text-white font-heading">Add a Movie</h3>
                <button
                  onClick={() => setShowAddModal(false)}
                  className="text-slate-400 hover:text-white p-1 cursor-hover"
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
                    placeholder="Dune: Part Two"
                    value={newMovie.title}
                    onChange={(e) => setNewMovie({ ...newMovie, title: e.target.value })}
                    className="input text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block uppercase text-slate-300 mb-1">Year</label>
                    <input
                      type="text"
                      placeholder="2024"
                      value={newMovie.year}
                      onChange={(e) => setNewMovie({ ...newMovie, year: e.target.value })}
                      className="input text-xs"
                    />
                  </div>
                  <div>
                    <label className="block uppercase text-slate-300 mb-1">Genre</label>
                    <input
                      type="text"
                      placeholder="Sci-Fi"
                      value={newMovie.genre}
                      onChange={(e) => setNewMovie({ ...newMovie, genre: e.target.value })}
                      className="input text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block uppercase text-slate-300 mb-1">Director</label>
                  <input
                    type="text"
                    placeholder="Denis Villeneuve"
                    value={newMovie.director}
                    onChange={(e) => setNewMovie({ ...newMovie, director: e.target.value })}
                    className="input text-xs"
                  />
                </div>

                <div>
                  <label className="block uppercase text-slate-300 mb-1">Review</label>
                  <textarea
                    rows={3}
                    placeholder="Why this stands out..."
                    value={newMovie.summary}
                    onChange={(e) => setNewMovie({ ...newMovie, summary: e.target.value })}
                    className="input text-xs"
                    style={{ resize: 'none' }}
                  />
                </div>

                <div className="flex gap-2.5 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowAddModal(false)}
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
