
import React from 'react';

const Timeline: React.FC = () => {
  const schedule = [
    { week: '1주차', title: '착수 및 인터뷰', desc: '킥오프, 자료 요청 및 현황 분석 인터뷰' },
    { week: '2주차', title: 'ESG 집중 교육', desc: '임원/실무자 대상 ESG 핵심 역량 강화 교육' },
    { week: '3-4주차', title: 'K-ESG 수준진단', desc: '증빙 기반의 정밀 갭 분석 및 우선순위 도출' },
    { week: '5주차', title: '추진체계 설계', desc: '거버넌스 정립 및 핵심 정책 초안 패키지' },
    { week: '6-7주차', title: '중대성 평가', desc: '이해관계자 조사 및 핵심 이슈 매트릭스 확정' },
    { week: '8-9주차', title: '공시 체계 구축', desc: 'GRI 맵핑, 데이터 템플릿 및 초안 작성 지원' },
    { week: '10주차', title: '최종 보고', desc: '이슈 관리 로드맵 수립 및 최종 공유회' },
  ];

  return (
    <section id="section-2" className="py-24 bg-slate-50">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-sm font-bold text-green-600 uppercase tracking-widest mb-3">Roadmap</h2>
        <h3 className="text-3xl font-bold text-[#002C5F] mb-16">10주 완성 마일스톤</h3>
        
        <div className="relative max-w-5xl mx-auto overflow-x-auto pb-8 scrollbar-hide">
          <div className="flex md:flex-wrap md:justify-center items-stretch min-w-[1000px] md:min-w-0">
            {schedule.map((item, idx) => (
              <div key={idx} className="relative flex flex-col items-center w-full md:w-1/4 lg:w-[14.28%] px-4 mb-8 md:mb-12">
                {/* Connector Line */}
                {idx < schedule.length - 1 && (
                  <div className="hidden md:block absolute top-6 left-[60%] w-[80%] h-0.5 bg-slate-200 z-0"></div>
                )}
                
                <div className="w-12 h-12 rounded-full bg-white border-2 border-green-500 flex items-center justify-center font-bold text-green-600 z-10 mb-4 shadow-sm">
                  {idx + 1}
                </div>
                
                <div className="bg-white p-4 rounded-xl shadow-sm border border-slate-100 w-full h-full flex flex-col text-left">
                  <div className="text-xs font-bold text-green-600 mb-1">{item.week}</div>
                  <div className="text-sm font-bold text-slate-800 mb-2 truncate">{item.title}</div>
                  <div className="text-[11px] text-slate-500 leading-relaxed">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
        
        <div className="mt-8 flex justify-center items-center space-x-8 text-sm text-slate-500 italic">
          <span className="flex items-center space-x-1">
            <div className="w-2 h-2 rounded-full bg-green-500"></div>
            <span>주요 마일스톤</span>
          </span>
          <span className="flex items-center space-x-1">
             <div className="w-2 h-2 rounded-full bg-slate-300"></div>
             <span>상시 커뮤니케이션</span>
          </span>
        </div>
      </div>
    </section>
  );
};

export default Timeline;
