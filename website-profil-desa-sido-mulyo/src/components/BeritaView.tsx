import { useState, useMemo } from 'react';
import { NEWS_ARTICLES } from '../data';
import { NewsArticle, ArticleCategory } from '../types';
import { Search, Calendar, User, Clock, ArrowLeft, ArrowRight, Eye, SlidersHorizontal, AlertCircle } from 'lucide-react';

interface BeritaViewProps {
  initialArticle?: NewsArticle | null;
}

export default function BeritaView({ initialArticle = null }: BeritaViewProps) {
  const [selectedArticle, setSelectedArticle] = useState<NewsArticle | null>(initialArticle);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<ArticleCategory | 'Semua'>('Semua');
  const [selectedTimeFilter, setSelectedTimeFilter] = useState<string>('Semua Waktu');
  const [sortBy, setSortBy] = useState<'terbaru' | 'populer'>('terbaru');

  const categories: (ArticleCategory | 'Semua')[] = [
    'Semua',
    'Pertanian',
    'Pemerintahan',
    'UMKM',
    'Infrastruktur',
    'Kesehatan',
    'Lingkungan'
  ];

  const timeFilters = ['Semua Waktu', 'Juni 2025', 'Mei 2025'];

  // Advanced Filtering
  const filteredArticles = useMemo(() => {
    let result = [...NEWS_ARTICLES];

    // Filter by category
    if (selectedCategory !== 'Semua') {
      result = result.filter(article => article.category === selectedCategory);
    }

    // Filter by search query
    if (searchQuery.trim() !== '') {
      const query = searchQuery.toLowerCase();
      result = result.filter(article => 
        article.title.toLowerCase().includes(query) ||
        article.summary.toLowerCase().includes(query) ||
        article.content.toLowerCase().includes(query)
      );
    }

    // Filter by time
    if (selectedTimeFilter !== 'Semua Waktu') {
      result = result.filter(article => article.date.toLowerCase().includes(selectedTimeFilter.toLowerCase()));
    }

    // Sorting
    if (sortBy === 'terbaru') {
      // Custom date-based sort or ID-based (latest first)
      result.sort((a, b) => {
        // Simple comparison assuming higher ID or typical desc order inside data list
        return parseInt(b.id) - parseInt(a.id);
      });
    } else if (sortBy === 'populer') {
      result.sort((a, b) => (b.views || 0) - (a.views || 0));
    }

    return result;
  }, [searchQuery, selectedCategory, selectedTimeFilter, sortBy]);

  // Featured Highlight (Sorotan Utama) is the latest article or specifically "Panen Raya Padi Gogo 2025" (id: '1')
  const featuredArticle = useMemo(() => {
    return NEWS_ARTICLES.find(article => article.id === '1') || NEWS_ARTICLES[0];
  }, []);

  return (
    <div id="berita_desa_view" className="w-full bg-[#FFFFF0] min-h-screen text-[#1A1A1A]">
      
      {/* 2.6 Detail Berita: Dedicated full screen view inside SPA (no popup) */}
      {selectedArticle ? (
        <div id="berita_detail_section" className="max-w-4xl mx-auto py-12 px-6">
          
          {/* Breadcrumb Info */}
          <div className="flex items-center gap-1.5 text-xs text-[#1A1A1A]/60 mb-6 font-sans">
            <span>Beranda</span>
            <span>&rsaquo;</span>
            <button 
              onClick={() => setSelectedArticle(null)} 
              className="hover:text-[#006A4E] transition-colors font-medium"
            >
              Berita Desa
            </button>
            <span>&rsaquo;</span>
            <span className="text-[#006A4E] truncate max-w-xs">{selectedArticle.title}</span>
          </div>

          {/* Back button */}
          <button
            id="back_to_list_btn"
            onClick={() => setSelectedArticle(null)}
            className="inline-flex items-center gap-2 mb-8 text-[#006A4E] hover:text-[#00553e] font-semibold text-sm group focus:outline-none"
          >
            <ArrowLeft size={16} className="transform group-hover:-translate-x-1 transition-transform" />
            <span>Kembali ke Daftar Berita</span>
          </button>

          {/* Article Header Metadata */}
          <div className="space-y-4 mb-8">
            <span className="inline-block px-3 py-1 bg-[#006A4E] text-[#FFFFF0] text-xs font-semibold tracking-wider rounded-md uppercase">
              {selectedArticle.category}
            </span>
            <h1 className="text-2xl md:text-4xl font-bold tracking-tight text-[#1A1A1A] leading-tight font-sans">
              {selectedArticle.title}
            </h1>
            
            {/* Informasi Rilis */}
            <div className="flex flex-wrap items-center gap-6 text-xs text-[#1A1A1A]/70 pt-2 border-b border-gray-100 pb-4">
              <div className="flex items-center gap-1.5">
                <Calendar size={14} className="text-[#006A4E]" />
                <span>Rilis: {selectedArticle.date}</span>
              </div>
              <div className="flex items-center gap-1.5">
                <Eye size={14} className="text-[#006A4E]" />
                <span>{selectedArticle.views || 120} dibaca</span>
              </div>
              <div className="flex items-center gap-1.5">
                <User size={14} className="text-[#006A4E]" />
                <span>Oleh: {selectedArticle.author}</span>
              </div>
              <div className="flex items-center gap-1.5 text-[#006A4E] font-medium">
                <Clock size={14} />
                <span>Informasi Resmi Sido Mulyo</span>
              </div>
            </div>
          </div>

          {/* Gambar Berita */}
          <div className="w-full h-[280px] md:h-[450px] rounded-2xl overflow-hidden shadow-md mb-8 border border-gray-150">
            <img 
              src={selectedArticle.image} 
              alt={selectedArticle.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Deskripsi Berita & Full Content */}
          <div className="prose max-w-none text-base leading-relaxed text-[#1A1A1A]/95 text-justify pt-2 space-y-6">
            {/* Highlights lead paragraph */}
            <p className="text-lg font-medium text-[#006A4E]/90 italic leading-relaxed font-sans border-l-4 border-[#006A4E] pl-4">
              {selectedArticle.summary}
            </p>
            
            {selectedArticle.content.split('\n\n').map((paragraph, index) => (
              <p key={index} className="text-[#1A1A1A]/80 leading-relaxed font-light">
                {paragraph}
              </p>
            ))}
          </div>

          {/* Navigation/Return Block */}
          <div className="mt-12 pt-6 border-t border-gray-200 flex justify-between items-center bg-[#F5F7F6] p-6 rounded-2xl">
            <div>
              <p className="text-xs font-semibold text-[#006A4E]">Informasi Transparan & Akuntabel</p>
              <p className="text-2xs text-[#1A1A1A]/60 mt-1">Kami menghadirkan berita terkini dari seluruh pelosok Desa Sido Mulyo.</p>
            </div>
            <button
              onClick={() => setSelectedArticle(null)}
              className="px-5 py-2.5 bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-semibold rounded-lg transition-all"
            >
              Lihat Berita Lainnya
            </button>
          </div>
        </div>
      ) : (
        // NEWS LIST VIEW (MAIN PAGE)
        <div>
          {/* Header Jumbotron */}
          <section className="bg-[#006A4E] text-[#FFFFF0] py-16 px-6 md:px-12 relative overflow-hidden">
            <div className="max-w-7xl mx-auto relative z-10">
              <div className="flex items-center gap-1.5 text-xs text-[#FFFFF0]/80 mb-3 font-sans">
                <span>Beranda</span>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#FFFFF0]">Berita Desa</span>
              </div>
              <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#FFFFF0] mt-1 font-sans">
                Berita & Informasi Desa
              </h2>
              <p className="text-sm md:text-base font-light text-[#FFFFF0]/90 mt-3 leading-relaxed max-w-2xl">
                Informasi terkini seputar kegiatan, pembangunan, dan pengumuman Kampung Sido Mulyo
              </p>
            </div>
          </section>

          {/* Advanced Search & Filtering Section */}
          <section className="max-w-7xl mx-auto py-8 px-6 md:px-12">
            
            {/* Search Input, Filters and Category Bar */}
            <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-200/60 shadow-xs mb-10 space-y-4">
              
              <div className="flex flex-col md:flex-row gap-4 items-stretch md:items-center justify-between">
                
                {/* Search query field (2.1 Advance Search) */}
                <div className="relative flex-1">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#1A1A1A]/40" size={16} />
                  <input
                    type="text"
                    placeholder="Cari berita, pengumuman, kegiatan..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#FFFFF0] text-sm text-[#1A1A1A] pl-10 pr-4 py-2.5 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E]/30 focus:border-[#006A4E] transition-all placeholder-[#1A1A1A]/40"
                  />
                </div>

                {/* Date Dropdown Filter and Sort Control (2.1 Advanced Time and Sorting) */}
                <div className="flex flex-wrap items-center gap-3">
                  
                  {/* Select Waktu */}
                  <div className="flex items-center gap-1.5 bg-[#FFFFF0] py-1.5 px-3 rounded-lg border border-gray-200">
                    <SlidersHorizontal size={14} className="text-[#006A4E]" />
                    <select
                      value={selectedTimeFilter}
                      onChange={(e) => setSelectedTimeFilter(e.target.value)}
                      className="bg-transparent text-xs text-[#1A1A1A]/80 focus:outline-none cursor-pointer"
                    >
                      {timeFilters.map(filter => (
                        <option key={filter} value={filter}>{filter}</option>
                      ))}
                    </select>
                  </div>

                  {/* Select Sort */}
                  <div className="flex items-center gap-1.5 bg-[#FFFFF0] py-1.5 px-3 rounded-lg border border-gray-200">
                    <span className="text-xs text-[#1A1A1A]/50">Urutkan:</span>
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as 'terbaru' | 'populer')}
                      className="bg-transparent text-xs text-[#1A1A1A]/80 font-medium focus:outline-none cursor-pointer"
                    >
                      <option value="terbaru">Terbaru</option>
                      <option value="populer">Terpopuler</option>
                    </select>
                  </div>

                  {/* Reset Filters button if any is active */}
                  {(searchQuery || selectedCategory !== 'Semua' || selectedTimeFilter !== 'Semua Waktu') && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('Semua');
                        setSelectedTimeFilter('Semua Waktu');
                      }}
                      className="text-xs text-[#006A4E] hover:underline hover:text-[#00553e] font-semibold"
                    >
                      Reset Filter
                    </button>
                  )}

                </div>

              </div>

              {/* 2.4 Kategori Berita: Horizontal Filter List */}
              <div className="flex items-center gap-2 flex-wrap pt-2 border-t border-gray-200/55">
                {categories.map((cat) => {
                  const isActive = selectedCategory === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => setSelectedCategory(cat)}
                      className={`px-4 py-2 text-xs font-medium rounded-lg transition-all border ${
                        isActive
                          ? 'bg-[#006A4E] text-[#FFFFF0] border-[#006A4E] shadow-sm'
                          : 'bg-[#FFFFF0] text-[#1A1A1A]/80 border-gray-200 hover:border-[#006A4E]/30'
                      }`}
                    >
                      {cat}
                    </button>
                  );
                })}
              </div>

            </div>

            {/* 2.2 Sorotan Utama (Featured Highlight) */}
            {/* Show only if view is default (all tags, empty search) to maintain clean spotlight look */}
            {selectedCategory === 'Semua' && searchQuery.trim() === '' && selectedTimeFilter === 'Semua Waktu' && featuredArticle && (
              <div id="sorotan_utama_section" className="mb-12">
                <h3 className="text-xs font-semibold tracking-wider text-[#006A4E] uppercase mb-4">
                  SOROTAN UTAMA
                </h3>
                
                <div 
                  onClick={() => setSelectedArticle(featuredArticle)}
                  className="bg-[#FFFFF0] rounded-2xl overflow-hidden border border-gray-200/80 hover:border-[#006A4E]/30 shadow-xs hover:shadow-lg transition-all grid grid-cols-1 lg:grid-cols-12 cursor-pointer group"
                >
                  {/* Image Column */}
                  <div className="relative h-64 lg:h-auto lg:col-span-6 bg-gray-100 overflow-hidden">
                    <img 
                      src={featuredArticle.image} 
                      alt={featuredArticle.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500"
                    />
                    <span className="absolute top-4 left-4 bg-[#006A4E] text-[#FFFFF0] text-xs font-bold px-3 py-1.5 rounded-lg shadow-sm">
                      {featuredArticle.category}
                    </span>
                  </div>

                  {/* Text Column */}
                  <div className="p-8 lg:p-12 lg:col-span-6 flex flex-col justify-between">
                    <div className="space-y-4">
                      {/* Release date & Reads */}
                      <div className="flex items-center gap-4 text-xs text-[#1A1A1A]/60">
                        <div className="flex items-center gap-1">
                          <Calendar size={13} className="text-[#006A4E]" />
                          <span>{featuredArticle.date}</span>
                        </div>
                        <div className="flex items-center gap-1">
                          <Eye size={13} className="text-[#006A4E]" />
                          <span>{featuredArticle.views || 342} dibaca</span>
                        </div>
                      </div>

                      {/* Judul Berita */}
                      <h4 className="text-xl md:text-3xl font-bold font-sans text-[#1A1A1A] group-hover:text-[#006A4E] transition-colors leading-tight">
                        {featuredArticle.title}
                      </h4>

                      {/* Deskripsi Berita Cuplikan */}
                      <p className="text-sm md:text-base text-[#1A1A1A]/70 line-clamp-3 leading-relaxed font-light">
                        {featuredArticle.summary}
                      </p>
                    </div>

                    <div className="mt-6 pt-6 border-t border-gray-150 flex items-center justify-between">
                      <span className="text-xs text-[#1A1A1A]/50 font-mono">Penulis: {featuredArticle.author}</span>
                      <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#006A4E] group-hover:underline">
                        Baca Selengkapnya
                        <ArrowRight size={14} className="transform group-hover:translate-x-0.5 transition-transform" />
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* 2.3 List Semua Berita */}
            <div id="semua_berita_section" className="space-y-6">
              <div className="flex items-center justify-between border-b border-gray-200/60 pb-3">
                <h3 className="text-xs font-semibold tracking-wider text-[#006A4E] uppercase">
                  SEMUA BERITA ({filteredArticles.length})
                </h3>
              </div>

              {filteredArticles.length > 0 ? (
                <div id="berita_grid" className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                  {filteredArticles.map((article) => (
                    <article 
                      key={article.id} 
                      onClick={() => setSelectedArticle(article)}
                      className="bg-[#FFFFF0] rounded-xl overflow-hidden border border-[#E5E7EB] hover:border-[#006A4E]/30 shadow-xs hover:shadow-md transition-all flex flex-col group cursor-pointer"
                    >
                      {/* Gambar Berita */}
                      <div className="relative h-48 overflow-hidden bg-gray-100 shrink-0">
                        <img 
                          src={article.image} 
                          alt={article.title}
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                        />
                        <span className="absolute top-4 left-4 inline-block px-2.5 py-1 bg-[#006A4E] ... text-[#FFFFF0] text-2xs font-semibold tracking-wider rounded-md uppercase">
                          {article.category}
                        </span>
                      </div>

                      {/* Content Card area */}
                      <div className="p-6 flex flex-col flex-1 justify-between">
                        <div className="flex flex-col gap-2">
                          
                          {/* Tanggal & View count Metainfo */}
                          <div className="flex items-center justify-between text-xs text-[#1A1A1A]/60 mb-1">
                            <div className="flex items-center gap-1">
                              <Calendar size={12} className="text-[#006A4E]" />
                              <span>{article.date}</span>
                            </div>
                            <div className="flex items-center gap-1">
                              <Eye size={12} className="text-[#006A4E]" />
                              <span>{article.views || 90} dibaca</span>
                            </div>
                          </div>

                          {/* Judul Berita */}
                          <h3 className="font-semibold text-base text-[#1A1A1A] group-hover:text-[#006A4E] tracking-tight leading-snug line-clamp-2 transition-all">
                            {article.title}
                          </h3>

                          {/* Deskripsi Berita Cuplikan */}
                          <p className="text-xs text-[#1A1A1A]/70 line-clamp-3 leading-relaxed mt-1 font-light">
                            {article.summary}
                          </p>
                        </div>

                        {/* Read More button trigger page change */}
                        <div className="mt-5 pt-4 border-t border-gray-100 flex items-center justify-between text-2xs">
                          <span className="text-[#1A1A1A]/50 font-mono">Oleh: {article.author.split(' ')[0]}</span>
                          <span className="text-xs font-semibold text-[#006A4E] group-hover:underline inline-flex items-center gap-1">
                            Selengkapnya
                            <ArrowRight size={12} className="transform group-hover:translate-x-0.5 transition-transform" />
                          </span>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              ) : (
                <div className="bg-[#FFFFF0] border border-gray-200 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                  <AlertCircle size={40} className="text-[#006A4E]/60 mb-3" />
                  <h3 className="text-base font-semibold text-[#1A1A1A]">Pencarian Tidak Ditemukan</h3>
                  <p className="text-xs text-[#1A1A1A]/60 mt-1 max-w-sm">
                    Kriteria kata kunci, kategori, atau penyaringan waktu yang Anda pilih tidak memiliki hasil publikasi di database.
                  </p>
                  <button
                    onClick={() => {
                      setSearchQuery('');
                      setSelectedCategory('Semua');
                      setSelectedTimeFilter('Semua Waktu');
                    }}
                    className="mt-4 px-4 py-2 bg-[#006A4E] text-[#FFFFF0] text-xs font-semibold rounded-lg hover:bg-[#00553e] transition-all"
                  >
                    Reset Filter Pencarian
                  </button>
                </div>
              )}
            </div>

          </section>
        </div>
      )}

    </div>
  );
}
