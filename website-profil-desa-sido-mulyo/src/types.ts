export type ArticleCategory = 'Pertanian' | 'Pemerintahan' | 'UMKM' | 'Infrastruktur' | 'Kesehatan' | 'Lingkungan';

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  image: string;
  category: ArticleCategory;
  date: string;
  author: string;
  views?: number;
}

export type ProductCategory = 'Makanan' | 'Kerajinan' | 'Pertanian' | 'Jasa';

export interface Product {
  id: string;
  name: string;
  price: string;
  unit: string; // e.g. pc, kg, ikat, botol, paket
  isAvailable: boolean;
  description: string;
  image: string;
  seller: string;
  sellerAddress?: string;
  sellerSince?: string;
  phone: string; // WhatsApp number
  category: ProductCategory;
  rating?: number;
  soldCount?: number;
}

export interface VillageStat {
  id: string;
  label: string;
  value: string;
  unit: string;
  iconName: 'users' | 'home' | 'map' | 'leaf';
}

export interface StaffMember {
  id: string;
  name: string;
  role: string;
  photo: string;
  bio: string;
}

export type ActivePage = 'beranda' | 'berita' | 'monografi' | 'tentang' | 'lapak';
