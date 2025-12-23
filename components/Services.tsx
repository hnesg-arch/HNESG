
import React from 'react';

const Services: React.FC = () => {
  const services = [
    {
      id: '01',
      title: 'K-ESG 수준진단',
      desc: '산업통상자원부 가이드라인 기반 현황 점검 및 갭 분석',
      items: ['임원/실무자 ESG 교육', '증빙 기반 진단항목 점검', '우선순위 개선과제 도출']
    },
    {
      id: '02',
      title: '추진체계 정립',
      desc: 'ESG 거버넌스 및 R&R 정의를 통한 관리 체계 구축',
      items: ['ESG 위원회/TF 설계', '윤리/인권/환경 정책 패키지', '운영 프로세스 초안']
    },
    {
      id: '03',
      title: 'GRI 공시 + AI 작성',
      desc: '글로벌 표준(GRI 2021) 대응 및 효율적 공시 프로세스',
      items: ['GRI Index 맵핑', '데이터 수집 템플릿 제공', 'AI 활용 작성 가이드/초안']
    },
    {
      id: '04',
      title: '중대성 평가',
      desc: '비즈니스 및 이해관계자 관점 핵심 이슈 식별',
      items: ['이슈풀 구성 및 벤치마크', '이해관계자 설문/워크숍', '중대성 매트릭스 도출']
    },
    {
      id: '05',
      title: 'E/S/G 이슈 관리',
      desc: '분야별 핵심 지표 모니터링 및 로드맵 수립',
      items: ['온실가스/에너지 관리(E)', '인권/안전보건/위험평가(S)', '준법/고충처리/보고체계(G)']
    }
  ];

  return (
    <section id="section-1" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 space-y-4 md:space-y-0">
          <div className="max-w-2xl">
            <h2 className="text-sm font-bold text-[#00963F] uppercase tracking-widest mb-3">Service Scope</h2>
            <h3 className="text-3xl md:text-4xl font-bold text-[#002C5F]">수행 범위 및 핵심 솔루션</h3>
          </div>
          <div className="text-slate-500 font-medium">현대차 협력사 맞춤형 5대 핵심 영역</div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, idx) => (
            <div key={idx} className="bg-white p-8 rounded-2xl border border-slate-200 hover:border-green-300 transition-all shadow-sm flex flex-col h-full">
              <div className="text-4xl font-black text-slate-100 mb-4">{service.id}</div>
              <h4 className="text-xl font-bold text-slate-800 mb-3">{service.title}</h4>
              <p className="text-slate-500 text-sm mb-6">{service.desc}</p>
              <ul className="space-y-3 mt-auto">
                {service.items.map((item, i) => (
                  <li key={i} className="flex items-start space-x-2 text-slate-700 text-sm">
                    <svg className="w-5 h-5 text-green-500 shrink-0" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
          <div className="bg-[#002C5F] p-8 rounded-2xl flex flex-col justify-center items-center text-center text-white space-y-4">
            <h4 className="text-xl font-bold">더 자세한 내용을 원하시나요?</h4>
            <p className="text-blue-200 text-sm">회사별 맞춤화된 컨설팅 범위를 협의해드립니다.</p>
            <button className="bg-white text-[#002C5F] px-6 py-2 rounded-lg font-bold hover:bg-blue-50 transition-colors">
              상담 예약
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
