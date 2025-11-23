import React, { useState } from 'react';
import { PageState } from '../types';

interface HeaderProps {
  activePage: PageState;
  onNavigate: (page: PageState) => void;
}

export const Header: React.FC<HeaderProps> = ({ activePage, onNavigate }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems = [
    { label: '首页', value: PageState.HOME },
    { label: '非遗故事', value: PageState.STORY },
    { label: '产品中心', value: PageState.PRODUCTS },
    { label: '合作方案', value: PageState.COOPERATION },
    { label: '新闻动态', value: PageState.NEWS },
    { label: '联系我们', value: PageState.CONTACT },
  ];

  return (
    <header className="sticky top-0 z-50 bg-paper-white/95 backdrop-blur-sm shadow-md border-b-2 border-chinese-gold/30">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo Area */}
          <div className="flex-shrink-0 flex items-center cursor-pointer" onClick={() => onNavigate(PageState.HOME)}>
            <div className="w-10 h-10 bg-chinese-red rounded-full flex items-center justify-center text-chinese-gold font-serif font-bold text-xl border-2 border-chinese-gold mr-3">
              侯
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl text-ink-black font-bold tracking-wider">侯氏布艺</span>
              <span className="text-xs text-gray-600 tracking-widest">非物质文化遗产</span>
            </div>
          </div>

          {/* Desktop Nav */}
          <nav className="hidden md:flex space-x-8">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => onNavigate(item.value)}
                className={`text-base font-medium transition-colors duration-300 hover:text-chinese-red font-sans relative group
                  ${activePage === item.value ? 'text-chinese-red' : 'text-gray-700'}
                `}
              >
                {item.label}
                <span className={`absolute bottom-[-4px] left-0 w-full h-0.5 bg-chinese-red transform origin-left transition-transform duration-300 ${activePage === item.value ? 'scale-x-100' : 'scale-x-0 group-hover:scale-x-100'}`}></span>
              </button>
            ))}
          </nav>

          {/* Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="text-gray-700 hover:text-chinese-red focus:outline-none"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isMobileMenuOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-paper-white border-t border-gray-200 shadow-lg">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
            {navItems.map((item) => (
              <button
                key={item.value}
                onClick={() => {
                  onNavigate(item.value);
                  setIsMobileMenuOpen(false);
                }}
                className={`block w-full text-left px-3 py-3 rounded-md text-base font-medium ${
                  activePage === item.value ? 'bg-chinese-red text-white' : 'text-gray-700 hover:bg-gray-100'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};