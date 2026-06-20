import { useState, useEffect } from 'react';
import { ActivePage, NewsArticle } from '../types';
import { NEWS_ARTICLES, VILLAGE_STATS } from '../data';
import { Users, Home, Map, Leaf, ChevronLeft, ChevronRight, ArrowRight, Calendar, User } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BerandaViewProps {
  onPageChange: (page: ActivePage) => void;
  onReadArticle: (article: NewsArticle) => void;
}

export default function BerandaView({ onPageChange, onReadArticle }: BerandaViewProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  // Home banners / Hero sliders content
  const slides = NEWS_ARTICLES.slice(0, 3);

  // Auto-scroll slides
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 8000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handlePrevSlide = () => {
    setCurrentSlide((prev) => (prev === 0 ? slides.length - 1 : prev - 1));
  };

  const handleNextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const getStatIcon = (iconName: string) => {
    switch (iconName) {
      case 'users':
        return <Users size={22} className="text-[#006A4E]" />;
      case 'home':
        return <Home size={22} className="text-[#006A4E]" />;
      case 'map':
        return <Map size={22} className="text-[#006A4E]" />;
      case 'leaf':
        return <Leaf size={22} className="text-[#006A4E]" />;
      default:
        return <Users size={22} className="text-[#006A4E]" />;
    }
  };

  return (
    <div id="beranda_view" className="w-full bg-[#FFFFF0] text-[#1A1A1A]">
      
      {/* 1. HERO SECTION (Carousel) */}
      <section className="relative w-full h-[580px] bg-black overflow-hidden" id="hero-carousel">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
            className="absolute inset-0 w-full h-full"
          >
            {/* Background image with overlay and fallback gradient */}
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat transition-transform duration-10000 scale-105"
              style={{ backgroundImage: `url(${slides[currentSlide].image})` }}
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent" />

            {/* Slide Content */}
            <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-16 lg:p-24 max-w-7xl mx-auto text-[#FFFFF0]">
              <div className="max-w-2xl flex flex-col gap-3 md:gap-4">
                <span className="inline-block px-3 py-1 bg-[#006A4E] text-[#FFFFF0] text-xs font-semibold tracking-wider rounded-md uppercase self-start shadow-md">
                  {slides[currentSlide].category}
                </span>
                
                <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold tracking-tight text-[#FFFFF0] drop-shadow-sm font-sans leading-tight">
                  {slides[currentSlide].title}
                </h2>
                
                <p className="text-sm md:text-base text-[#FFFFF0]/90 font-light line-clamp-2 md:line-clamp-3 leading-relaxed">
                  {slides[currentSlide].summary}
                </p>

                {/* Date & Trigger Button */}
                <div className="flex flex-wrap items-center gap-4 mt-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#FFFFF0]/80">
                    <Calendar size={13} />
                    <span>{slides[currentSlide].date}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-xs text-[#FFFFF0]/80">
                    <User size={13} />
                    <span>Oleh: {slides[currentSlide].author}</span>
                  </div>
                </div>

                <div className="mt-4">
                  <button
                    onClick={() => onReadArticle(slides[currentSlide])}
                    className="inline-flex items-center gap-2 px-5 py-3 bg-[#006A4E] text-[#FFFFF0] hover:bg-[#00553e] hover:shadow-lg rounded-lg font-medium transition-all text-sm group"
                  >
                    <span>Baca Selengkapnya</span>
                    <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Carousel Navigation Arrows */}
        <button
          onClick={handlePrevSlide}
          className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#006A4E] text-white transition-all backdrop-blur-xs focus:outline-none"
          aria-label="Slide sebelumnya"
        >
          <ChevronLeft size={24} />
        </button>
        <button
          onClick={handleNextSlide}
          className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/40 hover:bg-[#006A4E] text-white transition-all backdrop-blur-xs focus:outline-none"
          aria-label="Slide berikutnya"
        >
          <ChevronRight size={24} />
        </button>

        {/* Carousel Navigation Indicators */}
        <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className="w-10 h-1.5 rounded-full transition-all"
              style={{ backgroundColor: index === currentSlide ? '#006A4E' : 'rgba(255, 255, 240, 0.4)' }}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      </section>

      {/* 2. QUICK STATS BAR */}
      <section className="bg-[#006A4E] py-8 px-6 md:px-12 relative -mt-4 z-10 max-w-7xl mx-auto rounded-xl shadow-xl grid grid-cols-2 lg:grid-cols-4 gap-6 text-[#FFFFF0]">
        {VILLAGE_STATS.map((stat) => (
          <div key={stat.id} className="flex items-center gap-4 p-4 rounded-xl bg-[#00553e]/40 border border-[#007a5a]/30">
            <div className="w-12 h-12 rounded-lg bg-[#FFFFF0] flex items-center justify-center shrink-0 shadow-sm">
              {getStatIcon(stat.iconName)}
            </div>
            <div>
              <p className="text-xs text-[#FFFFF0]/80 uppercase font-light tracking-wider">{stat.label}</p>
              <h3 className="text-xl md:text-2xl font-bold tracking-tight mt-0.5">
                {stat.value} <span className="text-xs font-normal text-[#FFFFF0]/90 ml-0.5">{stat.unit}</span>
              </h3>
            </div>
          </div>
        ))}
      </section>

      {/* 3. RECENT NEWS SECTION */}
      <section className="py-20 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
          <div>
            <span className="text-xs font-semibold tracking-wider text-[#006A4E] uppercase">Informasi Terkini</span>
            <h2 className="text-2xl md:text-3xl font-bold text-[#1A1A1A] tracking-tight mt-1 font-sans">Berita & Pengumuman Desa</h2>
          </div>
          <button
            onClick={() => onPageChange('berita')}
            className="group inline-flex items-center gap-1.5 text-[#006A4E] hover:text-[#00553e] font-semibold transition-all text-sm"
          >
            <span>Lihat Semua Berita</span>
            <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        {/* 3-Column News Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {NEWS_ARTICLES.slice(0, 3).map((article) => (
            <article 
              key={article.id} 
              className="bg-[#FFFFF0] rounded-xl overflow-hidden border border-[#E5E7EB] hover:border-[#006A4E]/30 shadow-xs hover:shadow-md transition-all flex flex-col group cursor-pointer"
              onClick={() => onReadArticle(article)}
            >
              {/* Image Container */}
              <div className="relative h-48 overflow-hidden bg-gray-100 shrink-0">
                <img 
                  src={article.image} 
                  alt={article.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <span className="absolute top-4 left-4 inline-block px-2.5 py-1 bg-[#006A4E] text-[#FFFFF0] text-2xs font-semibold tracking-wider rounded-md uppercase">
                  {article.category}
                </span>
              </div>

              {/* Text Area */}
              <div className="p-6 flex flex-col flex-1 justify-between">
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/60">
                    <Calendar size={12} />
                    <span>{article.date}</span>
                  </div>
                  <h3 className="font-semibold text-lg text-[#1A1A1A] group-hover:text-[#006A4E] tracking-tight leading-snug line-clamp-2 transition-all">
                    {article.title}
                  </h3>
                  <p className="text-xs text-[#1A1A1A]/70 line-clamp-3 leading-relaxed mt-1 font-light">
                    {article.summary}
                  </p>
                </div>

                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-2xs text-[#1A1A1A]/60 uppercase tracking-widest font-mono">Oleh: {article.author.split(' ')[0]}</span>
                  <span className="text-xs font-semibold text-[#006A4E] group-hover:underline inline-flex items-center gap-1">
                    Baca
                    <ArrowRight size={12} className="transform group-hover:translate-x-0.5 transition-transform" />
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* 4. LAPAK KAMPUNG POTENTIALS */}
      <section className="bg-[#006A4E] text-[#FFFFF0] py-20 px-6 md:px-12 leading-relaxed">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left: Headline & Button */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <span className="text-xs text-[#FFFFF0]/80 font-bold uppercase tracking-wider">JELAJAHI LEBIH JAUH</span>
              <h2 className="text-3xl lg:text-4xl font-bold tracking-tight mt-2 text-[#FFFFF0] font-sans leading-tight">
                Temukan Produk & Potensi Lokal Desa Sido Mulyo
              </h2>
            </div>
            
            <p className="text-sm md:text-base text-[#FFFFF0]/90 font-light leading-relaxed">
              Dukung perekonomian desa dengan membeli aneka produk UMKM lokal berkualitas unggul. Mulai dari kain batik tulis halus Sido Luhur Mulyo, produk pertanian organik pegunungan, camilan khas buatan rumah yang higienis, hingga kerajinan tangan anyaman bambu yang elok.
            </p>

            <div>
              <button
                onClick={() => onPageChange('lapak')}
                className="inline-flex items-center gap-2 px-6 py-3 bg-[#FFFFF0] text-[#006A4E] hover:bg-[#FFFFF0]/90 shadow-md font-semibold rounded-lg transition-all text-sm group"
              >
                <span>Kunjungi Lapak Kampung</span>
                <ArrowRight size={16} className="transform group-hover:translate-x-1 transition-transform" />
              </button>
            </div>
          </div>

          {/* Right: Beautiful Collage Grid */}
          <div className="lg:col-span-7 grid grid-cols-2 gap-4">
            <div className="space-y-4">
              <div className="h-44 md:h-52 overflow-hidden rounded-2xl shadow-md border border-[#005a42]">
                <img 
                  src="https://images.unsplash.com/photo-1605807618218-0504ad1769d6?auto=format&fit=crop&w=600&q=80" 
                  alt="Batik tulis craft" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="h-56 md:h-64 overflow-hidden rounded-2xl shadow-md border border-[#005a42]">
                <img 
                  src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80" 
                  alt="Sido Mulyo nature" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
            <div className="space-y-4 pt-8">
              <div className="h-56 md:h-64 overflow-hidden rounded-2xl shadow-md border border-[#005a42]">
                <img 
                  src="https://images.unsplash.com/photo-1501179691627-eebe1dbad367?auto=format&fit=crop&w=600&q=80" 
                  alt="Agriculture rice crop" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="h-44 md:h-52 overflow-hidden rounded-2xl shadow-md border border-[#005a42]">
                <img 
                  src="https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?auto=format&fit=crop&w=600&q=80" 
                  alt="Sido Mulyo Mountain Scenery" 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-500"
                />
              </div>
            </div>
          </div>

        </div>
      </section>

    </div>
  );
}
