import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ChevronLeft,
  ChevronRight,
  Leaf,
  ShoppingBag,
  Mail,
  Phone,
  Globe,
  CheckCircle2,
  Package,
  Menu,
  X,
  Printer,
  ArrowRight
} from 'lucide-react';
import { pages } from './data/catalogData';

const App = () => {
  const [currentPage, setCurrentPage] = useState(0);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPrintMode, setIsPrintMode] = useState(false);
  const [direction, setDirection] = useState(0);

  const next = () => {
    setDirection(1);
    setCurrentPage((prev) => Math.min(prev + 1, pages.length - 1));
  };

  const prev = () => {
    setDirection(-1);
    setCurrentPage((prev) => Math.max(prev - 1, 0));
  };

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'ArrowRight') next();
      if (e.key === 'ArrowLeft') prev();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handlePrint = () => {
    setIsPrintMode(true);
    setTimeout(() => {
      window.print();
    }, 100);
  };

  useEffect(() => {
    const handleAfterPrint = () => {
      setIsPrintMode(false);
    };
    window.addEventListener('afterprint', handleAfterPrint);
    return () => window.removeEventListener('afterprint', handleAfterPrint);
  }, []);

  const pageVariants = {
    enter: (direction) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1
    },
    exit: (direction) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0
    })
  };

  const renderPage = (page, idx) => {
    const isActive = currentPage === idx;

    // Common container classes
    const containerClass = `w-full min-h-screen flex flex-col md:flex-row overflow-hidden bg-premium-cream relative ${isPrintMode ? 'h-auto break-after-page' : 'absolute inset-0'}`;

    if (page.type === 'cover') {
      return (
        <div className={containerClass}>
          <div className="flex-1 p-12 lg:p-24 flex flex-col justify-center relative z-10">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="w-20 h-1 bg-premium-gold mb-12"
            />
            <motion.h1
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4, duration: 0.8 }}
              className="text-6xl lg:text-8xl font-serif font-bold text-premium-green leading-tight mb-6"
            >
              {page.title}
            </motion.h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="text-2xl text-stone-600 font-light tracking-wide mb-12"
            >
              {page.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="mt-auto space-y-4 border-t border-stone-200 pt-8"
            >
              <p className="flex items-center gap-3 text-premium-green uppercase tracking-[0.2em] text-xs font-bold">
                <Leaf size={16} /> {page.tagline}
              </p>
              <p className="text-stone-400 font-serif italic text-lg">{page.year}</p>
            </motion.div>
          </div>
          <div className="flex-1 relative h-[50vh] md:h-auto overflow-hidden">
            <motion.img
              initial={{ scale: 1.1, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 1.2 }}
              src={page.image}
              alt="Cover"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-premium-green/10 mix-blend-multiply" />
          </div>
        </div>
      );
    }

    if (page.type === 'content') {
      return (
        <div className={`${containerClass} ${page.bg === 'bg-stone-50' ? 'bg-stone-50' : 'bg-white'}`}>
          <div className="w-full max-w-7xl mx-auto p-12 lg:p-24 flex flex-col justify-center">
            <motion.span
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-premium-gold font-bold tracking-[0.2em] text-xs uppercase mb-6 block"
            >
              {page.header}
            </motion.span>
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl lg:text-6xl font-serif text-premium-green mb-12 max-w-3xl"
            >
              {page.title}
            </motion.h2>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mb-16">
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-xl text-stone-600 leading-relaxed font-light"
              >
                {page.content}
              </motion.p>

              <div className="space-y-8">
                {page.sections?.map((s, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 + (i * 0.1) }}
                  >
                    <h3 className="font-serif text-xl text-premium-green mb-4 border-b border-premium-gold/30 pb-2 inline-block">{s.label}</h3>
                    <ul className="space-y-3">
                      {s.items.map((item, j) => (
                        <li key={j} className="flex items-start gap-3 text-stone-600">
                          <span className="w-1.5 h-1.5 rounded-full bg-premium-gold mt-2 shrink-0" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {page.grid && (
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {page.grid.map((g, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.4 + (i * 0.1) }}
                    className="p-8 bg-white border border-stone-100 shadow-sm hover:shadow-lg transition-shadow duration-300"
                  >
                    <h3 className="font-serif text-xl text-premium-green mb-3">{g.title}</h3>
                    <p className="text-stone-500 text-sm leading-relaxed">{g.text}</p>
                  </motion.div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    if (page.type === 'sku') {
      return (
        <div className={containerClass}>
          <div className="flex-1 bg-stone-100 relative flex items-center justify-center p-12 lg:p-20 overflow-hidden group">
            <div className="absolute inset-0 bg-stone-200/50 pattern-grid-lg opacity-10" />
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="relative z-10 w-full max-w-lg"
            >
              <div className="aspect-[4/5] relative shadow-2xl overflow-hidden">
                <img
                  src={page.image}
                  alt={page.name}
                  className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute top-0 left-0 bg-premium-green text-white px-6 py-3 text-sm font-bold tracking-widest">
                  {page.skuId}
                </div>
              </div>
            </motion.div>
          </div>

          <div className="flex-1 bg-white p-12 lg:p-24 flex flex-col justify-center overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <h2 className="text-4xl lg:text-5xl font-serif text-premium-green mb-4">{page.name}</h2>
              <p className="text-xl text-premium-gold font-serif italic mb-8">{page.copy}</p>

              <div className="grid grid-cols-2 gap-8 mb-12 border-y border-stone-100 py-8">
                <div>
                  <span className="block text-stone-400 font-bold uppercase text-[10px] tracking-widest mb-1">Dimensions</span>
                  <span className="text-stone-800 font-medium">{page.dims}</span>
                </div>
                <div>
                  <span className="block text-stone-400 font-bold uppercase text-[10px] tracking-widest mb-1">Material</span>
                  <span className="text-stone-800 font-medium">{page.material}</span>
                </div>
                <div className="col-span-2">
                  <span className="block text-stone-400 font-bold uppercase text-[10px] tracking-widest mb-1">Finish</span>
                  <span className="text-stone-800 font-medium">{page.finish}</span>
                </div>
              </div>

              <div className="space-y-6 mb-12">
                <h3 className="font-serif text-xl text-stone-900">Product Highlights</h3>
                <ul className="space-y-4">
                  {page.sellingPoints.map((p, i) => (
                    <li key={i} className="flex gap-4 text-stone-600">
                      <CheckCircle2 size={18} className="text-premium-gold shrink-0 mt-0.5" />
                      <span className="font-light">{p}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex items-center gap-4 p-6 bg-stone-50 border border-stone-100">
                <Package size={24} className="text-premium-green" />
                <div>
                  <span className="block text-stone-400 font-bold uppercase text-[10px] tracking-widest">Packaging</span>
                  <span className="text-stone-700 text-sm">{page.packaging}</span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      );
    }

    if (page.type === 'contact') {
      return (
        <div className={`${containerClass} bg-premium-green text-white`}>
          <div className="w-full max-w-7xl mx-auto p-12 lg:p-24 flex flex-col justify-center relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
              >
                <span className="text-premium-gold font-bold tracking-[0.2em] text-xs uppercase mb-6 block">
                  {page.header}
                </span>
                <h2 className="text-5xl lg:text-7xl font-serif mb-12">{page.title}</h2>

                <div className="space-y-8 mb-16">
                  {page.commercials.map((c, i) => (
                    <div key={i} className="flex gap-6 group">
                      <div className="w-px h-12 bg-premium-gold/30 group-hover:bg-premium-gold transition-colors" />
                      <div>
                        <p className="text-xs font-bold uppercase text-premium-gold mb-1">{c.label}</p>
                        <p className="text-stone-300 font-light text-lg">{c.text}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-white/5 backdrop-blur-lg border border-white/10 p-12 relative overflow-hidden"
              >
                <div className="absolute top-0 right-0 w-32 h-32 bg-premium-gold/20 rounded-full blur-3xl -mr-16 -mt-16" />

                <div className="relative z-10">
                  <h3 className="text-2xl font-serif mb-4 text-white">{page.cta.title}</h3>
                  <p className="text-stone-300 leading-relaxed mb-12 font-light">{page.cta.text}</p>

                  <div className="flex items-center gap-6 mb-12">
                    <div className="w-16 h-16 bg-premium-gold flex items-center justify-center text-premium-green">
                      <ShoppingBag size={28} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-white">{page.contact.name}</h4>
                      <p className="text-premium-gold text-sm">{page.contact.role}</p>
                    </div>
                  </div>

                  <div className="space-y-4 pt-8 border-t border-white/10">
                    <a href={`mailto:${page.contact.email}`} className="flex items-center gap-4 text-stone-400 hover:text-premium-gold transition-colors">
                      <Mail size={18} /> <span className="tracking-wide">{page.contact.email}</span>
                    </a>
                    <div className="flex items-center gap-4 text-stone-400">
                      <Phone size={18} /> <span className="tracking-wide">{page.contact.phone}</span>
                    </div>
                    <div className="flex items-center gap-4 text-stone-400">
                      <Globe size={18} /> <span className="tracking-wide">www.srmhouse.com</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </div>
      );
    }
  };

  return (
    <div className="min-h-screen bg-stone-900 text-stone-800 font-sans selection:bg-premium-gold selection:text-premium-green overflow-hidden">

      {/* Navigation & Controls */}
      {!isPrintMode && (
        <>
          <nav className="fixed top-0 w-full z-50 px-8 py-6 flex justify-between items-center mix-blend-difference text-white">
            <div className="flex items-center gap-4">
              <button onClick={() => setIsMenuOpen(true)} className="hover:text-premium-gold transition-colors">
                <Menu size={24} />
              </button>
              <span className="font-serif font-bold tracking-wider text-xl">SRMH</span>
            </div>

            <div className="flex items-center gap-6">
              <span className="font-mono text-xs opacity-60">{String(currentPage + 1).padStart(2, '0')} — {String(pages.length).padStart(2, '0')}</span>
              <button
                onClick={handlePrint}
                className="flex items-center gap-2 border border-white/20 px-4 py-2 rounded-full text-xs font-bold uppercase tracking-widest hover:bg-white hover:text-black transition-all"
              >
                <Printer size={14} /> PDF
              </button>
            </div>
          </nav>

          <div className="fixed bottom-8 right-8 z-50 flex gap-4 mix-blend-difference text-white">
            <button
              onClick={prev}
              disabled={currentPage === 0}
              className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black disabled:opacity-30 transition-all"
            >
              <ChevronLeft size={20} />
            </button>
            <button
              onClick={next}
              disabled={currentPage === pages.length - 1}
              className="w-12 h-12 border border-white/20 rounded-full flex items-center justify-center hover:bg-white hover:text-black disabled:opacity-30 transition-all"
            >
              <ChevronRight size={20} />
            </button>
          </div>

          {/* Menu Overlay */}
          <AnimatePresence>
            {isMenuOpen && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="fixed inset-0 z-[60] bg-premium-green/95 backdrop-blur-xl flex items-center justify-center"
              >
                <button
                  onClick={() => setIsMenuOpen(false)}
                  className="absolute top-8 right-8 text-white/50 hover:text-white transition-colors"
                >
                  <X size={32} />
                </button>

                <div className="w-full max-w-2xl px-8">
                  <p className="text-premium-gold font-bold tracking-[0.2em] text-xs uppercase mb-12 text-center">Index</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4">
                    {pages.map((p, idx) => (
                      <button
                        key={idx}
                        onClick={() => { setCurrentPage(idx); setIsMenuOpen(false); }}
                        className={`text-left py-4 border-b border-white/10 flex items-baseline gap-6 group transition-all ${currentPage === idx ? 'text-white' : 'text-white/40 hover:text-white'}`}
                      >
                        <span className="font-mono text-xs opacity-50">{String(idx + 1).padStart(2, '0')}</span>
                        <span className="font-serif text-2xl group-hover:pl-4 transition-all duration-300">
                          {p.name || p.header || p.title}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </>
      )}

      {/* Main Content Area */}
      <main className="w-full h-screen relative">
        {isPrintMode ? (
          <div className="w-full h-auto">
            {pages.map((page, idx) => (
              <div key={idx} className="break-after-page">
                {renderPage(page, idx)}
              </div>
            ))}
          </div>
        ) : (
          <AnimatePresence initial={false} custom={direction} mode="wait">
            <motion.div
              key={currentPage}
              custom={direction}
              variants={pageVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{
                x: { type: "spring", stiffness: 300, damping: 30 },
                opacity: { duration: 0.2 }
              }}
              className="absolute inset-0 w-full h-full"
            >
              {renderPage(pages[currentPage], currentPage)}
            </motion.div>
          </AnimatePresence>
        )}
      </main>

    </div>
  );
};

export default App;
