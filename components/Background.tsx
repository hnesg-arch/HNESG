
import React from 'react';

const Background: React.FC = () => {
  return (
    <section id="section-0" className="py-24 bg-white overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center mb-16">
          <h2 className="text-sm font-bold text-green-600 uppercase tracking-widest mb-3">Context & Necessity</h2>
          <h3 className="text-3xl md:text-4xl font-bold text-[#002C5F] mb-6">현대자동차 공급망 ESG 실사,<br className="hidden md:block" />이제는 선택이 아닌 필수입니다.</h3>
          <p className="text-slate-600 text-lg">
            현대자동차그룹은 공급망 전반의 리스크 식별 및 예방 체계 고도화를 선언했습니다.<br />
            1차 협력사는 이제 글로벌 규제 대응뿐만 아니라 고객사의 구체적인 요구사항을 충족해야 합니다.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow group">
            <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#002C5F] group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04c-.443.36-.79.746-1.024 1.148a11.978 11.978 0 001.21 11.533 11.95 11.95 0 0010.16 5.332 11.95 11.95 0 0010.16-5.332 11.978 11.978 0 001.21-11.533c-.234-.402-.581-.788-1.024-1.148z" />
              </svg>
            </div>
            <h4 className="text-xl font-bold text-slate-800 mb-4">공급망 리스크 실사</h4>
            <p className="text-slate-600 leading-relaxed">식별, 평가, 예방, 완화, 모니터링, 공시로 이어지는 체계적인 실사 프로세스 운영 요구</p>
          </div>

          <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow group">
            <div className="w-12 h-12 bg-green-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-[#00963F] group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4" />
              </svg>
            </div>
            <h4 className="text-xl font-bold text-slate-800 mb-4">협력사 행동규범 준수</h4>
            <p className="text-slate-600 leading-relaxed">윤리, 환경, 노동/인권, 안전보건 등 담당 조직 지정 및 위험평가, 정기 교육 필수화</p>
          </div>

          <div className="p-8 bg-slate-50 rounded-2xl border border-slate-100 hover:shadow-lg transition-shadow group">
            <div className="w-12 h-12 bg-indigo-100 rounded-xl flex items-center justify-center mb-6 group-hover:bg-indigo-600 group-hover:text-white transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h4 className="text-xl font-bold text-slate-800 mb-4">글로벌 규제 대응</h4>
            <p className="text-slate-600 leading-relaxed">EU 공급망 실사법 등 글로벌 규제에 대응하기 위한 데이터 확보 및 공시 역량 강화</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Background;
