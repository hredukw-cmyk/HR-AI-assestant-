import React, { useState } from 'react';
import { generateJobDescription } from '../services/geminiService';

const JobDescription: React.FC = () => {
  const [title, setTitle] = useState('');
  const [department, setDepartment] = useState('');
  const [notes, setNotes] = useState('');
  const [result, setResult] = useState('');
  const [loading, setLoading] = useState(false);

  const handleGenerate = async () => {
    if (!title.trim()) return;
    setLoading(true);
    try {
      const text = await generateJobDescription(title, department, notes);
      setResult(text);
    } catch (e) {
      setResult("حدث خطأ أثناء التوليد، يرجى المحاولة مرة أخرى.");
    } finally {
      setLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(result);
    alert('تم نسخ الوصف الوظيفي');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
       <header className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">مولّد الوصف الوظيفي</h2>
        <p className="text-slate-600">أنشئ أوصافاً وظيفية احترافية وجاهزة للنشر خلال ثوانٍ.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        {/* Form Side */}
        <div className="md:col-span-2 space-y-4">
           <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 space-y-4">
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">المسمى الوظيفي <span className="text-red-500">*</span></label>
                  <input 
                    type="text" 
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="مثال: مدير تسويق رقمي"
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">القسم / الإدارة</label>
                  <input 
                    type="text" 
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="مثال: قسم التسويق"
                    className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
                  />
               </div>
               <div>
                  <label className="block text-sm font-medium text-slate-700 mb-2">ملاحظات / مهارات محددة</label>
                  <textarea 
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="اكتب أي مهارات أو مسؤوليات محددة تريد التركيز عليها..."
                    className="w-full p-3 h-32 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 resize-none"
                  />
               </div>
               <button
                  onClick={handleGenerate}
                  disabled={loading || !title}
                  className="w-full bg-indigo-600 text-white py-3 rounded-xl font-bold hover:bg-indigo-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-md hover:shadow-lg flex justify-center items-center gap-2"
               >
                 {loading ? (
                   <>
                    <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                      <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                    </svg>
                    جاري الكتابة...
                   </>
                 ) : 'إنشاء الوصف الوظيفي'}
               </button>
           </div>
        </div>

        {/* Result Side */}
        <div className="md:col-span-3">
           <div className="bg-white rounded-2xl shadow-sm border border-slate-200 h-full min-h-[500px] flex flex-col">
              {result ? (
                <>
                  <div className="flex-1 p-6 overflow-auto prose prose-indigo max-w-none text-slate-800 whitespace-pre-line">
                    {result}
                  </div>
                  <div className="p-4 border-t border-slate-100 bg-slate-50 rounded-b-2xl flex justify-end">
                    <button
                      onClick={copyToClipboard}
                      className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm shadow-sm"
                    >
                      📋 نسخ النص
                    </button>
                  </div>
                </>
              ) : (
                <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
                  <span className="text-5xl mb-4 text-slate-200">📄</span>
                  <p>أدخل بيانات الوظيفة واضغط على زر الإنشاء</p>
                </div>
              )}
           </div>
        </div>
      </div>
    </div>
  );
};

export default JobDescription;