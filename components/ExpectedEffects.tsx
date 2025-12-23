
import React from 'react';

const ExpectedEffects: React.FC = () => {
  const effects = [
    {
      title: "실사 대응 체계 정착",
      desc: "현대차그룹 공급망 요구에 맞춘 담당 체계, 위험평가, 공시 요건을 내부에 완벽 정착시킵니다.",
      tag: "Compliance"
    },
    {
      title: "명확한 개선 로드맵",
      desc: "K-ESG 진단 결과에 기반하여 우선순위가 정의된 단계적 개선 실행 방안을 확보합니다.",
      tag: "Strategy"
    },
    {
      title: "공시 역량 및 외부 평가",
      desc: "GRI 기반 공시 템플릿 확보로 외부 평가사 및 고객사 요구에 대한 대응 속도를 향상시킵니다.",
      tag: "Disclosure"
    }
  ];

  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-sm font-bold text-green-600 uppercase tracking-widest mb-3">Expected Benefits</h2>
            <h3 className="text-3xl font-bold text-[#002C5F] mb-8">컨설팅을 통해 얻게 될<br />3가지 핵심 변화</h3>
            <div className="space-y-8">
              {effects.map((effect, idx) => (
                <div key={idx} className="flex space-x-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-green-600 font-bold text-lg">
                    {idx + 1}
                  </div>
                  <div>
                    <div className="inline-block px-2 py-0.5 bg-slate-100 text-slate-500 text-[10px] font-bold rounded mb-1 tracking-tighter uppercase">
                      {effect.tag}
                    </div>
                    <h4 className="text-xl font-bold text-slate-800 mb-2">{effect.title}</h4>
                    <p className="text-slate-600 leading-relaxed">{effect.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="bg-slate-50 rounded-3xl p-10 relative overflow-hidden shadow-inner border border-slate-100">
             <div className="absolute top-0 right-0 p-8 text-8xl font-black text-slate-200/50 pointer-events-none">ROI</div>
             <div className="relative z-10 space-y-6">
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="text-slate-400 text-xs font-bold mb-2 uppercase">GRI Universal Standards</div>
                   <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden mb-4">
                      <div className="bg-green-500 h-full w-[85%]"></div>
                   </div>
                   <div className="flex justify-between items-center text-sm">
                      <span className="text-slate-700 font-bold tracking-tight">준비도(Preparation Level)</span>
                      <span className="text-green-600 font-black">85% Upgrade</span>
                   </div>
                </div>
                <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100">
                   <div className="text-slate-400 text-xs font-bold mb-2 uppercase">Internal Control Strategy</div>
                   <div className="flex items-center space-x-4">
                      <div className="w-12 h-12 rounded-full border-4 border-t-blue-500 border-slate-100 animate-spin"></div>
                      <div>
                        <div className="text-slate-800 font-bold">실시간 모니터링 체계</div>
                        <div className="text-slate-500 text-xs">전사 KPI 기반 이슈 관리 시스템</div>
                      </div>
                   </div>
                </div>
                <div className="pt-4">
                  <p className="text-slate-500 text-sm leading-relaxed italic">
                    "단순한 보고서 작성을 넘어, 현대차 협력사가 당면한 실질적인 ESG 리스크를 관리 가능한 지표로 전환합니다."
                  </p>
                </div>
             </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ExpectedEffects;
