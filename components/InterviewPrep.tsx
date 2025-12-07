import React, { useState } from 'react';
import { generateInterviewQuestions } from '../services/geminiService';

const InterviewPrep: React.FC = () => {
  const [role, setRole] = useState('');
  const [level, setLevel] = useState('Junior');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!role.trim()) return;
    setLoading(true);
    try {
      const text = await generateInterviewQuestions(role, level);
      setResult(text);
    } catch (e) {
      setResult("خطأ في التوليد");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
       <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">مولّد أسئلة المقابلات</h2>
        <p className="text-slate-600">احصل على أسئلة مقابلات احترافية بناءً على المسمى الوظيفي والمستوى.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="md:col-span-1 space-y-4">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200">
             <div className="space-y-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">المسمى الوظيفي</label>
                  <input 
                    type="text" 
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                    placeholder="مثال: مطور واجهات، محاسب..."
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">المستوى الوظيفي</label>
                  <select 
                    value={level}
                    onChange={(e) => setLevel(e.target.value)}
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-white"
                  >
                    <option value="Junior">مبتدئ (Junior)</option>
                    <option value="Mid-Level">متوسط (Mid-Level)</option>
                    <option value="Senior">خبير (Senior)</option>
                    <option value="Manager">مدير (Manager)</option>
                  </select>
               </div>
               <button
                  onClick={handleGenerate}
                  disabled={loading || !role}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg"
               >
                 {loading ? 'جاري التوليد...' : 'توليد الأسئلة'}
               </button>
             </div>
           </div>
        </div>

        <div className="md:col-span-2">
           <div className="bg-white rounded-2xl shadow-sm border border-slate-200 min-h-[500px] p-6 relative">
              {result ? (
                <div className="prose prose-indigo max-w-none text-slate-800 whitespace-pre-line">
                  {result}
                </div>
              ) : (
                <div className="absolute inset-0 flex flex-col items-center justify-center text-slate-400">
                  <span className="text-5xl mb-4">🤝</span>
                  <p>أدخل التفاصيل لتوليد الأسئلة</p>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default InterviewPrep;
