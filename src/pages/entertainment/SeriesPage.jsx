import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FloatingSpiders } from '../../components/SpiderSymbols';
import { Tv, Star, Plus, Search, Sparkles, X } from 'lucide-react';

const initialSeries = [
  {
    id: 's1',
    title: 'Chernobyl',
    type: 'TV Mini-Series',
    seasons: '1 Season',
    genre: 'Historical / Drama',
    myRating: 10,
    summary: 'The definitive benchmark of tension, scientific explanation, and raw pacing.',
    badgeClass: 'badge-blue',
  },
  {
    id: 's2',
    title: 'Breaking Bad',
    type: 'TV Series',
    seasons: '5 Seasons',
    genre: 'Crime / Drama',
    myRating: 9.9,
    summary: 'Immaculate character trajectory, domino consequences, and peerless screenwriting.',
    badgeClass: 'badge-red',
  },
  {
    id: 's3',
    title: 'Better Call Saul',
    type: 'TV Series',
    seasons: '6 Seasons',
    genre: 'Legal / Tragedy',
    myRating: 9.8,
    summary: 'Masterclass in slow-burn tragedy, visual composition, and emotional depth.',
    badgeClass: 'badge-blue',
  },
  {
    id: 's4',
    title: 'Attack on Titan',
    type: 'Anime Series',
    seasons: '4 Seasons',
    genre: 'Dark Fantasy',
    myRating: 10,
    summary: 'Philosophical world-building, freedom ideology, and god-tier plot twists.',
    badgeClass: 'badge-red',
  },
  {
    id: 's5',
    title: 'Monster',
    type: 'Anime Series',
    seasons: '74 Episodes',
    genre: 'Psychological',
    myRating: 9.7,
    summary: "Naoki Urasawa's magnum opus dissecting morality, nihilism, and humanity.",
    badgeClass: 'badge-blue',
  },
  {
    id: 's6',
    title: 'Mindhunter',
    type: 'TV Series',
    seasons: '2 Seasons',
    genre: 'Psychological / FBI',
    myRating: 9.6,
    summary: "Fincher's clinical exploration into FBI behavioral science and profiling.",
    badgeClass: 'badge-red',
  },
  {
    id: 's7',
    title: 'Frieren: Beyond Journey’s End',
    type: 'Anime Series',
    seasons: '1 Season',
    genre: 'Fantasy / Anime',
    myRating: 9.8,
    summary: 'Deeply touching exploration of time, memory, and quiet melancholy.',
    badgeClass: 'badge-blue',
  },
  {
    id: 's8',
    title: 'Brooklyn Nine-Nine',
    type: 'TV Series',
    seasons: '8 Seasons',
    genre: 'Comedy / Sitcom',
    myRating: 9.4,
    summary: 'Ultimate comfort viewing during intense midnight coding sessions.',
    badgeClass: 'badge-red',
  },
];

