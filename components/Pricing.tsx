
import React from 'react';

const Pricing: React.FC = () => {
  const items = [
    { name: 'ESG 교육 (2회)', price: '1,800,000', detail: '임원 및 실무자 분리 교육 가능' },
    { name: 'K-ESG 수준진단', price: '2,600,000', detail: '증빙 기반 정밀 갭 분석' },
    { name: '추진체계 정립', price: '1,700,000', detail: '거버넌스/정책 패키지 초안' },
    { name: '중대성 평가', price: '2,000,000', detail: '설문 및 워크숍 운영' },
    { name: 'GRI 공시 + AI 지원', price: '1,900,000', detail: '지표 맵핑 및 초안 작성 지원' }
  ];

  return (
    <section id="section-3" className="py-24 bg-white">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-16">
          <h2 className="text-sm font-bold text-green-600 uppercase tracking-widest mb-3">Transparent Budget</h2>
          <h3 className="text-3xl font-bold text-[#002C5F] mb-4">컨설팅 예산 안내</h3>
          <p className="text-slate-500">1차 협력사 맞춤형 합리적인 비용 제안 (VAT 포함)</p>
        </div>

        <div className="bg-slate-50 rounded-3xl overflow-hidden shadow-sm border border-slate-100">
          <div className="divide-y divide-slate-200">
            {items.map((item, idx) => (
              <div key={idx} className="p-6 md:p-8 flex flex-col md:flex-row md:items-center justify-between hover:bg-white transition-colors">
                <div>
                  <h4 className="text-lg font-bold text-slate-800 mb-1">{item.name}</h4>
                  <p className="text-sm text-slate-500">{item.detail}</p>
                </div>
                <div className="mt-4 md:mt-0 text-right">
                  <span className="text-xl font-bold text-[#002C5F]">{item.price}</span>
                  <span className="text-sm text-slate-400 ml-1">원</span>
                </div>
              </div>
            ))}
          </div>
          
          <div className="p-8 bg-[#002C5F] text-white flex flex-col md:flex-row items-center justify-between">
            <div className="text-center md:text-left mb-4 md:mb-0">
              <div className="text-blue-300 text-xs font-bold uppercase tracking-widest mb-1">Total Budget</div>
              <div className="text-3xl font-black">10,000,000<span className="text-xl font-normal opacity-70 ml-1 text-white">원</span></div>
              <div className="text-[10px] text-blue-400 mt-1 uppercase">VAT Included / 10 Weeks duration</div>
            </div>
            <button className="bg-[#00963F] hover:bg-green-600 text-white px-10 py-4 rounded-xl font-bold text-lg shadow-lg transition-all w-full md:w-auto">
              견적 문의하기
            </button>
          </div>
        </div>
        
        <div className="mt-8 flex items-start space-x-3 text-xs text-slate-500 bg-slate-100 p-4 rounded-xl">
           <svg className="w-5 h-5 text-slate-400 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
           </svg>
           <p>상용 유료 솔루션 도입이 필요한 경우 별도 라이선스 비용이 발생할 수 있습니다. 기업별 규모 및 복잡도에 따라 수행 기간은 조정 가능합니다.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
