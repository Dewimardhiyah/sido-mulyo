import { ActivePage } from '../types';
import { Facebook, Instagram, Youtube, MapPin, Phone, Mail, Clock, ArrowUp } from 'lucide-react';

interface FooterProps {
  onPageChange: (page: ActivePage) => void;
}

export default function Footer({ onPageChange }: FooterProps) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#006A4E] text-[#FFFFF0] pt-16 pb-8 px-6 md:px-12 lg:px-20 border-t border-[#005a42]">
      {/* Upper Grid Layout */}
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
        {/* Brand identity column */}
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-[#FFFFF0] text-[#006A4E] flex items-center justify-center font-bold text-base shadow-sm">
              SM
            </div>
            <div>
              <h3 className="font-semibold text-lg tracking-tight">Desa Sido Mulyo</h3>
              <p className="text-xs text-[#FFFFF0]/80 font-light mt-0.5">Maju - Mandiri - Sejahtera</p>
            </div>
          </div>
          <p className="text-sm font-light leading-relaxed text-[#FFFFF0]/90 mt-2">
            Portal resmi informasi publik Desa Sido Mulyo, Kecamatan Belitang, Kabupaten OKU Timur, Provinsi Sumatera Selatan. Wadah transparansi dan informasi pembangunan ekonomi warga.
          </p>
          <div className="flex items-center gap-3 mt-4">
            <a 
              href="#" 
              aria-label="Facebook Desa Sido Mulyo"
              className="p-2 rounded-full bg-[#00553e] hover:bg-[#FFFFF0] hover:text-[#006A4E] transition-all"
            >
              <Facebook size={18} />
            </a>
            <a 
              href="#" 
              aria-label="Instagram Desa Sido Mulyo"
              className="p-2 rounded-full bg-[#00553e] hover:bg-[#FFFFF0] hover:text-[#006A4E] transition-all"
            >
              <Instagram size={18} />
            </a>
            <a 
              href="#" 
              aria-label="Youtube Desa Sido Mulyo"
              className="p-2 rounded-full bg-[#00553e] hover:bg-[#FFFFF0] hover:text-[#006A4E] transition-all"
            >
              <Youtube size={18} />
            </a>
          </div>
        </div>

        {/* Navigation column */}
        <div>
          <h4 className="font-semibold text-md mb-6 border-b border-[#007a5a] pb-2 text-[#FFFFF0]">
            Menu Utama
          </h4>
          <ul className="flex flex-col gap-3 text-sm font-light text-[#FFFFF0]/95">
            <li>
              <button onClick={() => onPageChange('beranda')} className="hover:underline text-left transition-all">
                Beranda
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('berita')} className="hover:underline text-left transition-all">
                Berita Desa
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('monografi')} className="hover:underline text-left transition-all">
                Data Monografi
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('tentang')} className="hover:underline text-left transition-all">
                Tentang Desa
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('lapak')} className="hover:underline text-left transition-all">
                Lapak Kampung
              </button>
            </li>
          </ul>
        </div>

        {/* Informational links */}
        <div>
          <h4 className="font-semibold text-md mb-6 border-b border-[#007a5a] pb-2 text-[#FFFFF0]">
            Informasi Penting
          </h4>
          <ul className="flex flex-col gap-3 text-sm font-light text-[#FFFFF0]/95">
            <li>
              <button onClick={() => onPageChange('tentang')} className="hover:underline text-left transition-all">
                Profil Desa
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('tentang')} className="hover:underline text-left transition-all">
                Sejarah Desa
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('tentang')} className="hover:underline text-left transition-all">
                Struktur Organisasi
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('berita')} className="hover:underline text-left transition-all">
                Program Pembangunan
              </button>
            </li>
            <li>
              <button onClick={() => onPageChange('berita')} className="hover:underline text-left transition-all">
                Galeri Desa
              </button>
            </li>
          </ul>
        </div>

        {/* Contact info column */}
        <div>
          <h4 className="font-semibold text-md mb-6 border-b border-[#007a5a] pb-2 text-[#FFFFF0]">
            Kontak Kami
          </h4>
          <ul className="flex flex-col gap-4 text-sm font-light text-[#FFFFF0]/95">
            <li className="flex items-start gap-2.5">
              <MapPin size={18} className="text-[#FFFFF0] shrink-0 mt-0.5" />
              <span>Jl. Raya Sido Mulyo No. 01, Kec. Belitang, Kab. OKU Timur, Sumatera Selatan 32363</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Phone size={16} className="text-[#FFFFF0] shrink-0" />
              <span>(0281) 123-4567</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Mail size={16} className="text-[#FFFFF0] shrink-0" />
              <span className="break-all">desa@sidomulyo.go.id</span>
            </li>
            <li className="flex items-center gap-2.5">
              <Clock size={16} className="text-[#FFFFF0] shrink-0" />
              <span>Senin-Jumat: 08.00–15.00 WIB</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Footer Bottom Division */}
      <div className="max-w-7xl mx-auto border-t border-[#005a42]/60 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-[#FFFFF0]/80 font-light text-center md:text-left">
          © 2026 Desa Sido Mulyo. Hak Cipta Dilindungi Undang-Undang. Dikelola oleh Tim IT Desa Sido Mulyo.
        </p>
        <button
          onClick={scrollToTop}
          className="flex items-center gap-2 px-4 py-2 bg-[#00553e] hover:bg-[#FFFFF0] hover:text-[#006A4E] transition-all text-xs font-semibold rounded-lg shadow-inner text-[#FFFFF0]"
        >
          <span>Kembali ke Atas</span>
          <ArrowUp size={14} />
        </button>
      </div>
    </footer>
  );
}
