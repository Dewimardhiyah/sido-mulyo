import { NewsArticle, Product, VillageStat, StaffMember } from './types';

export const VILLAGE_STATS: VillageStat[] = [
  {
    id: '1',
    label: 'Total Penduduk',
    value: '2.847',
    unit: 'Jiwa',
    iconName: 'users'
  },
  {
    id: '2',
    label: 'Kepala Keluarga',
    value: '763',
    unit: 'KK',
    iconName: 'home'
  },
  {
    id: '3',
    label: 'Luas Wilayah',
    value: '4,28',
    unit: 'km²',
    iconName: 'map'
  },
  {
    id: '4',
    label: 'Lahan Pertanian',
    value: '312',
    unit: 'Hektar',
    iconName: 'leaf'
  }
];

export const NEWS_ARTICLES: NewsArticle[] = [
  {
    id: '1',
    title: 'Panen Raya Padi Gogo 2025: Produktivitas Meningkat 18%',
    summary: 'Desa Sido Mulyo berhasil mencapai target produksi padi gogo sebesar 4,2 ton per hektar pada musim tanam 2025 berkat sistem fertigasi modern.',
    content: `Gabungan Kelompok Tani (Gapoktan) "Tani Makmur" Desa Sido Mulyo bersama seluruh warga desa merayakan keberhasilan Panen Raya Padi Gogo 2025 di area persawahan Dusun Krajan. Hasil panen periode tanaman tahun ini menunjukkan lonjakan produktivitas yang signifikan sebesar 18% dibandingkan musim tanam tahun lalu.

Berdasarkan hasil survei ubinan yang dilakukan oleh petugas penyuluh lapangan bersama Tim IT Desa Sido Mulyo, rata-rata hasil produktivitas mencapai 4,2 ton gabah kering panen per hektar. Peningkatan ini sangat dipengaruhi oleh penggunaan teknologi pengairan baru yang lancar serta pemanfaatan pupuk hayati mandiri yang dirintis para pemuda tani.

Kepala Desa Sido Mulyo, Bapak Hartono, menyatakan rasa syukurnya:
"Hasil panen yang luar biasa ini membuktikan bahwa adaptasi pertanian tangguh iklim berbasis organik di wilayah Sido Mulyo berjalan sukses. Pemerintah desa berkomitmen terus menggelontorkan Dana Desa untuk menyempurnakan saluran air pendukung dan memfasilitasi mesin perontok serta pengolah padi."

Kebersamaan warga dalam tradisi syukuran panen raya ini dilanjutkan dengan makan tumpeng hasil bumi perdana bersama di gubug balai tani setempat sebagai wujud syukur kearifan lokal.`,
    image: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=1200&q=80',
    category: 'Pertanian',
    date: '10 Juni 2025',
    author: 'Dinas Pertanian Sido Mulyo',
    views: 342
  },
  {
    id: '2',
    title: 'Musrenbang Desa 2025: Warga Usulkan 47 Program Pembangunan',
    summary: 'Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) Sido Mulyo berlangsung tertib guna merumuskan proyek skala prioritas tahun anggaran depan.',
    content: `Pemerintah Desa Sido Mulyo menyelenggarakan Musyawarah Perencanaan Pembangunan Desa (Musrenbangdes) dalam rangka penyusunan Rencana Kerja Pemerintah Desa (RKPDes) Tahun Anggaran 2026. Pertemuan ini bertempat di Gedung Pertemuan Serbaguna Sido Mulyo dan dihadiri oleh perwakilan warga dari seluruh rukun tetangga, tokoh adat, serta kader PKK.

Dari jalannya diskusi kelompok terpadu yang dipimpin langsung oleh Ketua BPD dan Sekretaris Desa Ahmad Subandi, terkumpul sebanyak 47 usulan pembangunan dari tingkat dusun hingga sub-sektor kemasyarakatan. Usulan-usulan ini didominasi oleh perbaikan jalan lingkung, pelatihan wirausaha ibu-ibu, dan peningkatan alat kesehatan posyandu.

Adapun kriteria penayangan kegiatan prioritas akan dievaluasi oleh tim delegasi kecamatan untuk diputuskan dalam forum kelanjutan. Kepala Desa kembali menegaskan bahwa penganggaran pembangunan akan dilakukan secara transparan, partisipatif, serta fokus pada pengentasan kemiskinan dan ketahanan pangan berkelanjutan di Desa Sido Mulyo.`,
    image: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&w=1200&q=80',
    category: 'Pemerintahan',
    date: '8 Juni 2025',
    author: 'Kader Pemerintahan Sido Mulyo',
    views: 218
  },
  {
    id: '3',
    title: 'Pelatihan Batik Ikat Celup: 32 Ibu PKK Raih Sertifikasi',
    summary: 'Melalui program pemberdayaan ekonomi perempuan kelompok PKK Desa Sido Mulyo sukses menyelenggarakan ujian kompetensi kriya tekstil lokal bernilai seni tinggi.',
    content: `Sebanyak 32 ibu rumah tangga penggerak rukun tetangga di bawah naungan Tim Penggerak PKK Sido Mulyo sukses menempuh rangkaian ujian kompetensi dan menerima sertifikasi resmi keahlian membatik tulis khas ikat celup. Kelas intensif ini mendatangkan ahli instruktur kriya dari dinas perindustrian kabupaten.

Kegiatan ini dilaksanakan selama lima hari dengan agenda dasar penyiapan bahan kain putih, pembuatan pola rintang warna lilin, pencelupan warna dasar dari tanaman alami, hingga trik pemasaran produk di platform digital Lapak Kampung.

Ibu Sri Wahyuni selaku Ketua PKK Desa Sido Mulyo menjelaskan:
"Sertifikasi ini adalah jembatan emas bagi para ibu untuk mulai memproduksi batik secara komersil dalam kelompok usaha mandiri. Kami optimis produk batik Sido Mulyo memiliki daya tarik khusus karena menggunakan corak etnik tradisional yang unik dan elegan."`,
    image: 'https://images.unsplash.com/photo-1621574539437-4b7cb63120b8?auto=format&fit=crop&w=1200&q=80',
    category: 'UMKM',
    date: '4 Juni 2025',
    author: 'Ny. Sri Wahyuni',
    views: 187
  },
  {
    id: '4',
    title: 'Pembangunan Jalan Beton Dusun Krajan Selesai Tepat Waktu',
    summary: 'Pengecoran jalan poros penghubung pemukiman warga sepanjang 850 meter telah diserahterimakan guna mendukung arus distribusi pertanian desa.',
    content: `Proses pengerjaan fisik pengecoran jalan rabat beton di Dusun Krajan, Desa Sido Mulyo akhirnya rampung dikerjakan 100% sesuai jadwal rancangan anggaran. Pembangunan ini dibiayai penuh oleh alokasi Dana Desa bidang infrastruktur wilayah terpencil.

Selama ini, akses jalan di Dusun Krajan sering becek berlumpur saat musim penghujan sehingga menghambat petani mengangkut hasil bumi ke pasar pusat kecamatan. Kepala Urusan Pembangunan Bambang Irawan menyatakan bahwa konstruksi beton berketebalan 15 cm ini telah diuji kelayakan tonase kendaraan sedang.

Warga menyambut gembira rampungnya pembangunan jalan utama ini dengan menyelenggarakan kenduri selamatan bersama di sepanjang jalan baru sebagai penanda resmi operasional lalu lintas desa yang kini aman bertenaga.`,
    image: 'https://images.unsplash.com/photo-1501179691627-eebe1dbad367?auto=format&fit=crop&w=1200&q=80',
    category: 'Infrastruktur',
    date: '2 Juni 2025',
    author: 'Kaur Pembangunan Sido Mulyo',
    views: 155
  },
  {
    id: '5',
    title: 'Pemeriksaan Kesehatan Gratis Lansia di Posyandu Sido Waras',
    summary: 'Tim Kesehatan memeriksa kondisi kebugaran lansia serta membagikan tumpukan suplemen nutrisi dasar guna mewujudkan lansia tangguh mandiri Sido Mulyo.',
    content: `Dalam rangka menjaga kualitas hidup penduduk usia senja, Posyandu Lansia "Sido Waras" Desa Sido Mulyo menggelar baksos pemeriksaan medis gratis rutin bulanan. Program ini berkolaborasi aktif dengan bidan puskesmas pembantu pembimbing.

Sebanyak 84 lansia dari seluruh rukun tetangga hadir mengikuti penimbangan berat badan, cek kadar gula darah, kolesterol, asam urat, serta konsultasi nutrisi langsung bersama dokter daerah.

"Kami fokus pada deteksi dini penyakit tidak menular (degeneratif) demi mengupayakan pencegahan dini dan pengobatan dasar yang berkelanjutan bagi para tetua kami," ungkap Kader Kesehatan pembina kegiatan.`,
    image: 'https://images.unsplash.com/photo-1516690561799-46d8f74f90f6?auto=format&fit=crop&w=1200&q=80',
    category: 'Kesehatan',
    date: '28 Mei 2025',
    author: 'Tim Kesehatan Sido Mulyo',
    views: 112
  },
  {
    id: '6',
    title: 'Gerakan Tanam 1.000 Pohon di Bantaran Sungai Klawing',
    summary: 'Mitigasi ancaman bencana tanah longsor akibat abrasi genangan air sungai dilakukan dengan reboisasi pohon vetiver dan bambu apus.',
    content: `Organisasi Karang Taruna Hijau rukun pemuda Desa Sido Mulyo bersama perwakilan masyarakat melaksanakan aksi tanam pohon serentak di sepanjang bantaran aliran Sungai Klawing. Sektor utara perbatasan desa ini merupakan zona rawan tergerus debit air limpahan hujan.

Sebanyak 1.000 bibit tanaman berakar kuat terdiri atas bambu apus, vetiver, beringin gunung, dan bibit tanaman mahoni produktif ditanam teratur bergotong royong. Program ini disokong penuh oleh Dinas Lingkungan Hidup kabupaten guna memulihkan fungsi ekologis tanggul sungai terluar Sido Mulyo.

"Menjaga alam adalah investasi warisan kehidupan generasi masa depan sekalian anak cucu kita agar tidak menderita karena musibah alam," terang perwakilan pemuda pelopor lingkungan.`,
    image: 'https://images.unsplash.com/photo-1448375240586-882707db888b?auto=format&fit=crop&w=1200&q=80',
    category: 'Lingkungan',
    date: '24 Mei 2025',
    author: 'Karang Taruna Hijau',
    views: 94
  }
];

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Batik Tulis Sido Luhur Mulyo',
    price: 'Rp 350.000',
    unit: 'pcs',
    isAvailable: true,
    description: 'Batik tulis buatan tangan asli kelompok PKK Desa Sido Mulyo dengan pewarna alami dari tanaman sekitar desa. Motif khas melambangkan kesejahteraan batin dan kerukunan warga.',
    image: 'https://images.unsplash.com/photo-1605807618218-0504ad1769d6?auto=format&fit=crop&w=800&q=80',
    seller: 'Koperasi PKK Mandiri',
    sellerAddress: 'Sekretariat PKK, RT 02 Dusun Krajan',
    sellerSince: '2022',
    phone: '6281234567890',
    category: 'Kerajinan',
    rating: 4.8,
    soldCount: 42
  },
  {
    id: '2',
    name: 'Keripik Pisang Tanduk Renyah',
    price: 'Rp 15.000',
    unit: 'bungkus',
    isAvailable: true,
    description: 'Terbuat dari pisang tanduk organik hasil kebun warga desa Sido Mulyo. Dipotong tipis dan digoreng higienis dengan sedikit garam kelapa asli tanpa bahan pengawet.',
    image: 'https://images.unsplash.com/photo-1531080764138-0f29427ecaaa?auto=format&fit=crop&w=800&q=80',
    seller: 'Warung Bu Sumi',
    sellerAddress: 'Dusun Sidodadi, RT 04 RW 02',
    sellerSince: '2019',
    phone: '6281234567891',
    category: 'Makanan',
    rating: 4.9,
    soldCount: 156
  },
  {
    id: '3',
    name: 'Beras Organik Pandan Wangi',
    price: 'Rp 85.000',
    unit: '5 kg',
    isAvailable: true,
    description: 'Beras sehat premium yang diairi langsung oleh saluran irigasi beton pegunungan Sido Mulyo. Diproses tanpa pestisida kimiawi, memiliki aroma harum pandan alami.',
    image: 'https://images.unsplash.com/photo-1586201375761-83865001e31c?auto=format&fit=crop&w=800&q=80',
    seller: 'Kelompok Tani Makmur',
    sellerAddress: 'Gudang Tani Jaya, Dusun Purwosari',
    sellerSince: '2015',
    phone: '6281234567892',
    category: 'Pertanian',
    rating: 5.0,
    soldCount: 310
  },
  {
    id: '4',
    name: 'Anyaman Bambu Tradisional',
    price: 'Rp 45.000',
    unit: 'pcs',
    isAvailable: true,
    description: 'Peti anyaman serbaguna berbahan dasar bambu apus kualitas tinggi tahan rayap buatan pengrajin Sido Mulyo. Cocok untuk wadah bumbu dapur, buah, atau hiasan meja.',
    image: 'https://images.unsplash.com/photo-1595475241984-b18bc325ae90?auto=format&fit=crop&w=800&q=80',
    seller: 'Sanggar Bambu Mulyo',
    sellerAddress: 'Sentra Kraft Bambu, Dusun Krajan',
    sellerSince: '2021',
    phone: '6281234567893',
    category: 'Kerajinan',
    rating: 4.7,
    soldCount: 88
  },
  {
    id: '5',
    name: 'Madu Randu Asli Sido Mulyo',
    price: 'Rp 110.000',
    unit: 'botol',
    isAvailable: true,
    description: 'Madu murni hasil peternakan lebah madu pohon randu di lereng utara Sido Mulyo. Terjamin keasliannya, kaya dengan antioksidan alami dan sangat baik untuk imunitas tubuh.',
    image: 'https://images.unsplash.com/photo-1587049352846-4a222e784d38?auto=format&fit=crop&w=800&q=80',
    seller: 'Pak Rudi Ternak Lebah',
    sellerAddress: 'Kawasan Apiari Lestari, Dusun Krajan',
    sellerSince: '2020',
    phone: '6281234567894',
    category: 'Pertanian',
    rating: 4.9,
    soldCount: 123
  },
  {
    id: '6',
    name: 'Jasa Desain & Konsultasi Pertanian Modern',
    price: 'Hubungi untuk Penawaran',
    unit: 'paket',
    isAvailable: true,
    description: 'Pelatihan teknis hidroponik, survei kesuburan tanah, dan pembuatan sistem fertigasi mikro hemat air oleh tenaga ahli pemuda tani ikatan Sido Mulyo.',
    image: 'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&w=800&q=80',
    seller: 'Karang Taruna Tani Hijau Sido Mulyo',
    sellerAddress: 'Posko Pemuda Karang Taruna, Balai Desa',
    sellerSince: '2023',
    phone: '6281234567895',
    category: 'Jasa',
    rating: 4.6,
    soldCount: 15
  },
  {
    id: '7',
    name: 'Kue Semprong Wijen Lembut',
    price: 'Rp 20.000',
    unit: 'toples',
    isAvailable: true,
    description: 'Kue tradisional resep turun-temurun buatan Bu Sumi. Sangat garing dengan tebaran wijen organik yang harum dan manis pas di lidah.',
    image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?auto=format&fit=crop&w=800&q=80',
    seller: 'Warung Bu Sumi',
    sellerAddress: 'Dusun Sidodadi, RT 04 RW 02',
    sellerSince: '2019',
    phone: '6281234567891',
    category: 'Makanan',
    rating: 4.9,
    soldCount: 94
  },
  {
    id: '8',
    name: 'Bawang Merah Brebes Super Sido Mulyo',
    price: 'Rp 32.000',
    unit: 'kg',
    isAvailable: true,
    description: 'Bawang merah hasil panen langsung dari persawahan subur Sido Mulyo. Ukuran umbi besar, padat, kering jemur alami sehingga tahan simpan lama.',
    image: 'https://images.unsplash.com/photo-1508747703725-719ae257c14a?auto=format&fit=crop&w=800&q=80',
    seller: 'Kelompok Tani Makmur',
    sellerAddress: 'Gudang Tani Jaya, Dusun Purwosari',
    sellerSince: '2015',
    phone: '6281234567892',
    category: 'Pertanian',
    rating: 4.8,
    soldCount: 180
  },
  {
    id: '9',
    name: 'Selendang Tenun Lurik Khas',
    price: 'Rp 120.000',
    unit: 'pcs',
    isAvailable: false, // let's mark one product as Out of Stock to showcase "Informasi Ketersediaan"
    description: 'Selendang tenun manual non-mesin dengan pola lurik khas yang diwariskan leluhur Desa Sido Mulyo. Sangat anggun untuk acara formal.',
    image: 'https://images.unsplash.com/photo-1583847268964-b28dc8f51f92?auto=format&fit=crop&w=800&q=80',
    seller: 'Koperasi PKK Mandiri',
    sellerAddress: 'Sekretariat PKK, RT 02 Dusun Krajan',
    sellerSince: '2022',
    phone: '6281234567890',
    category: 'Kerajinan',
    rating: 4.7,
    soldCount: 29
  }
];

export const STAFF_MEMBERS: StaffMember[] = [
  {
    id: '1',
    name: 'Hartono, S.Sos.',
    role: 'Kepala Desa',
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'Menjabat sejak tahun 2021 dengan visi pembangunan partisipatif, transparan, dan berbasis kemandirian ekonomi desa Sido Mulyo.'
  },
  {
    id: '2',
    name: 'Ahmad Subandi, S.E.',
    role: 'Sekretaris Desa',
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'Mengelola administrasi kependudukan dan penyaluran anggaran untuk program kesejahteraan warga desa Sido Mulyo.'
  },
  {
    id: '3',
    name: 'Sri Wahyuni',
    role: 'Ketua Tim Penggerak PKK',
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'Menggerakkan ibu-ibu PKK Sido Mulyo dalam pembinaan kesehatan ibu-anak, literasi, serta keragaman usaha mikro kerajinan.'
  },
  {
    id: '4',
    name: 'Bambang Irawan',
    role: 'Kepala Urusan Pembangunan',
    photo: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&h=400&q=80',
    bio: 'Bertanggung jawab atas pengawasan proyek infrastruktur publik desa Sido Mulyo seperti jalan, jembatan, dan saluran air.'
  }
];
