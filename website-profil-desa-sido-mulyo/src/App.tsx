/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import BerandaView from './components/BerandaView';
import BeritaView from './components/BeritaView';
import MonografiView from './components/MonografiView';
import TentangView from './components/TentangView';
import LapakView from './components/LapakView';
import { ActivePage, NewsArticle } from './types';

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('beranda');
  const [selectedArticleForReader, setSelectedArticleForReader] = useState<NewsArticle | null>(null);

  // Smooth tab changer that resets scroll positions
  const handlePageChange = (newPage: ActivePage) => {
    setActivePage(newPage);
    setSelectedArticleForReader(null); // Reset read content on manual tab click
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Navigates directly from Beranda slider to the full news detail page
  const handleReadArticleFromBeranda = (article: NewsArticle) => {
    setSelectedArticleForReader(article);
    setActivePage('berita');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const renderActiveView = () => {
    switch (activePage) {
      case 'beranda':
        return (
          <BerandaView 
            onPageChange={handlePageChange} 
            onReadArticle={handleReadArticleFromBeranda} 
          />
        );
      case 'berita':
        return (
          <BeritaView 
            initialArticle={selectedArticleForReader} 
          />
        );
      case 'monografi':
        return <MonografiView />;
      case 'tentang':
        return <TentangView />;
      case 'lapak':
        return <LapakView />;
      default:
        return (
          <BerandaView 
            onPageChange={handlePageChange} 
            onReadArticle={handleReadArticleFromBeranda} 
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFFF0] flex flex-col font-sans transition-colors duration-300">
      {/* Universal Government header banner */}
      <Header activePage={activePage} onPageChange={handlePageChange} />

      {/* Main viewport segment */}
      <main className="flex-1 w-full max-w-[1440px] mx-auto bg-[#FFFFF0] shadow-2xs">
        {renderActiveView()}
      </main>

      {/* Structured footer directory */}
      <Footer onPageChange={handlePageChange} />
    </div>
  );
}

