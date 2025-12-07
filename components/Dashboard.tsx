import React from 'react';
import { ToolId } from '../types';

interface DashboardProps {
  onNavigate: (tool: ToolId) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="max-w-6xl mx-auto">
      <header className="mb-10 text-center">
        <h2 className="text-4xl font-bold text-slate-900 mb-4">مرحباً بك في موارد AI 👋</h2>
        <p className="text-xl text-slate-600">مساعدك الذكي لإدارة مهام الموارد البشرية بكفاءة وسرعة.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {/* Card: Task Manager (New) */}
        <button 
          onClick={() => onNavigate(ToolId.TASK_MANAGER)}
          className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-pink-300 transition-all duration-300 text-right relative overflow-hidden h-full flex flex-col"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-pink-50 rounded-full -translate-x-6 -translate-y-6 group-hover:bg-pink-100 transition-colors"></div>
          <span className="text-4xl mb-4 block relative z-10">✅</span>
          <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">إدارة المهام</h3>
          <p className="text-sm text-slate-500 relative z-10 flex-1">
             أضف مهامك اليومية واطلب من الذكاء الاصطناعي تقسيمها إلى خطوات تنفيذية بسيطة.
          </p>
          <div className="mt-4 flex items-center text-pink-600 font-bold text-sm group-hover:gap-2 transition-all relative z-10">
            <span>عرض المهام</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </button>

        {/* Card 1: Email Reply */}
        <button 
          onClick={() => onNavigate(ToolId.EMAIL_REPLY)}
          className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-indigo-300 transition-all duration-300 text-right relative overflow-hidden h-full flex flex-col"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-indigo-50 rounded-full -translate-x-6 -translate-y-6 group-hover:bg-indigo-100 transition-colors"></div>
          <span className="text-4xl mb-4 block relative z-10">✉️</span>
          <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">الرد الذكي</h3>
          <p className="text-sm text-slate-500 relative z-10 flex-1">
            صياغة ردود احترافية على رسائل الموظفين وطلبات الإجازات بنقرة واحدة.
          </p>
          <div className="mt-4 flex items-center text-indigo-600 font-bold text-sm group-hover:gap-2 transition-all relative z-10">
            <span>ابدأ الاستخدام</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </button>

        {/* Card 2: CV Analyzer (New) */}
        <button 
          onClick={() => onNavigate(ToolId.CV_ANALYZER)}
          className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-purple-300 transition-all duration-300 text-right relative overflow-hidden h-full flex flex-col"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-purple-50 rounded-full -translate-x-6 -translate-y-6 group-hover:bg-purple-100 transition-colors"></div>
          <span className="text-4xl mb-4 block relative z-10">🕵️‍♂️</span>
          <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">محلل السير الذاتية</h3>
          <p className="text-sm text-slate-500 relative z-10 flex-1">
            ارفع ملف CV وقارنه بالوظيفة فوراً لكشف نقاط القوة والضعف ونسبة المطابقة.
          </p>
          <div className="mt-4 flex items-center text-purple-600 font-bold text-sm group-hover:gap-2 transition-all relative z-10">
            <span>تحليل جديد</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </button>

         {/* Card 3: Job Description */}
         <button 
          onClick={() => onNavigate(ToolId.JOB_DESCRIPTION)}
          className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-blue-300 transition-all duration-300 text-right relative overflow-hidden h-full flex flex-col"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-blue-50 rounded-full -translate-x-6 -translate-y-6 group-hover:bg-blue-100 transition-colors"></div>
          <span className="text-4xl mb-4 block relative z-10">📝</span>
          <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">الوصف الوظيفي</h3>
          <p className="text-sm text-slate-500 relative z-10 flex-1">
            إنشاء أوصاف وظيفية مفصلة واحترافية لأي مسمى وظيفي بسرعة فائقة.
          </p>
          <div className="mt-4 flex items-center text-blue-600 font-bold text-sm group-hover:gap-2 transition-all relative z-10">
            <span>أنشئ الآن</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </button>

        {/* Card 4: Policy Chat */}
        <button 
          onClick={() => onNavigate(ToolId.POLICY_CHAT)}
          className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-emerald-300 transition-all duration-300 text-right relative overflow-hidden h-full flex flex-col"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-emerald-50 rounded-full -translate-x-6 -translate-y-6 group-hover:bg-emerald-100 transition-colors"></div>
          <span className="text-4xl mb-4 block relative z-10">⚖️</span>
          <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">مساعد السياسات</h3>
          <p className="text-sm text-slate-500 relative z-10 flex-1">
            اسأل عن أفضل الممارسات وقوانين العمل وصياغة اللوائح الداخلية.
          </p>
          <div className="mt-4 flex items-center text-emerald-600 font-bold text-sm group-hover:gap-2 transition-all relative z-10">
            <span>ابدأ المحادثة</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </button>

         {/* Card 5: Interview Prep */}
         <button 
          onClick={() => onNavigate(ToolId.INTERVIEW_PREP)}
          className="group bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-xl hover:border-amber-300 transition-all duration-300 text-right relative overflow-hidden h-full flex flex-col"
        >
          <div className="absolute top-0 left-0 w-20 h-20 bg-amber-50 rounded-full -translate-x-6 -translate-y-6 group-hover:bg-amber-100 transition-colors"></div>
          <span className="text-4xl mb-4 block relative z-10">🤝</span>
          <h3 className="text-xl font-bold text-slate-800 mb-2 relative z-10">أسئلة المقابلات</h3>
          <p className="text-sm text-slate-500 relative z-10 flex-1">
            توليد أسئلة مقابلات تقنية وسلوكية مخصصة لمساعدة مدراء التوظيف.
          </p>
          <div className="mt-4 flex items-center text-amber-600 font-bold text-sm group-hover:gap-2 transition-all relative z-10">
            <span>إنشاء أسئلة</span>
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor" className="w-4 h-4 rotate-180">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
            </svg>
          </div>
        </button>
      </div>

      <div className="mt-10 bg-indigo-900 rounded-3xl p-8 text-white relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-full bg-[url('https://www.transparenttextures.com/patterns/cubes.png')] opacity-10"></div>
        <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
          <div>
            <h3 className="text-2xl font-bold mb-2">نصيحة اليوم</h3>
            <p className="text-indigo-200 max-w-xl">
              جرّب ميزة "التقسيم الذكي" في إدارة المهام الجديدة لتحويل المهام المعقدة إلى خطوات بسيطة بنقرة واحدة!
            </p>
          </div>
          <div className="text-5xl opacity-50">💡</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;