
import React from 'react';

const Hero: React.FC = () => {
  return (
    <section className="relative h-screen flex items-center pt-20 overflow-hidden bg-[#002C5F]">
      {/* Background Decor */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-green-500/20 rounded-full blur-3xl"></div>
      <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 bg-blue-400/10 rounded-full blur-3xl"></div>
      
      <div className="container mx-auto px-4 z-10 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-6 text-white animate-fade-in-up">
          <div className="inline-block px-4 py-1.5 bg-green-500/20 border border-green-500/30 rounded-full text-green-400 text-sm font-semibold tracking-wider">
            현대자동차 1차 협력사 전용 패키지
          </div>
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            10주 만에 완성하는<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-emerald-300">
              지속가능한 성장의 토대
            </span>
          </h1>
          <p className="text-lg md:text-xl text-slate-300 max-w-lg leading-relaxed">
            K-ESG 진단부터 GRI 공시, AI 기반 작성 지원까지.<br />
            현대자동차 공급망 실사에 완벽하게 대응하는 전략적 솔루션을 제안합니다.
          </p>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4 pt-4">
            <button className="bg-[#00963F] hover:bg-green-600 text-white px-8 py-4 rounded-xl font-bold text-lg shadow-xl hover:shadow-green-500/20 transition-all">
              제안서 상세 보기
            </button>
            <button className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-8 py-4 rounded-xl font-bold text-lg transition-all backdrop-blur-sm">
              포트폴리오 확인
            </button>
          </div>
          <div className="flex items-center space-x-6 pt-8 border-t border-white/10">
            <div>
              <div className="text-2xl font-bold text-green-400">1,000만원</div>
              <div className="text-sm text-slate-400">합리적 예산(VAT 포함)</div>
            </div>
            <div className="w-px h-10 bg-white/10"></div>
            <div>
              <div className="text-2xl font-bold text-green-400">10주</div>
              <div className="text-sm text-slate-400">핵심 역량 내재화 기간</div>
            </div>
          </div>
        </div>
        <div className="hidden md:block relative">
          <img 
            src="https://picsum.photos/id/192/800/600" 
            alt="ESG Consulting" 
            className="rounded-2xl shadow-2xl border-4 border-white/10 grayscale hover:grayscale-0 transition-all duration-700"
          />
          <div className="absolute -bottom-6 -left-6 bg-white p-6 rounded-xl shadow-xl max-w-xs">
            <div className="flex items-center space-x-3 mb-2">
              <div className="w-2 h-2 rounded-full bg-green-500"></div>
              <span className="text-xs font-bold text-slate-500 uppercase tracking-widest">Global Standard</span>
            </div>
            <p className="text-slate-800 font-bold leading-snug">
              GRI 2021 & K-ESG 가이드라인 기반의 체계적인 진단 및 공시 지원
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
