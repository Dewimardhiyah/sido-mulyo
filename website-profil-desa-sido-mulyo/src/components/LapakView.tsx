import { useState, useMemo } from 'react';
import { PRODUCTS } from '../data';
import { Product, ProductCategory } from '../types';
import { 
  Search, 
  ShoppingBag, 
  Phone, 
  ArrowUpRight, 
  AlertCircle, 
  X, 
  ArrowLeft, 
  Star, 
  Share2, 
  Facebook, 
  Twitter, 
  Link, 
  MapPin, 
  Calendar, 
  CheckCircle2, 
  XCircle, 
  Sparkles,
  Check,
  Send,
  MoreVertical,
  HelpCircle,
  Clock
} from 'lucide-react';

export default function LapakView() {
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<ProductCategory | 'Semua'>('Semua');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState<'terbaru' | 'populer' | 'harga-rendah' | 'harga-tinggi'>('populer');
  
  // Checkout Modal State
  const [activeContactProduct, setActiveContactProduct] = useState<Product | null>(null);
  const [buyerName, setBuyerName] = useState('');
  const [buyerQuantity, setBuyerQuantity] = useState('1');
  const [customNotes, setCustomNotes] = useState('');
  
  // Share Alert state toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const categories: (ProductCategory | 'Semua')[] = [
    'Semua',
    'Pertanian',
    'Makanan',
    'Kerajinan',
    'Jasa'
  ];

  const categoryLabels: Record<ProductCategory | 'Semua', { label: string; icon: string }> = {
    'Semua': { label: 'Semua Produk', icon: '🛍️' },
    'Pertanian': { label: 'Pertanian & Pangan', icon: '🌾' },
    'Makanan': { label: 'Kuliner Lokal', icon: '🍲' },
    'Kerajinan': { label: 'Kerajinan Tangan', icon: '🎨' },
    'Jasa': { label: 'Jasa & Potensi', icon: '💼' }
  };

  const filteredProducts = useMemo(() => {
    let result = PRODUCTS.filter((p) => {
      const matchSearch = 
        p.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
        p.seller.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.category.toLowerCase().includes(searchQuery.toLowerCase()) ||
        p.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      const matchCategory = selectedCategory === 'Semua' || p.category === selectedCategory;
      
      return matchSearch && matchCategory;
    });

    // Sorting logic
    if (sortBy === 'terbaru') {
      // Just keep raw sequence (newest first or id descending)
      result = [...result].sort((a, b) => b.id.localeCompare(a.id));
    } else if (sortBy === 'populer') {
      result = [...result].sort((a, b) => (b.soldCount || 0) - (a.soldCount || 0));
    } else if (sortBy === 'harga-rendah') {
      result = [...result].sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, '')) || 0;
        const priceB = parseInt(b.price.replace(/[^0-9]/g, '')) || 0;
        return priceA - priceB;
      });
    } else if (sortBy === 'harga-tinggi') {
      result = [...result].sort((a, b) => {
        const priceA = parseInt(a.price.replace(/[^0-9]/g, '')) || 0;
        const priceB = parseInt(b.price.replace(/[^0-9]/g, '')) || 0;
        return priceB - priceA;
      });
    }

    return result;
  }, [searchQuery, selectedCategory, sortBy]);

  // Products from same seller (TRUE Produk Lainnya)
  const relatedProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return PRODUCTS.filter(
      (p) => p.seller === selectedProduct.seller && p.id !== selectedProduct.id
    );
  }, [selectedProduct]);

  // Fallback recommended products if same seller doesn't have other products
  const recommendedCategoryProducts = useMemo(() => {
    if (!selectedProduct) return [];
    return PRODUCTS.filter(
      (p) => p.category === selectedProduct.category && p.id !== selectedProduct.id
    ).slice(0, 3);
  }, [selectedProduct]);

  // Construct dynamic WhatsApp redirection link
  const waLink = useMemo(() => {
    if (!activeContactProduct) return '';
    const quantityText = buyerQuantity ? `${buyerQuantity} ${activeContactProduct.unit}` : `1 ${activeContactProduct.unit}`;
    const nameIntro = buyerName ? `Nama saya *${buyerName}*` : 'Saya pengunjung Website Resmi Desa Sido Mulyo';
    const notesIntro = customNotes ? `\nCatatan tambahan: _${customNotes}_` : '';
    
    const message = `Halo, ${nameIntro}.\n\nSaya tertarik untuk memesan produk *${activeContactProduct.name}* (${activeContactProduct.price}/${activeContactProduct.unit}) dari toko Anda *${activeContactProduct.seller}* yang tertera di Lapak Kampung Desa Sido Mulyo.\nJumlah pesanan: *${quantityText}*${notesIntro}\n\nApakah stok tersedia? Bagaimana prosedur pengiriman selanjutnya? Terima kasih.`;
    
    return `https://wa.me/${activeContactProduct.phone}?text=${encodeURIComponent(message)}`;
  }, [activeContactProduct, buyerName, buyerQuantity, customNotes]);

  const handleResetModalInputs = () => {
    setBuyerName('');
    setBuyerQuantity('1');
    setCustomNotes('');
    setActiveContactProduct(null);
  };

  const handleShare = (product: Product, platform: 'copy' | 'facebook' | 'twitter' | 'whatsapp') => {
    const shareUrl = window.location.href;
    const shareText = `Yuk, dukung produk lokal Desa Sido Mulyo! Beli "${product.name}" buatan ${product.seller} hanya seharga ${product.price}/${product.unit} di Lapak Kampung Desa Sido Mulyo.`;
    
    if (platform === 'copy') {
      const copySuccess = copyToClipboard(`${shareText} Info lengkap: ${shareUrl}`);
      if (copySuccess) {
        triggerToast('Tautan produk berhasil disalin!');
      } else {
        triggerToast('Gagal menyalin tautan.');
      }
    } else if (platform === 'facebook') {
      window.open(`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(shareUrl)}`, '_blank');
    } else if (platform === 'twitter') {
      window.open(`https://twitter.com/intent/tweet?url=${encodeURIComponent(shareUrl)}&text=${encodeURIComponent(shareText)}`, '_blank');
    } else if (platform === 'whatsapp') {
      window.open(`https://api.whatsapp.com/send?text=${encodeURIComponent(shareText + ' ' + shareUrl)}`, '_blank');
    }
  };

  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3000);
  };

  const copyToClipboard = (text: string) => {
    try {
      navigator.clipboard.writeText(text);
      return true;
    } catch (err) {
      const textArea = document.createElement("textarea");
      textArea.value = text;
      textArea.style.top = "0";
      textArea.style.left = "0";
      textArea.style.position = "fixed";
      document.body.appendChild(textArea);
      textArea.focus();
      textArea.select();
      try {
        document.execCommand('copy');
        document.body.removeChild(textArea);
        return true;
      } catch (e) {
        document.body.removeChild(textArea);
        return false;
      }
    }
  };

  return (
    <div id="lapak_desa_view" className="w-full bg-[#FFFFF0] min-h-screen text-[#1A1A1A] pb-24">
      
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 bg-[#006A4E] text-[#FFFFF0] py-3 px-5 rounded-xl shadow-lg flex items-center gap-2 z-50 animate-bounce font-medium text-xs">
          <Check size={16} />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* Header Jumbotron */}
      <section className="bg-[#006A4E] text-[#FFFFF0] py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-1.5 text-xs text-[#FFFFF0]/80 mb-3 font-sans">
            <span>Beranda</span>
            <span>&rsaquo;</span>
            <button 
              onClick={() => setSelectedProduct(null)} 
              className="hover:underline text-[#FFFFF0]/80 focus:outline-none"
            >
              Lapak Kampung
            </button>
            {selectedProduct && (
              <>
                <span>&rsaquo;</span>
                <span className="font-semibold text-[#FFFFF0] truncate max-w-[180px] md:max-w-xs">{selectedProduct.name}</span>
              </>
            )}
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#FFFFF0] mt-1 font-sans">
            Lapak Kampung Sido Mulyo
          </h2>
          <p className="text-sm md:text-base font-light text-[#FFFFF0]/90 mt-3 leading-relaxed max-w-2xl">
            Temukan produk UMKM, hasil tani, kerajinan, dan kuliner lokal unggulan berkualitas buatan warga asli Desa Sido Mulyo.
          </p>
        </div>
      </section>

      {/* Main Container */}
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-10">

        {/* 1. DETAIL VIEW MODE */}
        {selectedProduct ? (
          <div className="space-y-12">
            {/* Back Navigation Bar */}
            <div>
              <button
                onClick={() => setSelectedProduct(null)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#006A4E] hover:text-[#00553e] transition-colors focus:outline-none py-1 group"
              >
                <ArrowLeft size={16} className="transform group-hover:-translate-x-0.5 transition-transform" />
                <span>Kembali ke Lapak</span>
              </button>
            </div>

            {/* Product Details Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Left Column: Image & Description */}
              <div className="lg:col-span-7 space-y-8">
                {/* Product Image */}
                <div className="relative h-[280px] sm:h-[400px] md:h-[480px] rounded-2xl overflow-hidden bg-white border border-gray-200 shadow-xs">
                  <img 
                    src={selectedProduct.image} 
                    alt={selectedProduct.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute top-4 left-4 bg-[#006A4E] text-[#FFFFF0] text-2xs font-extrabold tracking-widest uppercase px-3 py-1.5 rounded-lg shadow-sm">
                    {categoryLabels[selectedProduct.category].icon} {categoryLabels[selectedProduct.category].label}
                  </span>
                </div>

                {/* Deskripsi Produk */}
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-200/70">
                  <h3 className="text-base font-bold text-slate-800 tracking-tight mb-4 border-b border-gray-200 pb-2">
                    Deskripsi Produk
                  </h3>
                  <p className="text-sm text-[#1A1A1A]/80 leading-relaxed font-light space-y-4">
                    {selectedProduct.description}
                  </p>
                  
                  {/* Detailed features specification list */}
                  <div className="mt-6 pt-4 border-t border-gray-200 grid grid-cols-2 md:grid-cols-3 gap-4">
                    <div>
                      <span className="text-4xs uppercase tracking-widest text-slate-400 font-extrabold block">Kategori</span>
                      <span className="text-xs font-semibold text-slate-700 block mt-0.5">{selectedProduct.category}</span>
                    </div>
                    <div>
                      <span className="text-4xs uppercase tracking-widest text-slate-400 font-extrabold block">Satuan Jual</span>
                      <span className="text-xs font-semibold text-slate-700 block mt-0.5">Per {selectedProduct.unit}</span>
                    </div>
                    <div>
                      <span className="text-4xs uppercase tracking-widest text-slate-400 font-extrabold block">Status Ketersediaan</span>
                      <span className={`text-xs font-bold block mt-0.5 ${selectedProduct.isAvailable ? 'text-green-600' : 'text-red-500'}`}>
                        {selectedProduct.isAvailable ? 'Tersedia' : 'Kosong'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Right Column: Checkout Widget & Seller Info */}
              <div className="lg:col-span-5 space-y-6">
                
                {/* Core Sales, Price & Checkout Card */}
                <div className="bg-white p-6 rounded-2xl border border-gray-300/60 shadow-xs space-y-6">
                  
                  {/* Sub Header Badge/Availability */}
                  <div className="flex justify-between items-center">
                    <span className="inline-block px-3 py-1 bg-[#006A4E]/10 text-[#006A4E] text-2xs font-extrabold rounded-md uppercase">
                      {selectedProduct.category}
                    </span>
                    <div className="flex items-center gap-1.5 text-xs">
                      {selectedProduct.isAvailable ? (
                        <>
                          <CheckCircle2 size={14} className="text-green-600" />
                          <span className="text-green-600 font-semibold">Tersedia</span>
                        </>
                      ) : (
                        <>
                          <XCircle size={14} className="text-red-500" />
                          <span className="text-red-500 font-semibold">Stok Kosong</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Title & Star Rating */}
                  <div className="space-y-2">
                    <h1 className="text-xl md:text-2xl font-bold text-slate-800 tracking-tight leading-tight">
                      {selectedProduct.name}
                    </h1>
                    
                    {/* Star feedback */}
                    <div className="flex items-center gap-2">
                      <div className="flex items-center gap-0.5 text-yellow-400">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            size={14} 
                            className={i < Math.floor(selectedProduct.rating || 4.5) ? "fill-current" : "text-gray-300"} 
                          />
                        ))}
                      </div>
                      <span className="text-xs font-semibold text-slate-700">
                        {selectedProduct.rating || '4.8'}
                      </span>
                      <span className="text-xs text-slate-400">
                        ({selectedProduct.soldCount || '120'} terjual)
                      </span>
                    </div>
                  </div>

                  {/* Price Block */}
                  <div className="bg-[#F5F7F6]/60 p-4 rounded-xl border border-gray-150">
                    <span className="text-4xs uppercase tracking-wider text-slate-500 font-extrabold block">Harga Jual</span>
                    <div className="flex items-baseline gap-1.5 mt-1">
                      <span className="text-2xl md:text-3xl font-extrabold text-[#006A4E]">
                        {selectedProduct.price}
                      </span>
                      {selectedProduct.price !== 'Hubungi untuk Penawaran' && (
                        <span className="text-sm font-medium text-slate-500">
                          / {selectedProduct.unit}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Checkout Action */}
                  <div className="pt-2">
                    {selectedProduct.isAvailable ? (
                      <button
                        onClick={() => setActiveContactProduct(selectedProduct)}
                        className="w-full py-4 bg-[#006A4E] hover:bg-[#00553e] text-[#FFFFF0] hover:text-[#FFFFF0] text-sm font-extrabold uppercase tracking-wider rounded-xl transition-all shadow-md flex items-center justify-center gap-2 scale-100 active:scale-98"
                      >
                        <Phone size={16} />
                        <span>Pesan Sekarang</span>
                      </button>
                    ) : (
                      <div className="w-full py-4 bg-gray-100 text-slate-400 text-xs font-bold text-center rounded-xl border border-gray-200 uppercase tracking-widest">
                        Stok Produk Habis
                      </div>
                    )}
                  </div>

                  {/* 5.6 Social Share Button Row */}
                  <div className="pt-4 border-t border-gray-150 space-y-3">
                    <span className="text-3xs uppercase tracking-widest font-extrabold text-slate-400 block">Bagikan Produk</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleShare(selectedProduct, 'copy')}
                        className="flex-1 py-2 px-3 bg-white hover:bg-gray-50 border border-gray-200 rounded-lg text-xs font-bold text-slate-700 flex items-center justify-center gap-1.5 active:scale-98 shadow-2xs transition-all"
                      >
                        <Link size={13} />
                        <span>Salin Link</span>
                      </button>
                      
                      <button
                        onClick={() => handleShare(selectedProduct, 'facebook')}
                        className="w-10 h-10 bg-blue-100 hover:bg-blue-200 text-blue-700 rounded-lg flex items-center justify-center transition-colors active:scale-95"
                        title="Bagikan ke Facebook"
                      >
                        <Facebook size={16} className="fill-current" />
                      </button>

                      <button
                        onClick={() => handleShare(selectedProduct, 'twitter')}
                        className="w-10 h-10 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-lg flex items-center justify-center transition-colors active:scale-95"
                        title="Bagikan ke Twitter / X"
                      >
                        <Twitter size={16} className="fill-current" />
                      </button>

                      <button
                        onClick={() => handleShare(selectedProduct, 'whatsapp')}
                        className="w-10 h-10 bg-green-100 hover:bg-green-200 text-green-700 rounded-lg flex items-center justify-center transition-colors active:scale-95"
                        title="Bagikan ke WhatsApp"
                      >
                        <Phone size={16} />
                      </button>
                    </div>
                  </div>

                </div>

                {/* 5.4 Informasi Pelapak Card */}
                <div className="bg-[#F5F7F6] p-6 rounded-2xl border border-gray-200/80 space-y-4">
                  <h3 className="text-2xs uppercase tracking-widest font-extrabold text-slate-500 border-b border-gray-200 pb-2">
                    Informasi Pelapak / Penjual
                  </h3>
                  
                  <div className="flex items-start gap-3">
                    <div className="w-12 h-12 bg-[#006A4E]/10 rounded-xl flex items-center justify-center text-[#006A4E] shrink-0 font-bold text-lg border border-[#006A4E]/20">
                      {selectedProduct.seller.charAt(0)}
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-slate-800 leading-tight">
                        {selectedProduct.seller}
                      </h4>
                      <span className="inline-flex items-center gap-1 px-1.5 py-0.5 bg-green-50 text-green-700 text-4xs font-bold uppercase rounded-md border border-green-200 mt-1">
                        ✓ Terverifikasi Aktif
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 text-xs text-slate-600 space-y-2 font-light">
                    <div className="flex items-center gap-2">
                      <MapPin size={13} className="text-[#006A4E]" />
                      <span>{selectedProduct.sellerAddress || 'Dusun Krajan, Desa Sido Mulyo'}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Calendar size={13} className="text-[#006A4E]" />
                      <span>Aktif Sejak Tahun {selectedProduct.sellerSince || '2020'}</span>
                    </div>
                  </div>
                </div>

              </div>
              
            </div>

            {/* 5.4 Produk Lainnya / Rekomendasi Grid */}
            <div className="border-t border-gray-200 pt-10 space-y-6">
              <div className="flex flex-col md:flex-row md:items-center justify-between border-b border-gray-200 pb-3">
                <h3 className="text-base md:text-lg font-bold text-slate-800 font-sans tracking-tight">
                  {relatedProducts.length > 0 
                    ? `Produk Lainnya dari ${selectedProduct.seller}` 
                    : 'Rekomendasi Produk Lain Khusus Untuk Anda'}
                </h3>
                <span className="text-xs text-slate-400 mt-1 md:mt-0">Meningkatkan transaksi ekonomi mikro lokal</span>
              </div>

              {/* Grid of related items */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {(relatedProducts.length > 0 ? relatedProducts : recommendedCategoryProducts).map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      setSelectedProduct(product);
                      window.scrollTo({ top: 0, behavior: 'smooth' });
                    }}
                    className="bg-[#FFFFF0] border border-gray-200 hover:border-[#006A4E]/30 rounded-xl overflow-hidden shadow-2xs hover:shadow-sm cursor-pointer transition-all flex flex-col justify-between group"
                  >
                    <div className="relative h-44 bg-slate-50 overflow-hidden shrink-0">
                      <img 
                        src={product.image} 
                        alt={product.name} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-300"
                      />
                      <span className="absolute top-3 left-3 inline-block px-1.5 py-0.5 bg-[#FFFFF0] text-[#006A4E] text-4xs font-bold rounded-sm uppercase border border-[#006A4E]/20">
                        {product.category}
                      </span>
                    </div>

                    <div className="p-4 flex flex-col justify-between flex-1 space-y-3">
                      <div>
                        <span className="text-4xs text-[#1A1A1A]/50 uppercase tracking-widest block font-mono">Penjual: {product.seller}</span>
                        <h4 className="font-bold text-sm text-slate-800 tracking-tight leading-snug mt-1 group-hover:text-[#006A4E] transition-colors line-clamp-1">
                          {product.name}
                        </h4>
                        <div className="flex items-baseline gap-1 mt-1">
                          <span className="text-xs font-bold text-[#006A4E]">{product.price}</span>
                          <span className="text-3xs text-slate-400">/ {product.unit}</span>
                        </div>
                      </div>

                      <div className="pt-2 border-t border-gray-100 flex items-center justify-between">
                        <span className="text-4xs text-slate-400 mt-0.5 flex items-center gap-1">
                          ⭐ {product.rating || '4.8'} ({product.soldCount || '40'}+ sold)
                        </span>
                        <span className="text-2xs font-bold text-[#006A4E] group-hover:underline">Lihat Detail &rsaquo;</span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>
        ) : (
          
          // 2. CATALOG VIEW MODE
          <div className="space-y-8 animate-fadeIn">
            
            {/* White Rounded Parent Search & Categories Banner wrapper */}
            <div className="bg-white p-6 rounded-2xl border border-gray-200 shadow-xs space-y-6">
              
              {/* Advance Search and select block (5.2 Advance Search) */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
                
                {/* Search Text Input */}
                <div className="relative lg:col-span-6">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
                  <input
                    type="text"
                    placeholder="Cari produk berdasakan nama, pelapak, deskripsi, atau kategori..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="w-full bg-[#F5F7F6] text-sm text-[#1A1A1A] pl-10 pr-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#006A4E]/20 focus:border-[#006A4E] transition-all placeholder-[#1A1A1A]/40 font-light"
                  />
                </div>

                {/* Sort Order Selector */}
                <div className="relative lg:col-span-3">
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value as any)}
                    className="w-full bg-[#F5F7F6] text-xs text-[#1A1A1A]/80 font-semibold px-4 py-3.5 rounded-xl border border-gray-200 focus:outline-none focus:border-[#006A4E]/40 appearance-none cursor-pointer"
                  >
                    <option value="populer">Terpopuler (Penjualan Terbanyak)</option>
                    <option value="terbaru">Produk Rilis Terbaru</option>
                    <option value="harga-rendah">Harga Terendah ke Tinggi</option>
                    <option value="harga-tinggi">Harga Tertinggi ke Rendah</option>
                  </select>
                  <div className="pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-3xs">
                    ▼
                  </div>
                </div>

                {/* Action Reset shortcut */}
                <div className="lg:col-span-3 flex items-center justify-end">
                  {(searchQuery || selectedCategory !== 'Semua') && (
                    <button
                      onClick={() => {
                        setSearchQuery('');
                        setSelectedCategory('Semua');
                        setSortBy('populer');
                      }}
                      className="w-full lg:w-auto px-4 py-3 bg-[#006A4E]/10 hover:bg-[#006A4E]/20 text-[#006A4E] text-xs font-bold rounded-xl transition-all"
                    >
                      Reset Filter Pencarian
                    </button>
                  )}
                </div>

              </div>

              {/* 5.1 Kategori Produk - Horizontal Select Tabs with custom icons */}
              <div className="pt-4 border-t border-gray-150">
                <span className="text-4xs uppercase tracking-widest font-extrabold text-slate-400 block mb-3">Kelompok Jenis UMKM</span>
                <div className="flex flex-wrap items-center gap-2">
                  {categories.map((cat) => {
                    const isCatActive = selectedCategory === cat;
                    const catInfo = categoryLabels[cat];
                    return (
                      <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2.5 text-xs font-semibold rounded-lg transition-all border flex items-center gap-1.5 focus:outline-none ${
                          isCatActive
                            ? 'bg-[#006A4E] text-[#FFFFF0] border-[#006A4E] shadow-sm'
                            : 'bg-[#F5F7F6] text-[#1A1A1A]/80 border-gray-200 hover:border-[#006A4E]/30 hover:bg-white'
                        }`}
                      >
                        <span className="text-sm">{catInfo.icon}</span>
                        <span>{catInfo.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* Catalog Info Counter */}
            <div className="flex items-center justify-between border-b border-gray-200 pb-2">
              <h3 className="text-xs font-semibold tracking-wider text-[#006A4E] uppercase">
                {filteredProducts.length} PRODUK DESA TERSEDIA
              </h3>
              <span className="text-3xs text-slate-400">Menampilkan produk UMKM Sido Mulyo</span>
            </div>

            {/* Catalog list grid (5.3 Katalog Produk) */}
            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {filteredProducts.map((p) => {
                  const uiCat = categoryLabels[p.category];
                  return (
                    <div 
                      key={p.id}
                      className="bg-[#FFFFF0] border border-[#E5E7EB] hover:border-[#006A4E]/30 rounded-2xl overflow-hidden shadow-xs hover:shadow-md transition-all flex flex-col group justify-between"
                    >
                      {/* Product photo with category and avail badges */}
                      <div className="relative h-56 bg-slate-50 overflow-hidden shrink-0">
                        <img 
                          src={p.image} 
                          alt={p.name} 
                          referrerPolicy="no-referrer"
                          className="w-full h-full object-cover group-hover:scale-102 transition-transform duration-300"
                        />
                        <span className="absolute top-4 left-4 inline-block px-2.5 py-1 bg-[#FFFFF0] text-[#006A4E] text-4xs font-bold tracking-wider rounded-md uppercase border border-gray-200/50 shadow-sm font-sans">
                          {uiCat.icon} {uiCat.label}
                        </span>
                        
                        {!p.isAvailable && (
                          <span className="absolute top-4 right-4 inline-block px-2.5 py-1 bg-red-500 text-white text-4xs font-bold tracking-wider rounded-md uppercase shadow-sm">
                            Kosong
                          </span>
                        )}
                      </div>

                      {/* Core descriptions */}
                      <div className="p-6 flex flex-col justify-between flex-1 space-y-4">
                        <div className="space-y-1">
                          <span className="text-4xs text-[#1A1A1A]/50 uppercase tracking-widest font-mono block">Pelapak: {p.seller}</span>
                          <h3 className="font-bold text-base md:text-md text-slate-800 tracking-tight leading-snug group-hover:text-[#006A4E] transition-colors line-clamp-1">
                            {p.name}
                          </h3>
                          <div className="flex items-baseline gap-1 pt-1">
                            <span className="text-lg font-extrabold text-[#006A4E]">{p.price}</span>
                            {p.price !== 'Hubungi untuk Penawaran' && (
                              <span className="text-xs text-slate-400 font-medium">/ {p.unit}</span>
                            )}
                          </div>
                          
                          <p className="text-xs text-[#1A1A1A]/70 line-clamp-3 leading-relaxed mt-2.5 font-light pt-1">
                            {p.description}
                          </p>
                        </div>

                        {/* Interactive triggers */}
                        <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-2.5">
                          {/* Detail button */}
                          <button
                            onClick={() => {
                              setSelectedProduct(p);
                              window.scrollTo({ top: 0, behavior: 'instant' });
                            }}
                            className="flex-1 py-2.5 bg-[#FFFFF0] hover:bg-gray-100 text-[#006A4E] border border-gray-200/80 text-2xs font-extrabold uppercase tracking-wider rounded-xl transition-all text-center"
                          >
                            Lihat Detail
                          </button>

                          {/* Quick Checkout */}
                          {p.isAvailable ? (
                            <button
                              onClick={() => {
                                setSelectedProduct(p);
                                setActiveContactProduct(p);
                              }}
                              className="px-4 py-2.5 bg-[#006A4E] hover:bg-[#00553e] text-[#FFFFF0] text-3xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-xs"
                              title="Pesan Sekarang"
                            >
                              Pesan
                            </button>
                          ) : (
                            <span className="px-3 py-2.5 bg-gray-100 text-slate-400 text-4xs font-bold uppercase rounded-xl border border-gray-150">
                              Habis
                            </span>
                          )}
                        </div>
                      </div>

                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="bg-[#FFFFF0] border border-gray-200 rounded-2xl p-12 text-center flex flex-col items-center justify-center">
                <AlertCircle size={40} className="text-[#006A4E]/60 mb-3" />
                <h3 className="text-lg font-semibold text-slate-800">Produk tidak ditemukan</h3>
                <p className="text-sm text-[#1A1A1A]/60 mt-1 max-w-sm font-light">
                  Kami tidak dapat menemukan data dengan pencarian atau kategori yang Anda pilih. Silakan coba atur ulang filter pencarian Anda.
                </p>
                <button
                  onClick={() => {
                    setSearchQuery('');
                    setSelectedCategory('Semua');
                    setSortBy('populer');
                  }}
                  className="mt-4 px-5 py-2.5 bg-[#006A4E] text-[#FFFFF0] hover:text-[#FFFFF0] text-xs font-semibold rounded-lg hover:bg-[#00553e] transition-all"
                >
                  Atur Ulang Pencarian
                </button>
              </div>
            )}

          </div>
        )}

      </div>

      {/* DYNAMIC WHATSAPP CHECKOUT MODAL FORM */}
      {activeContactProduct && (
        <div className="fixed inset-0 bg-black/75 z-50 flex items-center justify-center p-4 backdrop-blur-xs">
          <div className="bg-[#FFFFF0] text-[#1A1A1A] w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-[#006A4E]/25">
            
            {/* Modal Header */}
            <div className="flex justify-between items-center px-6 py-4 bg-[#006A4E] text-[#FFFFF0]">
              <div className="flex items-center gap-2 font-sans">
                <ShoppingBag size={16} />
                <span className="text-xs font-bold uppercase tracking-wider">Form Pengisian Pesanan</span>
              </div>
              <button 
                onClick={handleResetModalInputs}
                className="text-[#FFFFF0] hover:text-slate-200 transition-all focus:outline-none"
              >
                <X size={18} />
              </button>
            </div>

            {/* Product summary card/details inside modal */}
            <div className="bg-[#F5F7F6] p-4 flex gap-3 border-b border-gray-200/60">
              <div className="w-14 h-14 rounded-lg bg-gray-200 overflow-hidden shrink-0 shadow-inner">
                <img 
                  src={activeContactProduct.image} 
                  alt={activeContactProduct.name} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
              <div>
                <p className="text-4xs text-[#1A1A1A]/55 uppercase tracking-wider">Pelapak: {activeContactProduct.seller}</p>
                <h4 className="font-bold text-sm text-slate-800 leading-tight">{activeContactProduct.name}</h4>
                <div className="flex items-baseline gap-1 mt-0.5">
                  <span className="text-xs text-[#006A4E] font-bold">{activeContactProduct.price}</span>
                  <span className="text-4xs text-slate-400">/ {activeContactProduct.unit}</span>
                </div>
              </div>
            </div>

            {/* Inputs Form fields */}
            <div className="p-6 space-y-4">
              
              <div className="space-y-1.5">
                <label className="block text-3xs font-extrabold text-slate-500 uppercase tracking-widest">
                  Nama Lengkap Pemesan *
                </label>
                <input 
                  type="text"
                  required
                  placeholder="Contoh: Budi Santoso"
                  value={buyerName}
                  onChange={(e) => setBuyerName(e.target.value)}
                  className="w-full bg-[#FFFFF0] text-xs text-[#1A1A1A] px-3.5 py-2.5 rounded-lg border border-gray-200/80 focus:outline-none focus:ring-1 focus:ring-[#006A4E] focus:border-[#006A4E] font-medium"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1.5">
                  <label className="block text-3xs font-extrabold text-slate-500 uppercase tracking-widest">
                    Jumlah Pesanan *
                  </label>
                  <input 
                    type="number"
                    min="1"
                    required
                    value={buyerQuantity}
                    onChange={(e) => setBuyerQuantity(e.target.value)}
                    className="w-full bg-[#FFFFF0] text-xs text-[#1A1A1A] px-3.5 py-2.5 rounded-lg border border-gray-200/80 focus:outline-none focus:ring-1 focus:ring-[#006A4E] focus:border-[#006A4E] font-semibold"
                  />
                </div>
                <div className="space-y-1.5">
                  <label className="block text-3xs font-extrabold text-slate-500 uppercase tracking-widest">
                    Status Jalur Hubung
                  </label>
                  <span className="block w-full text-center bg-[#F5F7F6] text-4xs font-bold text-green-700 px-3 py-2.5 rounded-lg border border-green-200">
                    Whatsapp Terverifikasi
                  </span>
                </div>
              </div>

              <div className="space-y-1.5">
                <label className="block text-3xs font-extrabold text-slate-500 uppercase tracking-widest">
                  Catatan Kustom Pengiriman (Opsional)
                </label>
                <textarea 
                  rows={2}
                  placeholder="Contoh: Dikirim ke RT 03 Dusun Krajan / Ukuran disesuaikan..."
                  value={customNotes}
                  onChange={(e) => setCustomNotes(e.target.value)}
                  className="w-full bg-[#FFFFF0] text-xs text-[#1A1A1A] px-3.5 py-2.5 rounded-lg border border-gray-200/80 focus:outline-none focus:ring-1 focus:ring-[#006A4E] focus:border-[#006A4E] resize-none font-light"
                />
              </div>

              <div className="p-3 bg-green-50 border border-green-200 rounded-xl">
                <p className="text-4xs text-green-800 leading-normal font-medium">
                  * Setelah Anda menekan tombol kirim di bawah, Anda akan diarahkan ke aplikasi WhatsApp secara otomatis untuk transaksi langsung dengan Pelapak Tanpa Komisi / Potongan.
                </p>
              </div>

            </div>

            {/* Actions for Modal */}
            <div className="bg-[#F5F7F6] px-6 py-4 flex justify-between items-center border-t border-gray-200/60">
              <button
                type="button"
                onClick={handleResetModalInputs}
                className="px-4 py-2 text-slate-400 hover:text-slate-700 text-xs font-semibold rounded-lg transition-all"
              >
                Batalkan
              </button>
              
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleResetModalInputs}
                className="px-5 py-2.5 bg-[#006A4E] hover:bg-[#00553e] text-[#FFFFF0] hover:text-[#FFFFF0] text-xs font-bold rounded-lg flex items-center gap-1.5 shadow-md hover:no-underline transition-all"
              >
                <span>Hubungi Pelapak</span>
                <ArrowUpRight size={14} />
              </a>
            </div>

          </div>
        </div>
      )}

    </div>
  );
}
