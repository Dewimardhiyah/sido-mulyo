import { ActivePage } from '../types';
import { MapPin, Clock, Menu, X } from 'lucide-react';
import { useState } from 'react';

interface HeaderProps {
  activePage: ActivePage;
  onPageChange: (page: ActivePage) => void;
}

export default function Header({ activePage, onPageChange }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { id: 'beranda' as ActivePage, label: 'Beranda' },
    { id: 'berita' as ActivePage, label: 'Berita Desa' },
    { id: 'monografi' as ActivePage, label: 'Monografi' },
    { id: 'tentang' as ActivePage, label: 'Tentang Desa' },
    { id: 'lapak' as ActivePage, label: 'Lapak Kampung' },
  ];

  return (
    <header className="w-full">
      {/* Top Banner Alert Bar */}
      <div className="bg-[#005a42] text-xs text-[#FFFFF0] py-2 px-6 flex flex-col md:flex-row justify-between items-center gap-2 border-b border-[#007a5a] font-sans">
        <div className="flex items-center gap-1.5 opacity-90">
          <MapPin size={13} className="text-[#FFFFF0]" />
          <span>Kecamatan Belitang, Kabupaten OKU Timur, Sumatera Selatan</span>
        </div>
        <div className="flex items-center gap-1.5 opacity-90">
          <Clock size={13} className="text-[#FFFFF0]" />
          <span>Pelayanan Senin - Jumat: 08.00 - 15.00 WIB</span>
        </div>
      </div>

      {/* Main Navigation Block */}
      <nav className="bg-[#006A4E] text-[#FFFFF0] py-4 px-6 md:px-12 flex justify-between items-center relative shadow-md">
        {/* Logo/Identity */}
        <button 
          onClick={() => onPageChange('beranda')}
          className="flex items-center gap-3 text-left focus:outline-none pointer-events-auto hover:opacity-95 transition-opacity"
        >
          <div className="w-11 h-11 rounded-full bg-[#FFFFF0] text-[#006A4E] flex items-center justify-center font-bold text-lg shadow-sm">
            SM
          </div>
          <div>
            <h1 className="font-semibold text-lg md:text-xl tracking-tight leading-tight">
              Desa Sido Mulyo
            </h1>
            <p className="text-xs text-[#FFFFF0]/80 font-light mt-0.5">
              Maju, Mandiri, dan Sejahtera
            </p>
          </div>
        </button>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-2">
          {navItems.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                onClick={() => onPageChange(item.id)}
                className={`px-4 py-2 text-sm font-medium rounded-full transition-all duration-200 ${
                  isActive
                    ? 'bg-[#FFFFF0] text-[#006A4E] shadow-sm'
                    : 'text-[#FFFFF0] hover:bg-[#00553e] hover:text-[#FFFFF0]'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>

        {/* Mobile Menu Icon */}
        <button 
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden text-[#FFFFF0] focus:outline-none"
        >
          {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
        </button>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="absolute top-full left-0 right-0 bg-[#006A4E] z-50 flex flex-col p-4 shadow-lg border-t border-[#005a42] md:hidden">
            {navItems.map((item) => {
              const isActive = activePage === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => {
                    onPageChange(item.id);
                    setIsMobileMenuOpen(false);
                  }}
                  className={`w-full text-left px-4 py-3 text-sm font-medium rounded-lg mb-1 transition-all ${
                    isActive
                      ? 'bg-[#FFFFF0] text-[#006A4E]'
                      : 'text-[#FFFFF0] hover:bg-[#00553e]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>
        )}
      </nav>
    </header>
  );
}
