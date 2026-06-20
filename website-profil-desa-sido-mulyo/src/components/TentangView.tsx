import { useState, FormEvent } from 'react';
import { 
  MapPin, Calendar, Clock, Phone, Mail, X, Send, CheckCircle2, 
  Shield, Users, Info, Building, Map, MessageSquare, ChevronDown
} from 'lucide-react';

interface LocalStaffMember {
  id: string;
  name: string;
  role: string;
  category: 'kepala_desa' | 'sekretariat' | 'teknis' | 'dusun';
  photo: string;
  phone: string;
  email: string;
  nip?: string;
  bio: string;
}

export default function TentangView() {
  const [selectedStaff, setSelectedStaff] = useState<LocalStaffMember | null>(null);
  const [activeFilter, setActiveFilter] = useState<'semua' | 'kepala_desa' | 'sekretariat' | 'teknis' | 'dusun'>('semua');
  
  // Suggestion/Saran State form
  const [saranForm, setSaranForm] = useState({
    nama: '',
    pesan: ''
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  // Real dynamic map preview state
  const [showRealMap, setShowRealMap] = useState(false);

  // PEJABAT DATA matching Figma exactly and customized for OKU Timur
  const STAFF_MEMBERS: LocalStaffMember[] = [
    {
      id: '1',
      name: 'Ahmad Fauzi, S.Sos.',
      role: 'Kepala Desa',
      category: 'kepala_desa',
      photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0812-3456-7890',
      email: 'ahmad.fauzi@sidomulyo.desa.id',
      nip: '19750812 201001 1 003',
      bio: 'Memimpin pembangunan desa Sido Mulyo sejak 2021 dengan bersandar pada penguatan ketahanan pangan terpadu, peningkatan tata kelola administrasi transparan, dan pelestarian adat istiadat luhur.'
    },
    {
      id: '2',
      name: 'Slamet Riyadi',
      role: 'Sekretaris Desa',
      category: 'sekretariat',
      photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0813-4567-8901',
      email: 'slamet.riyadi@sidomulyo.desa.id',
      nip: '19820315 201402 1 005',
      bio: 'Mengawal siklus administrasi kesekretariatan desa, penyusunan laporan keuangan APBDes, serta penyaluran program bantuan kesejahteraan sosial kemasyarakatan.'
    },
    {
      id: '3',
      name: 'Sri Wahyuni, A.Md.',
      role: 'Kaur Keuangan',
      category: 'sekretariat',
      photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0814-5678-9012',
      email: 'sri.wahyuni@sidomulyo.desa.id',
      nip: '19891104 201912 2 001',
      bio: 'Mengelola pembukuan APBDes secara akuntabel, memproses realisasi anggaran belanja pembangunan fisik dan pemberdayaan ekonomi perempuan PKK Desa Sido Mulyo.'
    },
    {
      id: '4',
      name: 'Bambang Sutrisno',
      role: 'Kaur Perencanaan',
      category: 'sekretariat',
      photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0815-6789-0123',
      email: 'bambang.sutrisno@sidomulyo.desa.id',
      bio: 'Merumuskan rencana kerja tahunan (RKPDes) dan jangka menengah desa, menyinkronkan usulan pembangunan dusun dengan prioritas anggaran desa.'
    },
    {
      id: '5',
      name: 'Heru Setiawan',
      role: 'Kasi Pemerintahan',
      category: 'teknis',
      photo: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0816-7890-1234',
      email: 'heru.setiawan@sidomulyo.desa.id',
      bio: 'Melayani urusan administrasi pertanahan, perizinan sipil warga, koordinasi keamanan wilayah kamtibmas, serta registrasi akta kelahiran & kematian.'
    },
    {
      id: '6',
      name: 'Dewi Lestari, S.Pd.',
      role: 'Kasi Kesejahteraan',
      category: 'teknis',
      photo: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0817-8901-2345',
      email: 'dewi.lestari@sidomulyo.desa.id',
      bio: 'Mengelola bantuan sosial, koordinasi keagamaan desa, penyaluran insentif kader posyandu stunting, serta pendampingan lembaga kebudayaan seni tradisi.'
    },
    {
      id: '7',
      name: 'Agus Prasetyo',
      role: 'Kasi Pelayanan',
      category: 'teknis',
      photo: 'https://images.unsplash.com/photo-1542909168-82c3e7fdca5c?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0818-9012-3456',
      email: 'agus.prasetyo@sidomulyo.desa.id',
      bio: 'Memfasilitasi pemberdayaan pemuda karang taruna, pelatihan wirausaha tani, penyuluhan pencegahan penyakit, serta pelayanan darurat bencana.'
    },
    {
      id: '8',
      name: 'Sumarno',
      role: 'Kepala Dusun Krajan',
      category: 'dusun',
      photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&h=400&q=80',
      phone: '0819-0123-4567',
      email: 'sumarno@sidomulyo.desa.id',
      bio: 'Mewakili kepala desa dalam tata kelola sosial kemasyarakatan di wilayah Dusun Krajan, menjaga kondusivitas warga, mengkoordinasi siskamling dan gotong royong pemeliharaan jalan.'
    }
  ];

  // Activities List
  const VILLAGE_EVENTS = [
    {
      id: '1',
      month: 'Jun',
      day: '20',
      title: 'Musyawarah Dusun Krajan — Pembahasan RKPDes',
      location: 'Balai Dusun Krajan',
      time: '08.00 WIB'
    },
    {
      id: '2',
      month: 'Jun',
      day: '25',
      title: 'Posyandu Balita Rutin Bulan Juni',
      location: 'Posyandu Melati',
      time: '08.00 WIB'
    },
    {
      id: '3',
      month: 'Jul',
      day: '01',
      title: 'Penyaluran BLT Dana Desa Tahap III',
      location: 'Kantor Desa',
      time: '09.00 WIB'
    },
    {
      id: '4',
      month: 'Jul',
      day: '05',
      title: 'Gotong Royong Pemeliharaan Jalan Desa',
      location: 'Seluruh Dusun',
      time: '07.00 WIB'
    },
    {
      id: '5',
      month: 'Jul',
      day: '17',
      title: 'Peringatan HUT Kemerdekaan RI ke-81',
      location: 'Lapangan Desa',
      time: '07.00 WIB'
    }
  ];

  // Gallery List
  const GALLERY_IMAGES = [
    {
      id: '1',
      src: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=720&q=80',
      alt: 'Sawah Hijau Asri Sido Mulyo',
      caption: 'Kawasan persawahan produktif andalan ketahanan ekonomi desa.'
    },
    {
      id: '2',
      src: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=720&q=80',
      alt: 'Musyawarah Warga Desa',
      caption: 'Rembug warga memperkuat musyawarah perencanaan pembangunan.'
    },
    {
      id: '3',
      src: 'https://images.unsplash.com/photo-1621574539437-4b7cb63120b8?auto=format&fit=crop&w=720&q=80',
      alt: 'Membatik PKK Sido Mulyo',
      caption: 'Pemberdayaan industri tekstil batik ikat celup kelompok perempuan.'
    },
    {
      id: '4',
      src: 'https://images.unsplash.com/photo-1540910419892-4a36d2c3266c?auto=format&fit=crop&w=720&q=80',
      alt: 'Pasar Tradisional Lapak Kampung',
      caption: 'Aktivitas perdagangan hasil bumi di pusat ekonomi mikro desa.'
    },
    {
      id: '5',
      src: 'https://images.unsplash.com/photo-1501179691627-eebe1dbad367?auto=format&fit=crop&w=720&q=80',
      alt: 'Infrastruktur Jalan Desa Sido Mulyo',
      caption: 'Pengecoran jalan poros penghubung lancar aliran distribusi tani.'
    },
    {
      id: '6',
      src: 'https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?auto=format&fit=crop&w=720&q=80',
      alt: 'Layanan Kesehatan Posyandu',
      caption: 'Penyuluhan dan pemeriksaan kesehatan gratis bagi lansia & balita.'
    }
  ];

  const handleSaranSubmit = (e: FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      // Clear form
      setSaranForm({ nama: '', pesan: '' });
    }, 4000);
  };

  const filteredStaff = activeFilter === 'semua' 
    ? STAFF_MEMBERS 
    : STAFF_MEMBERS.filter(s => s.category === activeFilter);

  return (
    <div id="tentang_desa_view" className="w-full bg-[#FFFFF0] min-h-screen text-[#1A1A1A] pb-24">
      
      {/* Header Jumbotron */}
      <section className="bg-[#006A4E] text-[#FFFFF0] py-16 px-6 md:px-12 relative overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex items-center gap-1.5 text-xs text-[#FFFFF0]/80 mb-3 font-sans">
            <span>Beranda</span>
            <span>&rsaquo;</span>
            <span className="font-semibold text-[#FFFFF0]">Tentang Desa</span>
          </div>
          <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-[#FFFFF0] mt-1 font-sans">
            Tentang Desa Sido Mulyo
          </h2>
          <p className="text-sm md:text-base font-light text-[#FFFFF0]/90 mt-3 leading-relaxed max-w-2xl">
            Mengenal lebih dekat lembaran sejarah perjuangan leluhur, batas-batas wilayah administrasi, struktur organisasi pengabdi pelayanan publik, hingga kemeriahan agenda sosial desa.
          </p>
        </div>
      </section>

      {/* 4.2 INFORMASI SEJARAH DESA (Village History) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-16 pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          
          <div className="lg:col-span-7 space-y-5">
            <div className="space-y-1">
              <span className="text-[11px] md:text-xs font-bold text-[#006A4E] uppercase tracking-wider block">SEJARAH DESA</span>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-slate-800 font-sans">
                Asal Usul Desa Sido Mulyo
              </h2>
            </div>
            
            <div className="space-y-4 text-xs md:text-sm leading-relaxed text-gray-700 text-justify font-light">
              <p>
                Desa <strong>Sido Mulyo</strong> pertama kali dibentuk pada tahun 1939 oleh sekelompok masyarakat transmigran perintis pertanian yang dipimpin oleh <strong>Mbah Sido Wiryo</strong>, seorang tetua berkepribadian arif bijaksana yang sangat dihormati di wilayahnya. Nama <em>"Sido Mulyo"</em> berasal dari kosakata bahasa Jawa yang kaya makna spiritual; kata <strong>"Sido"</strong> yang bermakna "menjadi atau terwujud", serta kata <strong>"Mulyo"</strong> yang bermakna "mulia, agung, terhormat, penuh rezeki dan kesejahteraan". Nama tersebut dicetuskan dengan doa tulus agar pemukiman subur yang baru saja dibuka dari hutan belantara ini senantiasa melahirkan generasi mulia yang hidup subur dan bersatu padu.
              </p>
              <p>
                Pada mulanya pemukiman awal ini hanya dihuni oleh 47 Kepala Keluarga pelopor yang mayoritas berprofesi sebagai petani sawah tadah hujan mandiri dan pengrajit anyaman kriya bambu traditional. Berkat ketekunan melimpah ruah mereka dalam menjaga tradisi gotong royong memilah saluran air, kawasan ini berkembang pesat menjadi salah satu lumbung padi strategis di Kecamatan Belitang, Kabupaten OKU Timur.
              </p>
              <p>
                Kini, melangkah matang berpuluh tahun sejak pembukaannya, Desa Sido Mulyo telah bertransformasi menjadi kawasan pedesaan mandiri terpadu tingkat nasional, memadukan tradisi kearifan budaya lokal di Sumatera Selatan dengan optimalisasi platform layanan digital yang modern, adil, transparan, dan berlandaskan kekeluargaan.
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 relative mt-4 lg:mt-0">
            {/* Elegant visual border wrap */}
            <div className="absolute inset-0 bg-[#006A4E]/10 rounded-2xl rotate-2 transform translate-x-2 translate-y-2 scale-98" />
            <div className="relative rounded-2xl overflow-hidden shadow-lg border border-gray-200 bg-white">
              <img 
                src="https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=720&q=80" 
                alt="Persawahan Lestari Desa Sido Mulyo" 
                referrerPolicy="no-referrer"
                className="w-full h-72 md:h-80 object-cover hover:scale-103 transition-transform duration-500"
              />
              <div className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent p-4 text-[#FFFFF0] text-center">
                <p className="text-2xs font-mono font-semibold tracking-wider text-[#FFFFF0]">Hamparan Lestari Sido Mulyo - Lumbung Pangan Mandiri</p>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4.3 INFORMASI GEOGRAFIS (Geographical Location & Boundaries) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="bg-[#FFFFFF] border border-gray-200 rounded-3xl p-6 md:p-10 shadow-xs space-y-8">
          
          <div className="space-y-1">
            <span className="text-[11px] md:text-xs font-bold text-[#006A4E] uppercase tracking-wider block">INFORMASI GEOGRAFIS</span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans">
              Lokasi & Batas Wilayah
            </h2>
            <p className="text-xs text-gray-500 font-light">
              Profil tata ruang koordinat resmi desa beserta batas-batas geografis administratif wilayah
            </p>
          </div>

          {/* Grid boundaries 4 columns */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            
            <div className="bg-[#F5F7F6] p-4 rounded-xl border border-gray-150 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#006A4E]" />
                <span className="text-2xs text-[#006A4E] font-bold uppercase tracking-wider">Sebelah Utara</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-800 mt-2">Desa Sidorejo</p>
              <span className="text-3xs text-gray-400 mt-1 font-mono">Kecamatan Belitang</span>
            </div>

            <div className="bg-[#F5F7F6] p-4 rounded-xl border border-gray-150 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
                <span className="text-2xs text-[#10B981] font-bold uppercase tracking-wider">Sebelah Selatan</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-800 mt-2">Desa Sidodadi</p>
              <span className="text-3xs text-gray-400 mt-1 font-mono">Kecamatan Belitang</span>
            </div>

            <div className="bg-[#F5F7F6] p-4 rounded-xl border border-gray-150 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#F59E0B]" />
                <span className="text-2xs text-[#F59E0B] font-bold uppercase tracking-wider">Sebelah Barat</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-800 mt-2">Desa Sukamaju</p>
              <span className="text-3xs text-gray-400 mt-1 font-mono">Kecamatan Belitang</span>
            </div>

            <div className="bg-[#F5F7F6] p-4 rounded-xl border border-gray-150 flex flex-col justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#3B82F6]" />
                <span className="text-2xs text-[#3B82F6] font-bold uppercase tracking-wider">Sebelah Timur</span>
              </div>
              <p className="text-xs md:text-sm font-bold text-slate-800 mt-2">Desa Triyoso</p>
              <span className="text-3xs text-gray-400 mt-1 font-mono">Kecamatan Belitang</span>
            </div>

          </div>

          {/* Interactive Map Representational Container & Real Map embed toggle */}
          <div className="border-2 border-dashed border-[#006A4E]/25 rounded-2xl overflow-hidden bg-[#F5F7F6] p-1 shadow-inner relative">
            {showRealMap ? (
              <div className="relative w-full h-[320px] md:h-[400px]">
                {/* Embedded Real Map via Iframe for geographical representation */}
                <iframe 
                  title="Peta Desa Sido Mulyo"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15915.659970921!2d104.64!3d-4.12!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e3be75e1136bdf9%3A0x6b107c13a01944!2sBelitang!5e0!3m2!1sid!2sid!4v1700000000000!5m2!1sid!2sid"
                  width="100%"
                  height="100%"
                  className="border-0 w-full h-full rounded-xl"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                ></iframe>
                <button 
                  onClick={() => setShowRealMap(false)}
                  className="absolute top-4 right-4 bg-[#006A4E] text-[#FFFFF0] hover:bg-[#00553e] px-4 py-2 rounded-lg text-2xs font-bold shadow-md transition-all z-20 flex items-center gap-1.5"
                >
                  <Map size={14} />
                  <span>Kembali ke Gambar Peta</span>
                </button>
              </div>
            ) : (
              <div className="w-full h-[320px] md:h-[400px] bg-[#E1EAF0] relative flex flex-col items-center justify-center text-center p-6 bg-[radial-gradient(#006a4e_1px,transparent_1px)] [background-size:16px_16px] [background-color:#EBF1EC]">
                <div className="absolute inset-0 bg-stone-100/10 backdrop-blur-[0.5px]" />
                
                {/* Styled Center Pin Graphic */}
                <div className="relative z-10 p-5 bg-[#FFFFF0] border border-[#006A4E]/20 rounded-3xl text-center flex flex-col items-center justify-center max-w-sm shadow-md">
                  <div className="w-14 h-14 bg-[#006A4E]/10 rounded-full flex items-center justify-center text-[#006A4E] animate-bounce">
                    <MapPin size={32} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-sm md:text-base mt-3">Peta Interaktif Desa Sido Mulyo</h4>
                  <p className="text-3xs md:text-2xs text-[#006A4E] font-medium tracking-wide bg-[#006A4E]/5 px-3 py-1 rounded-full border border-[#006A4E]/10 mt-1">
                    Koordinat: -4.1235° LS, 104.6543° BT
                  </p>
                  <p className="text-3xs text-gray-500 mt-2 leading-relaxed">
                    Kecamatan Belitang, Kabupaten OKU Timur, Provinsi Sumatera Selatan, Indonesia.
                  </p>
                  <div className="w-full h-[1px] bg-gray-150 my-3" />
                  <p className="text-[10px] font-semibold text-gray-400 uppercase tracking-widest leading-none">Dukcapil OKU Timur No. S/904/01</p>
                  
                  <button 
                    onClick={() => setShowRealMap(true)}
                    className="mt-4 px-5 py-2 bg-[#006A4E] hover:bg-[#00553e] text-[#FFFFF0] font-bold text-2xs rounded-lg shadow-sm transition-all flex items-center gap-1.5"
                  >
                    <Map size={14} />
                    <span>Aktifkan Google Maps</span>
                  </button>
                </div>
              </div>
            )}
          </div>

        </div>
      </section>

      {/* 4.4 INFORMASI ORGANISASI (Visi, Misi & Nilai-nilai Desa) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10">
        <div className="space-y-6">
          <div className="text-center md:text-left">
            <span className="text-[11px] md:text-xs font-bold text-[#006A4E] uppercase tracking-wider block">INFORMASI ORGANISASI</span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans mt-0.5">
              Visi, Misi & Nilai-nilai Desa
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">

            {/* Visi Card - solid dark green matching Figma */}
            <div className="bg-[#006A4E] text-[#FFFFF0] p-8 rounded-3xl flex flex-col justify-between shadow-xs relative overflow-hidden h-full">
              <div className="absolute inset-x-0 bottom-0 h-40 bg-gradient-to-t from-[#00523d]/40 to-transparent" />
              <div className="relative z-10">
                <span className="text-[10px] font-bold uppercase tracking-widest text-[#FFFFF0]/70 block mb-4">VISI</span>
                <div className="text-lg md:text-xl font-bold leading-relaxed italic pr-2 font-serif">
                  "Terwujudnya Desa Sido Mulyo yang Maju, Mandiri, dan Sejahtera Berbasis Potensi Sektor Pertanian Terpadu Serta Penguatan Nilai Kearifan Lokal"
                </div>
              </div>
              <div className="relative z-10 pt-8 mt-auto border-t border-white/10 flex items-center gap-2">
                <Shield size={16} className="text-[#FFFFF0]/80" />
                <span className="text-3xs uppercase tracking-wider font-extrabold text-[#FFFFF0]/80">Pemerintahan Sido Mulyo</span>
              </div>
            </div>

            {/* Misi Card - matching Figma list */}
            <div className="bg-[#F5F7F6] border border-gray-200 p-8 rounded-3xl flex flex-col shadow-xs h-full justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-4">MISI</span>
                <ol className="space-y-4 text-xs font-medium text-slate-700 leading-relaxed">
                  <li className="flex gap-2">
                    <span className="font-bold text-[#006A4E]">1.</span>
                    <span>Meningkatkan kualitas sumber daya manusia (SDM) yang bertumpu pada mutu pendidikan kejuruan dan layanan kebaikan fasilitas kesehatan.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-[#006A4E]">2.</span>
                    <span>Mengoptimalkan roda ekonomi pedesaan berbasis pertanian berkelanjutan, peternakan terintegrasi, dan akselerasi UMKM lokal.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-[#006A4E]">3.</span>
                    <span>Membangun kualitas serta kuantitas infrastruktur tata ruang desa secara merata, bermutu kokoh, dan berwawasan pelestarian lingkungan.</span>
                  </li>
                  <li className="flex gap-2">
                    <span className="font-bold text-[#006A4E]">4.</span>
                    <span>Menyelenggarakan tata kelola pemerintahan desa yang bersih, cepat tanggap pelayanan, transparan anggaran, dan ramah terhadap warga.</span>
                  </li>
                </ol>
              </div>
            </div>

            {/* Nilai-nilai Budaya Card - matching Figma pills layout */}
            <div className="bg-[#F5F7F6] border border-gray-200 p-8 rounded-3xl flex flex-col justify-between shadow-xs h-full">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-widest text-gray-500 block mb-4">NILAI-NILAI</span>
                <p className="text-xs text-gray-500 font-light leading-relaxed mb-6">
                  Prinsip luhur kehidupan sosial kemasyarakatan yang dijaga erat sebagai pilar pedoman pembangunan desa:
                </p>
                <div className="flex flex-wrap gap-2.5">
                  <span className="px-3.5 py-1.5 bg-[#FFFFFF] border border-[#006A4E]/10 rounded-full text-2xs font-bold text-[#006A4E] tracking-wide inline-block shadow-2xs hover:bg-[#006A4E] hover:text-[#FFFFF0] transition-colors duration-200">
                    Gotong Royong
                  </span>
                  <span className="px-3.5 py-1.5 bg-[#FFFFFF] border border-[#006A4E]/10 rounded-full text-2xs font-bold text-[#006A4E] tracking-wide inline-block shadow-2xs hover:bg-[#006A4E] hover:text-[#FFFFF0] transition-colors duration-200">
                    Kejujuran
                  </span>
                  <span className="px-3.5 py-1.5 bg-[#FFFFFF] border border-[#006A4E]/10 rounded-full text-2xs font-bold text-[#006A4E] tracking-wide inline-block shadow-2xs hover:bg-[#006A4E] hover:text-[#FFFFF0] transition-colors duration-200">
                    Kebersamaan
                  </span>
                  <span className="px-3.5 py-1.5 bg-[#FFFFFF] border border-[#006A4E]/10 rounded-full text-2xs font-bold text-[#006A4E] tracking-wide inline-block shadow-2xs hover:bg-[#006A4E] hover:text-[#FFFFF0] transition-colors duration-200">
                    Inovasi
                  </span>
                  <span className="px-3.5 py-1.5 bg-[#FFFFFF] border border-[#006A4E]/10 rounded-full text-2xs font-bold text-[#006A4E] tracking-wide inline-block shadow-2xs hover:bg-[#006A4E] hover:text-[#FFFFF0] transition-colors duration-200">
                    Keberlanjutan
                  </span>
                  <span className="px-3.5 py-1.5 bg-[#FFFFFF] border border-[#006A4E]/10 rounded-full text-2xs font-bold text-[#006A4E] tracking-wide inline-block shadow-2xs hover:bg-[#006A4E] hover:text-[#FFFFF0] transition-colors duration-200">
                    Kearifan Lokal
                  </span>
                </div>
              </div>
              <div className="text-[10px] font-bold text-gray-400 uppercase tracking-widest pt-6 mt-6 border-t border-gray-200">
                Pilar Luhur Kerukunan Warga
              </div>
            </div>

          </div>
        </div>
      </section>

      {/* 4.5 INFORMASI PEJABAT (Officials: Organogram, Classification, Grid, Details) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-12">
        
        {/* Title Header */}
        <div className="text-center max-w-xl mx-auto">
          <span className="text-[11px] md:text-xs font-bold text-[#006A4E] uppercase tracking-wider block">KABINET PEMERINTAHAN</span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans mt-0.5">
            Aparatur & Pejabat Desa Sido Mulyo
          </h2>
          <p className="text-xs font-light text-gray-500 mt-1">
            Melayani urusan administrasi, pembangunan fisik, kesehatan, dan kesejahteraan sosial masyarakat secara terpercaya.
          </p>
        </div>

        {/* 4.5.1 Gambar Struktur Organisasi (Visual Hierarchy Tree) */}
        <div className="bg-[#FFFFFF] border border-gray-200 rounded-3xl p-6 md:p-8 shadow-xs">
          <div className="border-b border-gray-150 pb-4 mb-8 text-center md:text-left">
            <h3 className="font-bold text-sm md:text-base text-slate-800 font-sans">
              Visual Struktur Organisasi Pemerintah Desa
            </h3>
            <p className="text-3xs md:text-2xs text-gray-500 font-light mt-0.5">
              Hubungan jabatan administratif kabinet kepemimpinan dinilai logis dan mudah dipahami warga
            </p>
          </div>

          {/* Org Tree Flowchart Representation using clean custom HTML nodes */}
          <div className="overflow-x-auto pb-4">
            <div className="min-w-[640px] flex flex-col items-center gap-6 py-4">
              
              {/* Level 1: Kepala Desa */}
              <div className="flex flex-col items-center">
                <button 
                  onClick={() => setSelectedStaff(STAFF_MEMBERS[0])}
                  className="bg-[#006A4E] text-[#FFFFF0] px-6 py-3 rounded-xl shadow-md border hover:brightness-110 active:scale-98 transition-all text-center min-w-[200px]"
                >
                  <p className="text-2xs font-extrabold text-[#FFFFF0]/80 tracking-widest uppercase mb-0.5">Kepala Desa</p>
                  <p className="font-bold text-xs">Ahmad Fauzi, S.Sos.</p>
                  <span className="text-[10px] text-white/50 block mt-1 font-mono hover:underline">Ketuk detail &gt;</span>
                </button>
                <div className="w-0.5 h-6 bg-[#006A4E]" />
              </div>

              {/* Level 2: Sekretaris Desa */}
              <div className="flex flex-col items-center relative">
                {/* Horizontal line for Secretariat - Technical split */}
                <div className="absolute top-0 left-[-160px] right-[-160px] h-0.5 bg-gray-300 -z-0" />
                <button 
                  onClick={() => setSelectedStaff(STAFF_MEMBERS[1])}
                  className="bg-[#FFFFF0] border-2 border-[#10B981] text-[#1A1A1A] px-6 py-3 rounded-xl shadow-sm hover:bg-[#F5F7F6] active:scale-98 transition-all text-center min-w-[200px] relative z-10"
                >
                  <p className="text-2xs font-extrabold text-[#10B981] tracking-widest uppercase mb-0.5">Sekretaris Desa</p>
                  <p className="font-bold text-xs text-slate-800">Slamet Riyadi</p>
                  <span className="text-[10px] text-[#10B981] block mt-1">Keuangan & Perencanaan</span>
                </button>
                <div className="w-0.5 h-6 bg-gray-300" />
              </div>

              {/* Level 3: Staff Kaur & Kasi rows split */}
              <div className="grid grid-cols-5 gap-4 w-full max-w-4xl text-center relative">
                {/* Connector horizontal track */}
                <div className="absolute top-0 left-[10%] right-[10%] h-0.5 bg-gray-300 -z-0" />
                
                {/* Connector vertical drop-offs */}
                <div className="absolute top-0 left-[10%] w-0.5 h-4 bg-gray-300" />
                <div className="absolute top-0 left-[30%] w-0.5 h-4 bg-gray-300" />
                <div className="absolute top-0 left-[50%] w-0.5 h-4 bg-gray-300" />
                <div className="absolute top-0 left-[70%] w-0.5 h-4 bg-gray-300" />
                <div className="absolute top-0 left-[90%] w-0.5 h-4 bg-gray-300" />

                {/* Sub node 1 (Kaur Keuangan) */}
                <div className="pt-4 flex flex-col items-center">
                  <button 
                    onClick={() => setSelectedStaff(STAFF_MEMBERS[2])}
                    className="bg-white border border-gray-200 text-slate-800 p-2.5 rounded-lg text-center shadow-2xs hover:border-[#006A4E]/30 w-full active:scale-98 transition-all"
                  >
                    <p className="text-3xs uppercase tracking-wider text-gray-400 font-bold">Kaur Keuangan</p>
                    <p className="text-xs font-bold mt-0.5 truncate text-slate-700">Sri Wahyuni, A.Md.</p>
                  </button>
                </div>

                {/* Sub node 2 (Kaur Perencanaan) */}
                <div className="pt-4 flex flex-col items-center">
                  <button 
                    onClick={() => setSelectedStaff(STAFF_MEMBERS[3])}
                    className="bg-white border border-gray-200 text-slate-800 p-2.5 rounded-lg text-center shadow-2xs hover:border-[#006A4E]/30 w-full active:scale-98 transition-all"
                  >
                    <p className="text-3xs uppercase tracking-wider text-gray-400 font-bold">Kaur Perencanaan</p>
                    <p className="text-xs font-bold mt-0.5 truncate text-slate-700">Bambang Sutrisno</p>
                  </button>
                </div>

                {/* Sub node 3 (Kasi Pemerintahan) */}
                <div className="pt-4 flex flex-col items-center">
                  <button 
                    onClick={() => setSelectedStaff(STAFF_MEMBERS[4])}
                    className="bg-white border border-gray-200 text-slate-800 p-2.5 rounded-lg text-center shadow-2xs hover:border-[#006A4E]/30 w-full active:scale-98 transition-all"
                  >
                    <p className="text-3xs uppercase tracking-wider text-[#006A4E] font-bold">Kasi Pemerintahan</p>
                    <p className="text-xs font-bold mt-0.5 truncate text-slate-700">Heru Setiawan</p>
                  </button>
                </div>

                {/* Sub node 4 (Kasi Kesejahteraan) */}
                <div className="pt-4 flex flex-col items-center">
                  <button 
                    onClick={() => setSelectedStaff(STAFF_MEMBERS[5])}
                    className="bg-white border border-gray-200 text-slate-800 p-2.5 rounded-lg text-center shadow-2xs hover:border-[#006A4E]/30 w-full active:scale-98 transition-all"
                  >
                    <p className="text-3xs uppercase tracking-wider text-[#006A4E] font-bold">Kasi Kesejahteraan</p>
                    <p className="text-xs font-bold mt-0.5 truncate text-slate-700">Dewi Lestari, S.Pd.</p>
                  </button>
                </div>

                {/* Sub node 5 (Kasi Pelayanan) */}
                <div className="pt-4 flex flex-col items-center">
                  <button 
                    onClick={() => setSelectedStaff(STAFF_MEMBERS[6])}
                    className="bg-white border border-gray-200 text-slate-800 p-2.5 rounded-lg text-center shadow-2xs hover:border-[#006A4E]/30 w-full active:scale-98 transition-all"
                  >
                    <p className="text-3xs uppercase tracking-wider text-[#006A4E] font-bold">Kasi Pelayanan</p>
                    <p className="text-xs font-bold mt-0.5 truncate text-slate-700">Agus Prasetyo</p>
                  </button>
                </div>

              </div>

            </div>
          </div>
        </div>

        {/* 4.5.2 Klasifikasi / Tipe Jabatan (Filters Button Row) */}
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2.5 justify-start md:justify-center border-b border-gray-200 pb-5">
            {[
              { id: 'semua', label: 'Semua Jabatan' },
              { id: 'kepala_desa', label: 'Kepala Desa' },
              { id: 'sekretariat', label: 'Sekretariat' },
              { id: 'teknis', label: 'Urut Teknis (Kasi)' },
              { id: 'dusun', label: 'Kepala Dusun (Kadus)' }
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFilter(tab.id as any)}
                className={`px-4.5 py-2.5 rounded-xl text-2xs font-bold tracking-wider uppercase transition-all shadow-2xs border ${
                  activeFilter === tab.id 
                    ? 'bg-[#006A4E] border-[#006A4E] text-[#FFFFF0] font-sans scale-102 flex items-center gap-1.5'
                    : 'bg-white border-gray-200 text-slate-500 hover:text-[#006A4E] hover:bg-[#F5F7F6]'
                }`}
              >
                {activeFilter === tab.id && <span className="w-1.5 h-1.5 rounded-full bg-white block animate-pulse" />}
                <span>{tab.label}</span>
              </button>
            ))}
          </div>

          {/* 4.5.3 Daftar Pejabat Desa & Grid layout matching Figma screenshot precisely */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {filteredStaff.map((staff) => (
              <div 
                key={staff.id}
                onClick={() => setSelectedStaff(staff)}
                className="bg-[#FFFFFF] border-2 border-transparent hover:border-[#006A4E]/25 rounded-2xl p-5 shadow-xs transition-all flex flex-col items-center text-center cursor-pointer hover:shadow-md group relative overflow-hidden"
              >
                {/* Visual Accent Hover Bar */}
                <div className="absolute top-0 inset-x-0 h-1 bg-[#006A4E] opacity-0 group-hover:opacity-100 transition-opacity" />

                {/* Styled Circular Face Photo matching Figma precisely */}
                <div className="w-24 h-24 rounded-full overflow-hidden border-2 border-[#006A4E]/10 group-hover:border-[#006A4E]/60 shadow-inner mb-4 relative shrink-0 transition-colors duration-200">
                  <img 
                    src={staff.photo} 
                    alt={staff.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  {/* Subtle vignette on photo element */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                </div>

                {/* Sub text role in gray */}
                <p className="text-3xs uppercase font-extrabold tracking-widest text-[#006A4E]/80 mb-0.5">{staff.role}</p>
                
                {/* Full name in bold dark title */}
                <h4 className="font-bold text-xs md:text-sm text-slate-800 tracking-tight leading-snug group-hover:text-[#006A4E] transition-all">
                  {staff.name}
                </h4>
                
                <p className="text-4xs text-gray-400 font-semibold mb-2 mt-1 uppercase tracking-wide">
                  {staff.category === 'dusun' ? 'Wilayah Kewilayahan' : 'Kantor Balai Desa'}
                </p>

                {/* Contact phone number displayed directly on card as in Figma */}
                <div className="mt-auto w-full pt-3.5 border-t border-gray-150 flex items-center justify-center gap-1 text-[#006A4E] text-3xs font-semibold font-mono bg-[#FFFFF0] py-1 rounded-full border">
                  <Phone size={10} />
                  <span>{staff.phone}</span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </section>

      {/* 4.5.4 Detail Informasi Pejabat (Modal Dialog) */}
      {selectedStaff && (
        <div className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-xs animate-fade-in_modal">
          <div className="bg-[#FFFFF0] text-[#1A1A1A] w-full max-w-md rounded-2xl shadow-xl overflow-hidden border border-[#006A4E]/10 flex flex-col max-h-[85vh]">
            
            {/* Top Close header */}
            <div className="flex justify-between items-center px-6 py-4.5 bg-[#006A4E] text-[#FFFFF0] sticky top-0 z-10 shadow-xs">
              <span className="text-2xs font-extrabold uppercase tracking-widest flex items-center gap-1.5 font-sans">
                <Users size={14} />
                <span>Detail Profil Aparatur</span>
              </span>
              <button 
                onClick={() => setSelectedStaff(null)}
                className="text-[#FFFFF0]/80 hover:text-white transition-colors focus:outline-none"
              >
                <X size={20} />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              
              {/* Card visual overview */}
              <div className="flex items-center gap-4.5 border-b border-gray-200/80 pb-5">
                <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-[#006A4E]/50 shadow-sm shrink-0">
                  <img 
                    src={selectedStaff.photo} 
                    alt={selectedStaff.name} 
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <h4 className="font-bold text-sm md:text-base text-slate-800 tracking-tight leading-snug">{selectedStaff.name}</h4>
                  <p className="text-2xs font-extrabold text-[#006A4E] uppercase tracking-wider">{selectedStaff.role}</p>
                  
                  {selectedStaff.nip && (
                    <p className="text-3xs text-gray-500 font-mono mt-1 font-semibold">NIP: {selectedStaff.nip}</p>
                  )}
                </div>
              </div>

              {/* Bio description */}
              <div className="space-y-2.5">
                <h5 className="text-2xs font-bold text-gray-500 uppercase tracking-widest inline-flex items-center gap-1">
                  <Info size={12} />
                  <span>Biografi & Tugas Pokok</span>
                </h5>
                <p className="text-xs text-slate-700 leading-relaxed font-light text-justify bg-white border p-3.5 rounded-xl">
                  {selectedStaff.bio}
                </p>
              </div>

              {/* Contact numbers directly readable */}
              <div className="space-y-3 pt-2">
                <h5 className="text-2xs font-bold text-gray-500 uppercase tracking-widest">
                  Kontak Pelayanan Resmi
                </h5>
                <div className="grid grid-cols-1 gap-2 text-2xs font-semibold">
                  
                  <a 
                    href={`tel:${selectedStaff.phone}`}
                    className="flex items-center justify-between p-3 bg-white hover:bg-[#F5F7F6] border rounded-xl transition-colors text-slate-700 font-mono"
                  >
                    <div className="flex items-center gap-2">
                      <Phone size={13} className="text-[#006A4E]" />
                      <span>{selectedStaff.phone}</span>
                    </div>
                    <span className="text-3xs font-bold text-[#006A4E]/50 uppercase tracking-widest mr-1">Hubungi &gt;</span>
                  </a>

                  <a 
                    href={`mailto:${selectedStaff.email}`}
                    className="flex items-center justify-between p-3 bg-white hover:bg-[#F5F7F6] border rounded-xl transition-colors text-slate-700 font-mono"
                  >
                    <div className="flex items-center gap-2">
                      <Mail size={13} className="text-[#006A4E]" />
                      <span className="truncate max-w-[200px]">{selectedStaff.email}</span>
                    </div>
                    <span className="text-3xs font-bold text-[#006A4E]/50 uppercase tracking-widest mr-1">Kirim Email &gt;</span>
                  </a>

                </div>
              </div>

              {/* Status information blocks */}
              <div className="grid grid-cols-2 gap-3.5 pt-4 border-t border-gray-150">
                <div className="p-3 bg-white border border-gray-200 rounded-xl text-center shadow-2xs">
                  <p className="text-3xs text-gray-400 font-bold uppercase tracking-wider">Status Dinas</p>
                  <p className="text-2xs font-extrabold text-[#006A4E] mt-0.5 uppercase tracking-wide">Aktif Melayani</p>
                </div>
                <div className="p-3 bg-white border border-gray-200 rounded-xl text-center shadow-2xs">
                  <p className="text-3xs text-gray-400 font-bold uppercase tracking-wider">Lokasi Kantor</p>
                  <p className="text-2xs font-bold text-slate-700 mt-0.5">Balai Desa</p>
                </div>
              </div>

            </div>

            {/* Bottom panel */}
            <div className="bg-[#F5F7F6] border-t border-gray-150 px-6 py-4 flex justify-end">
              <button
                onClick={() => setSelectedStaff(null)}
                className="px-5 py-2.5 bg-[#006A4E] hover:bg-[#00553e] text-[#FFFFF0] text-xs font-bold rounded-xl transition-all shadow-sm"
              >
                Tutup Detail Aparatur
              </button>
            </div>

          </div>
        </div>
      )}

      {/* 4.6 JADWAL / INFORMASI KEGIATAN DESA (Agenda/Schedule List) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
        
        <div className="text-center md:text-left">
          <span className="text-[11px] md:text-xs font-bold text-[#006A4E] uppercase tracking-wider block">JADWAL KEGIATAN</span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans mt-0.5">
            Agenda Desa Bulan Juni–Juli 2026
          </h2>
          <p className="text-xs text-gray-500 font-light leading-relaxed">
            Ikuti berbagai aktivitas, kemitraan gotong-royong, musyawarah program pembangunan, dan pelayanan kesehatan puskesmas terdekat.
          </p>
        </div>

        {/* List of horizontal scheduling cards matched to Figma screenshot */}
        <div className="space-y-4">
          {VILLAGE_EVENTS.map((event) => (
            <div 
              key={event.id}
              className="bg-[#FFFFFF] border border-gray-200 rounded-2xl p-4.5 md:p-6 shadow-2ns hover:shadow-xs hover:border-[#006A4E]/30 transition-all flex flex-col md:flex-row md:items-center gap-4 group"
            >
              {/* Date Box Calendar badge */}
              <div className="flex md:flex-col items-center justify-center shrink-0 w-full md:w-16 h-12 md:h-16 bg-[#006A4E] text-[#FFFFF0] rounded-xl font-sans relative overflow-hidden shadow-xs gap-1.5 md:gap-0">
                <span className="text-[10px] md:text-3xs uppercase tracking-widest text-[#FFFFF0]/80 font-bold md:block leading-none">{event.month}</span>
                <span className="text-base md:text-2xl font-extrabold md:block leading-none">{event.day}</span>
              </div>

              {/* Event Content titles */}
              <div className="flex-1 space-y-1.5">
                <h3 className="font-bold text-xs md:text-sm text-slate-800 group-hover:text-[#006A4E] transition-colors pr-2 leading-snug">
                  {event.title}
                </h3>
                
                {/* Meta details (location, clock) */}
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-3xs md:text-2xs text-gray-500 font-medium">
                  <div className="flex items-center gap-1">
                    <MapPin size={12} className="text-[#006A4E]/70" />
                    <span>{event.location}</span>
                  </div>
                  <div className="flex items-center gap-1">
                    <Clock size={12} className="text-[#006A4E]/70" />
                    <span>{event.time}</span>
                  </div>
                </div>
              </div>

              {/* Interactive Participate action indicator */}
              <div className="pt-2 md:pt-0 shrink-0 border-t md:border-t-0 md:pl-4 border-gray-100 flex justify-end">
                <span className="text-3xs font-extrabold uppercase tracking-widest bg-[#F5F7F6] text-slate-500 py-1.5 px-3 rounded-lg group-hover:bg-[#006A4E]/5 group-hover:text-[#006A4E] transition-colors">
                  Dihadiri Warga
                </span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 4.7 GALERI / DOKUMENTASI DESA (Photo Gallery Layout) */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-10 space-y-8">
        
        <div className="text-center md:text-left">
          <span className="text-[11px] md:text-xs font-bold text-[#006A4E] uppercase tracking-wider block">GALERI DESA</span>
          <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans mt-0.5">
            Dokumentasi Kegiatan Desa Sido Mulyo
          </h2>
          <p className="text-xs text-gray-500 font-light">
            Lembaran potret dokumentasi kegiatan sosial, prasarana, alam lestari, dan kriya kerajinan andalan warga setempat.
          </p>
        </div>

        {/* Gallery Image Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {GALLERY_IMAGES.map((img) => (
            <div 
              key={img.id}
              className="bg-[#FFFFFF] border border-gray-200 rounded-3xl overflow-hidden shadow-2ns group"
            >
              <div className="h-56 md:h-64 overflow-hidden relative">
                <img 
                  src={img.src} 
                  alt={img.alt} 
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-500 brightness-95"
                />
                
                {/* Visual glassmorphism overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 p-5 flex flex-col justify-end text-white">
                  <h4 className="font-bold text-xs leading-snug text-[#FFFFF0]">{img.caption}</h4>
                </div>
              </div>
              <div className="p-4 bg-white border-t border-gray-50 flex flex-col justify-between">
                <h3 className="font-bold text-2xs md:text-xs text-slate-800 truncate">{img.alt}</h3>
                <span className="text-4xs text-gray-400 font-bold uppercase tracking-widest mt-0.5">Potret Sido Mulyo</span>
              </div>
            </div>
          ))}
        </div>

      </section>

      {/* 4.8 KIRIM SARAN / MASUKAN (Feedback/Suggestion Form) */}
      <section className="max-w-4xl mx-auto px-6 md:px-12 py-10">
        <div className="bg-[#FFFFFF] border-2 border-[#006A4E]/20 rounded-3xl p-6 md:p-10 shadow-sm relative overflow-hidden">
          
          {/* Subtle background overlay */}
          <div className="absolute top-0 right-0 w-24 h-24 bg-[#006A4E]/5 rounded-bl-full pointer-events-none" />

          {/* Form Header */}
          <div className="text-center space-y-1 pb-6 border-b border-gray-150 mb-8">
            <span className="p-1 bg-[#006A4E]/10 text-[#006A4E] rounded-md text-3xs font-extrabold uppercase tracking-widest inline-flex items-center gap-1">
              <MessageSquare size={10} />
              <span>Kotak Aspirasi Warga</span>
            </span>
            <h2 className="text-xl md:text-2xl font-bold tracking-tight text-slate-800 font-sans mt-1">
              Kirim Saran / Masukan
            </h2>
            <p className="text-xs text-gray-500 font-light">
              Saluran tertulis bagi warga maupun masyarakat umum untuk menyampaikan masukan, kritik membangun, maupun aspirasi perbaikan layanan desa.
            </p>
          </div>

          {/* Form action state */}
          {isSubmitted ? (
            <div className="p-8 text-center flex flex-col items-center justify-center space-y-4 animate-scale-up">
              <div className="w-16 h-16 bg-[#10B981]/15 text-[#10B981] rounded-full flex items-center justify-center anim-pulse">
                <CheckCircle2 size={40} />
              </div>
              <div className="space-y-1.5">
                <h3 className="text-base md:text-lg font-bold text-slate-800">Aspirasi Berhasil Terkirim</h3>
                <p className="text-xs text-gray-500 max-w-md mx-auto leading-relaxed">
                  Terima kasih banyak atas partisipasi aktif Anda! Saran Anda telah tercatat secara resmi di server aspirasi dukcapil Desa Sido Mulyo dan siap dibaca oleh kabinet pemerintah desa demi peningkatan kualitas layanan bersama.
                </p>
              </div>
              <button 
                onClick={() => setIsSubmitted(false)}
                className="mt-6 px-5 py-2.5 bg-[#006A4E] hover:bg-[#00553e] text-white text-xs font-bold rounded-xl transition-all"
              >
                Kirim Saran Lainnya
              </button>
            </div>
          ) : (
            <form onSubmit={handleSaranSubmit} className="space-y-5">
              
              {/* Nama / Inisial */}
              <div className="space-y-1.5">
                <label htmlFor="input_nama" className="text-3xs uppercase font-extrabold tracking-widest text-slate-500 block">Nama / Inisial *</label>
                <input 
                  id="input_nama"
                  type="text" 
                  required
                  placeholder="Contoh: Budi Santoso / B.S."
                  value={saranForm.nama}
                  onChange={(e) => setSaranForm({ ...saranForm, nama: e.target.value })}
                  className="w-full px-4 py-2.5 text-xs bg-[#F5F7F6] border border-gray-200 rounded-xl focus:border-[#006A4E] focus:bg-white focus:outline-none text-[#1A1A1A] font-semibold transition-all"
                />
              </div>

              {/* Saran / Masukan */}
              <div className="space-y-1.5">
                <label htmlFor="input_pesan" className="text-3xs uppercase font-extrabold tracking-widest text-slate-500 block">Saran / Masukan *</label>
                <textarea 
                  id="input_pesan"
                  rows={4}
                  required
                  placeholder="Masukkan ide, saran, masukan, atau kritik membangun Anda di sini..."
                  value={saranForm.pesan}
                  onChange={(e) => setSaranForm({ ...saranForm, pesan: e.target.value })}
                  className="w-full px-4 py-3 text-xs bg-[#F5F7F6] border border-gray-200 rounded-xl focus:border-[#006A4E] focus:bg-white focus:outline-none text-[#1A1A1A] leading-relaxed font-light transition-all resize-y"
                ></textarea>
              </div>

              {/* Submit button */}
              <div className="pt-2 flex justify-end">
                <button
                  type="submit"
                  className="px-6 py-3 bg-[#006A4E] hover:bg-[#00553e] text-[#FFFFF0] text-3xs font-extrabold uppercase tracking-widest rounded-xl transition-all shadow-md flex items-center gap-1.5 active:scale-98"
                >
                  <Send size={12} />
                  <span>Kirim</span>
                </button>
              </div>

            </form>
          )}

        </div>
      </section>

    </div>
  );
}