export default function SeriesPage() {
  const [series, setSeries] = useState(() => {
    try {
      const s = localStorage.getItem('spidy_series_data');
      return s ? JSON.parse(s) : initialSeries;
    } catch {
      return initialSeries;
    }
  });

  const [userRatings, setUserRatings] = useState(() => {
    try {
      const s = localStorage.getItem('spidy_series_user_ratings');
      return s ? JSON.parse(s) : {};
    } catch {
      return {};
    }
  });

  const [filterType, setFilterType] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [newItem, setNewItem] = useState({ title: '', type: 'TV Series', seasons: '', genre: '', summary: '' });

  useEffect(() => {
    localStorage.setItem('spidy_series_data', JSON.stringify(series));
  }, [series]);

  useEffect(() => {
    localStorage.setItem('spidy_series_user_ratings', JSON.stringify(userRatings));
  }, [userRatings]);

  const handleRate = (id, score) => setUserRatings((prev) => ({ ...prev, [id]: score }));

  const handleAdd = (e) => {
    e.preventDefault();
    if (!newItem.title.trim()) return;
    setSeries([
      { id: 's_' + Date.now(), ...newItem, myRating: 8.8, badgeClass: 'badge-blue' },
      ...series,
    ]);
    setShowModal(false);
    setNewItem({ title: '', type: 'TV Series', seasons: '', genre: '', summary: '' });
  };

  const types = ['All', 'TV Series', 'TV Mini-Series', 'Anime Series'];
  const filtered = series.filter((s) => {
    const t = filterType === 'All' || s.type.toLowerCase().includes(filterType.toLowerCase());
    const q =
      s.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      s.genre.toLowerCase().includes(searchQuery.toLowerCase());
    return t && q;
  });

  return (
    <div className="min-h-screen pt-8 sm:pt-12 pb-20 px-4 sm:px-8 max-w-4xl mx-auto relative z-10">
      <FloatingSpiders count={3} />

      {/* Centered Header */}
      <div className="text-center mb-10">
        <div className="flex justify-center">
          <div className="section-badge">
            <Tv size={14} />
            <span>Series & Anime</span>
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 font-heading"
        >
          Series & <span className="gradient-text-blue">Anime</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto"
        >
          Immersive multi-season sagas and peak anime — <span className="text-[#447BBE] font-bold">rate below!</span>
        </motion.p>
      </div>

      {/* Filter and Actions Bar */}
      <div className="card p-4 sm:p-5 mb-8 flex flex-col md:flex-row items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 w-full md:w-auto">
          {types.map((t) => (
            <button
              key={t}
              onClick={() => setFilterType(t)}
              className={`px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-all cursor-hover ${
                filterType === t
                  ? 'bg-[#447BBE]/20 text-white border border-[#447BBE]/40'
                  : 'text-slate-400 border border-transparent hover:bg-white/5 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3 w-full md:w-auto">
          <div className="relative flex-1 md:w-52">
            <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              placeholder="Search shows..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input pl-9 py-2 text-xs"
            />
          </div>

          <button
            onClick={() => setShowModal(true)}
            className="btn-primary py-2 px-4 text-xs shrink-0"
          >
            <Plus size={14} />
            <span>Add</span>
          </button>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filtered.map((s, idx) => {
          const us = userRatings[s.id] || 0;
          return (
            <motion.div
              key={s.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className="card p-6 flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-2.5">
                  <span className={s.badgeClass}>{s.type}</span>
                  <span className="text-xs font-mono text-slate-400">{s.seasons}</span>
                </div>

                <h2 className="text-base sm:text-lg font-bold text-white mb-1 font-heading">{s.title}</h2>
                <p className="text-xs font-mono text-[#7BA7DB] mb-3">{s.genre}</p>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed mb-5">{s.summary}</p>
              </div>

              <div className="pt-4 border-t border-slate-800 space-y-3">
                <div className="flex items-center justify-between text-xs font-mono">
                  <span className="text-slate-400">Yuvraj's Score:</span>
                  <span className="font-bold text-white flex items-center gap-1 badge-blue">
                    <Star size={11} fill="#447BBE" stroke="#447BBE" /> {s.myRating} / 10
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
                        onClick={() => handleRate(s.id, star)}
                        className="p-0.5 hover:scale-125 transition-transform cursor-hover"
                      >
                        <Star
                          size={14}
                          className={star <= us ? 'text-[#447BBE] fill-[#447BBE]' : 'text-slate-700'}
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
                <h3 className="text-base font-bold text-white font-heading">Add a Show</h3>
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
                    placeholder="Severance"
                    value={newItem.title}
                    onChange={(e) => setNewItem({ ...newItem, title: e.target.value })}
                    className="input text-xs"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block uppercase text-slate-300 mb-1">Type</label>
                    <select
                      value={newItem.type}
                      onChange={(e) => setNewItem({ ...newItem, type: e.target.value })}
                      className="input text-xs"
                    >
                      <option>TV Series</option>
                      <option>TV Mini-Series</option>
                      <option>Anime Series</option>
                    </select>
                  </div>
                  <div>
                    <label className="block uppercase text-slate-300 mb-1">Seasons</label>
                    <input
                      type="text"
                      placeholder="2 Seasons"
                      value={newItem.seasons}
                      onChange={(e) => setNewItem({ ...newItem, seasons: e.target.value })}
                      className="input text-xs"
                    />
                  </div>
                </div>

                <div>
                  <label className="block uppercase text-slate-300 mb-1">Genre</label>
                  <input
                    type="text"
                    placeholder="Sci-Fi / Thriller"
                    value={newItem.genre}
                    onChange={(e) => setNewItem({ ...newItem, genre: e.target.value })}
                    className="input text-xs"
                  />
                </div>

                <div>
                  <label className="block uppercase text-slate-300 mb-1">Notes</label>
                  <textarea
                    rows={3}
                    placeholder="What makes it stand out..."
                    value={newItem.summary}
                    onChange={(e) => setNewItem({ ...newItem, summary: e.target.value })}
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
