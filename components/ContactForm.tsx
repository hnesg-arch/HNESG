
import React from 'react';

const ContactForm: React.FC = () => {
  return (
    <section className="py-24 bg-[#F8FAFC]">
      <div className="container mx-auto px-4 max-w-5xl">
        <div className="bg-white rounded-[2rem] shadow-2xl overflow-hidden flex flex-col md:flex-row">
          <div className="md:w-2/5 gradient-bg p-12 text-white flex flex-col justify-between">
            <div>
              <h3 className="text-3xl font-bold mb-6 leading-tight">ESG 경영의 첫 걸음,<br />전문가와 시작하세요.</h3>
              <p className="text-blue-100/80 mb-8 leading-relaxed">
                제안서 관련 상세 문의나 방문 상담이 필요하신 경우 아래 정보를 남겨주세요. 24시간 이내에 담당자가 연락드립니다.
              </p>
              <div className="space-y-4">
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/></svg>
                  </div>
                  <span className="text-sm">consulting@esghyundai.com</span>
                </div>
                <div className="flex items-center space-x-4">
                  <div className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"/></svg>
                  </div>
                  <span className="text-sm">02-1234-5678</span>
                </div>
              </div>
            </div>
            <div className="mt-12 text-blue-200 text-xs">
              © 2024 ESG Strategy Group. All rights reserved.
            </div>
          </div>
          
          <div className="md:w-3/5 p-12">
            <form className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">회사명</label>
                  <input type="text" placeholder="현대부품 테크" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">담당자명</label>
                  <input type="text" placeholder="홍길동 팀장" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">이메일</label>
                <input type="email" placeholder="contact@example.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all" />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 uppercase tracking-wider">문의내용</label>
                <textarea rows={4} placeholder="진단 범위 및 일정 협의를 희망합니다." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all resize-none"></textarea>
              </div>
              <div className="flex items-center space-x-2">
                <input type="checkbox" id="privacy" className="w-4 h-4 text-green-600 rounded border-slate-300 focus:ring-green-500" />
                <label htmlFor="privacy" className="text-xs text-slate-500 font-medium cursor-pointer">개인정보 수집 및 이용에 동의합니다.</label>
              </div>
              <button type="submit" className="w-full py-4 bg-[#002C5F] hover:bg-[#001D3D] text-white font-bold rounded-xl shadow-lg transition-all text-lg">
                상담 신청서 제출하기
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;
