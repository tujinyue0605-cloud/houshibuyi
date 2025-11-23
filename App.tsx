import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { Story } from './pages/Story';
import { Products } from './pages/Products';
import { Cooperation } from './pages/Cooperation';
import { News } from './pages/News';
import { Contact } from './pages/Contact';
import { PageState } from './types';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<PageState>(PageState.HOME);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const renderPage = () => {
    switch (currentPage) {
      case PageState.HOME:
        return <Home onNavigate={setCurrentPage} />;
      case PageState.STORY:
        return <Story />;
      case PageState.PRODUCTS:
        return <Products />;
      case PageState.COOPERATION:
        return <Cooperation />;
      case PageState.NEWS:
        return <News />;
      case PageState.CONTACT:
        return <Contact />;
      default:
        return <Home onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col font-sans text-ink-black selection:bg-chinese-red selection:text-white">
      <Header activePage={currentPage} onNavigate={setCurrentPage} />
      <main className="flex-grow">
        {renderPage()}
      </main>
      <Footer onNavigate={setCurrentPage} />
      
      {/* Global Styles for Font Injection */}
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; transform: translateY(10px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .animate-fade-in {
          animation: fade-in 0.6s ease-out forwards;
        }
      `}</style>
    </div>
  );
};

export default App;