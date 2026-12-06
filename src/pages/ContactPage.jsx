import { useState } from 'react';
import { motion } from 'framer-motion';
import { FloatingSpiders } from '../components/SpiderSymbols';
import { Mail, Linkedin, Github, Send, Copy, Check, MapPin, MessageSquare } from 'lucide-react';

export default function ContactPage() {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });

  const copyEmail = () => {
    navigator.clipboard.writeText('yuvrajykarmarakar23@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    window.location.href = `mailto:yuvrajykarmarakar23@gmail.com?subject=Portfolio%20Inquiry%20from%20${encodeURIComponent(
      formData.name
    )}&body=${encodeURIComponent(formData.message + '\n\nFrom: ' + formData.email)}`;
  };

  return (
    <div className="min-h-screen pt-8 sm:pt-12 pb-20 px-4 sm:px-8 max-w-4xl mx-auto relative z-10">
      <FloatingSpiders count={3} />

      {/* Centered Header */}
      <div className="text-center mb-10">
        <div className="flex justify-center">
          <div className="section-badge">
            <Send size={14} />
            <span>Direct Transmission</span>
          </div>
        </div>

        <motion.h1
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-3 font-heading"
        >
          Contact <span className="gradient-text-red">Me</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="text-slate-300 text-sm sm:text-base max-w-lg mx-auto leading-relaxed"
        >
          Available for software engineering roles, security audits, and technical collaborations.
        </motion.p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        {/* Left: Info */}
        <div className="lg:col-span-2 space-y-5">
          <div className="card p-6">
            <span className="text-xs font-mono text-[#447BBE] font-semibold uppercase tracking-wider block mb-1.5">
              Email Address
            </span>
            <p className="font-semibold text-xs sm:text-sm text-white break-all mb-4">
              yuvrajykarmarakar23@gmail.com
            </p>
            <button
              onClick={copyEmail}
              className="w-full py-2.5 px-3 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all cursor-hover bg-slate-900 border border-slate-800 text-slate-200 hover:border-[#447BBE]"
            >
              {copied ? <Check size={14} className="text-[#447BBE]" /> : <Copy size={14} />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Email Address'}</span>
            </button>
          </div>

          <div className="card p-6 space-y-3">
            <div className="flex items-center gap-2.5 text-xs text-slate-300 pb-3 border-b border-slate-800 font-mono">
              <MapPin size={15} className="text-[#DF1F2D]" />
              <span>Mumbai, Maharashtra, India</span>
            </div>

            <a
              href="https://www.linkedin.com/in/yuvraj-karmarkar-124740276/"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl text-xs text-slate-200 no-underline transition-colors bg-slate-900/60 border border-slate-800 hover:border-[#447BBE]"
            >
              <span className="flex items-center gap-2">
                <Linkedin size={15} className="text-[#447BBE]" /> LinkedIn Profile
              </span>
              <span>↗</span>
            </a>

            <a
              href="https://github.com/Yuvraj2305"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center justify-between p-3 rounded-xl text-xs text-slate-200 no-underline transition-colors bg-slate-900/60 border border-slate-800 hover:border-[#DF1F2D]"
            >
              <span className="flex items-center gap-2">
                <Github size={15} className="text-[#DF1F2D]" /> GitHub Profile
              </span>
              <span>↗</span>
            </a>
          </div>
        </div>

        {/* Right: Form */}
        <div className="lg:col-span-3 card p-6 sm:p-8">
          <h2 className="text-lg sm:text-xl font-bold text-white mb-1 font-heading flex items-center gap-2">
            <MessageSquare size={18} className="text-[#447BBE]" />
            <span>Send Message</span>
          </h2>
          <p className="text-slate-400 text-xs font-mono mb-5">
            Transmit directly to my primary inbox.
          </p>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                Your Name
              </label>
              <input
                type="text"
                required
                placeholder="Peter Parker"
                value={formData.name}
                onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                className="input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                Your Email
              </label>
              <input
                type="email"
                required
                placeholder="peter@spider-verse.org"
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                className="input"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-300 mb-1.5 font-mono">
                Message
              </label>
              <textarea
                required
                rows={4}
                placeholder="Let's talk about full-stack engineering or security audits..."
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                className="input"
                style={{ resize: 'none' }}
              />
            </div>

            <button type="submit" className="btn-primary w-full justify-center py-3.5">
              <Send size={14} />
              <span>Send Message</span>
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
