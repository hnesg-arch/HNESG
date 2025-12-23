
import React, { useState, useEffect } from 'react';

const Header: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? 'bg-white shadow-md py-3' : 'bg-transparent py-5'}`}>
      <div className="container mx-auto px-4 flex justify-between items-center">
        <div className="flex items-center space-x-2">
          <div className="w-8 h-8 bg-[#002C5F] rounded flex items-center justify-center">
            <span className="text-white font-bold">E</span>
          </div>
          <span className={`text-xl font-bold ${isScrolled ? 'text-[#002C5F]' : 'text-white'}`}>ESG Consulting</span>
        </div>
        <nav className="hidden md:flex space-x-8">
          {['제안배경', '수행범위', '추진일정', '예산 안내'].map((item, idx) => (
            <a 
              key={idx}
              href={`#section-${idx}`} 
              className={`font-medium hover:text-green-500 transition-colors ${isScrolled ? 'text-slate-700' : 'text-white'}`}
            >
              {item}
            </a>
          ))}
        </nav>
        <button className="bg-[#00963F] hover:bg-[#007A33] text-white px-5 py-2 rounded-full font-semibold transition-all shadow-lg text-sm">
          상담 신청하기
        </button>
      </div>
    </header>
  );
};

export default Header;
