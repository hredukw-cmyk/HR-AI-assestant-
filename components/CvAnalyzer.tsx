import React, { useState, useRef } from 'react';
import { Attachment } from '../types';
import { analyzeCandidateCV } from '../services/geminiService';

const CvAnalyzer: React.FC = () => {
  const [jobDescription, setJobDescription] = useState('');
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const [result, setResult] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      const base64Data = base64String.split(',')[1];
      
      setAttachment({
        mimeType: file.type,
        data: base64Data,
        fileName: file.name
      });
    };
    reader.readAsDataURL(file);
  };

  const clearAttachment = () => {
    setAttachment(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleAnalyze = async () => {
    if (!jobDescription.trim() || !attachment) return;
    
    setIsLoading(true);
    setResult('');
    try {
      const analysisText = await analyzeCandidateCV(jobDescription, attachment);
      setResult(analysisText);
    } catch (err) {
      setResult('حدث خطأ أثناء تحليل السيرة الذاتية. تأكد من أن الملف مقروء.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">محلل السير الذاتية 🕵️‍♂️</h2>
        <p className="text-slate-600">ارفع السيرة الذاتية للمرشح وقارنها مع متطلبات الوظيفة للحصول على تقييم فوري.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-5 h-fit">
          
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">متطلبات الوظيفة (أو الوصف الوظيفي)</label>
            <textarea
              value={jobDescription}
              onChange={(e) => setJobDescription(e.target.value)}
              placeholder="انسخ الوصف الوظيفي هنا (المسؤوليات، المهارات المطلوبة...)"
              className="w-full h-40 p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 transition-all text-slate-800 placeholder:text-slate-400 resize-none"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">السيرة الذاتية للمرشح (PDF/Image)</label>
            <input
              type="file"
              accept="application/pdf,image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              className="hidden"
            />
            
            {!attachment ? (
              <div 
                onClick={() => fileInputRef.current?.click()}
                className="border-2 border-dashed border-slate-300 rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer hover:bg-slate-50 transition-colors"
              >
                <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-10 h-10 text-slate-400 mb-2">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
                <span className="text-sm text-indigo-600 font-medium">اضغط لرفع ملف الـ CV</span>
                <span className="text-xs text-slate-400 mt-1">PDF أو صور</span>
              </div>
            ) : (
              <div className="flex items-center gap-3 bg-indigo-50 border border-indigo-100 p-4 rounded-xl">
                 <div className="bg-white p-2 rounded-lg text-indigo-600 shadow-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-6 h-6">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                    </svg>
                 </div>
                 <div className="flex-1 overflow-hidden">
                   <p className="font-medium text-slate-800 truncate">{attachment.fileName}</p>
                   <p className="text-xs text-slate-500">جاهز للتحليل</p>
                 </div>
                 <button onClick={clearAttachment} className="text-red-500 hover:bg-red-50 p-2 rounded-lg transition-colors">
                   ✕
                 </button>
              </div>
            )}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!jobDescription.trim() || !attachment || isLoading}
            className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white transition-all transform active:scale-95 ${
              !jobDescription.trim() || !attachment || isLoading 
                ? 'bg-slate-400 cursor-not-allowed' 
                : 'bg-indigo-600 hover:bg-indigo-700 shadow-lg hover:shadow-indigo-500/30'
            }`}
          >
            {isLoading ? (
              <>
                <svg className="animate-spin h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                </svg>
                <span>جاري تحليل السيرة الذاتية...</span>
              </>
            ) : (
              <span>🔍 تحليل المطابقة</span>
            )}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-1 flex flex-col h-full min-h-[400px]">
          {result ? (
            <div className="bg-white rounded-xl p-6 flex-1 shadow-sm overflow-auto prose prose-indigo max-w-none text-slate-800 border border-slate-100">
               {result.split('\n').map((line, i) => (
                 <p key={i} className="my-1">{line}</p>
               ))}
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center space-y-4">
              <span className="text-6xl opacity-50">📊</span>
              <div>
                <p className="text-lg font-medium text-slate-500">التقرير سيظهر هنا</p>
                <p className="text-sm">ستحصل على نسبة المطابقة، نقاط القوة، وتوصية التوظيف.</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CvAnalyzer;