
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 py-12 border-t border-slate-800">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center">
          <div className="flex items-center space-x-2 mb-4 md:mb-0">
            <div className="w-8 h-8 bg-green-500 rounded flex items-center justify-center">
              <span className="text-slate-900 font-bold">E</span>
            </div>
            <span className="text-white font-bold text-xl">ESG Consulting</span>
          </div>
          <div className="flex space-x-8 text-sm">
            <a href="#" className="hover:text-white transition-colors">회사소개</a>
            <a href="#" className="hover:text-white transition-colors">개인정보처리방침</a>
            <a href="#" className="hover:text-white transition-colors">이용약관</a>
            <a href="#" className="hover:text-white transition-colors">자료실</a>
          </div>
        </div>
        <div className="mt-8 pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center text-[10px] uppercase tracking-widest text-slate-500">
          <div>Trusted Partner for Hyundai Motor Suppliers</div>
          <div className="mt-2 md:mt-0 italic">Global Standard Compliance - GRI 2021 & K-ESG</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
