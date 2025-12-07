import React, { useState, useRef } from 'react';
import { Tone, ReplyIntent, Attachment } from '../types';
import { TONES, REPLY_INTENTS } from '../constants';
import { generateEmailReply } from '../services/geminiService';

const EmailDrafter: React.FC = () => {
  const [incomingMessage, setIncomingMessage] = useState('');
  const [employeeName, setEmployeeName] = useState('');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [selectedIntent, setSelectedIntent] = useState<string>(REPLY_INTENTS[0].value);
  const [selectedTone, setSelectedTone] = useState<Tone>('formal');
  const [notes, setNotes] = useState('');
  const [generatedReply, setGeneratedReply] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [attachment, setAttachment] = useState<Attachment | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      const base64String = reader.result as string;
      // Remove data URL prefix (e.g., "data:image/jpeg;base64,")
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

  const handleGenerate = async () => {
    if (!incomingMessage.trim() && !attachment) return;
    
    setIsLoading(true);
    setGeneratedReply('');
    try {
      const result = await generateEmailReply(
        incomingMessage, 
        selectedIntent, 
        selectedTone, 
        notes,
        employeeName,
        attachment || undefined
      );
      setGeneratedReply(result);
    } catch (err) {
      setGeneratedReply('حدث خطأ أثناء إنشاء الرد. يرجى المحاولة مرة أخرى.');
    } finally {
      setIsLoading(false);
    }
  };

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedReply);
    alert('تم النسخ إلى الحافظة');
  };

  const shareViaWhatsApp = () => {
    const text = encodeURIComponent(generatedReply);
    // Remove any non-numeric characters for the API
    const cleanPhone = phoneNumber.replace(/[^0-9]/g, '');
    
    // If phone number exists, target that specific chat, otherwise just open general share
    const url = cleanPhone 
      ? `https://wa.me/${cleanPhone}?text=${text}`
      : `https://wa.me/?text=${text}`;
      
    window.open(url, '_blank');
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <header className="mb-8">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">أتمتة الرد على الرسائل</h2>
        <p className="text-slate-600">قم بلصق رسالة الموظف (أو إرفاق ملف) واختر الإجراء المطلوب ليقوم الذكاء الاصطناعي بصياغة الرد المناسب.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Input Section */}
        <div className="bg-white rounded-2xl p-6 shadow-sm border border-slate-200 space-y-5">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">رسالة الموظف المستلمة</label>
            <div className="relative">
              <textarea
                value={incomingMessage}
                onChange={(e) => setIncomingMessage(e.target.value)}
                placeholder="مثال: أرغب في طلب إجازة طارئة غداً بسبب ظروف عائلية..."
                className="w-full h-32 p-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-indigo-500 focus:border-transparent transition-all text-slate-800 placeholder:text-slate-400"
              />
              
              {/* Attachment Area */}
              <div className="mt-2">
                <input
                  type="file"
                  accept="image/*,application/pdf"
                  ref={fileInputRef}
                  onChange={handleFileChange}
                  className="hidden"
                />
                
                {!attachment ? (
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="flex items-center gap-2 text-sm text-indigo-600 hover:text-indigo-700 font-medium px-2 py-1 rounded-lg hover:bg-indigo-50 transition-colors"
                  >
                    <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={1.5} stroke="currentColor" className="w-5 h-5">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M18.375 12.739l-7.693 7.693a4.5 4.5 0 01-6.364-6.364l10.94-10.94A3 3 0 1119.5 7.372L8.552 18.32m.009-.01l-.01.01m5.699-9.941l-7.81 7.81a1.5 1.5 0 002.112 2.13" />
                    </svg>
                    إرفاق ملف (صورة/PDF)
                  </button>
                ) : (
                  <div className="flex items-center gap-2 bg-indigo-50 border border-indigo-100 p-2 rounded-lg text-sm text-indigo-700 w-fit">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                      <path fillRule="evenodd" d="M15.621 4.379a3 3 0 00-4.242 0l-7 7a3 3 0 004.241 4.243h.001l.497-.5a.75.75 0 011.064 1.057l-.498.501-.002.002a4.5 4.5 0 01-6.364-6.364l7-7a4.5 4.5 0 016.368 6.36l-3.455 3.553A2.625 2.625 0 119.52 9.52l3.45-3.451a.75.75 0 111.061 1.06l-3.45 3.451a1.125 1.125 0 001.587 1.595l3.454-3.553a3 3 0 000-4.242z" clipRule="evenodd" />
                    </svg>
                    <span className="truncate max-w-[150px]">{attachment.fileName}</span>
                    <button onClick={clearAttachment} className="text-indigo-400 hover:text-red-500">
                      <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20" fill="currentColor" className="w-4 h-4">
                        <path d="M6.28 5.22a.75.75 0 00-1.06 1.06L8.94 10l-3.72 3.72a.75.75 0 101.06 1.06L10 11.06l3.72 3.72a.75.75 0 101.06-1.06L11.06 10l3.72-3.72a.75.75 0 00-1.06-1.06L10 8.94 6.28 5.22z" />
                      </svg>
                    </button>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Employee Name and Phone Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">اسم الموظف</label>
              <input
                type="text"
                value={employeeName}
                onChange={(e) => setEmployeeName(e.target.value)}
                placeholder="مثال: محمد أحمد"
                className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">رقم الهاتف (واتساب)</label>
              <input
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="مثال: 96650..."
                className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 ltr text-right font-mono text-sm"
                dir="ltr"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">الإجراء المطلوب</label>
              <select
                value={selectedIntent}
                onChange={(e) => setSelectedIntent(e.target.value)}
                className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                {REPLY_INTENTS.map((intent) => (
                  <option key={intent.value} value={intent.value}>{intent.label}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-slate-700 mb-2">نبرة الصوت</label>
              <select
                value={selectedTone}
                onChange={(e) => setSelectedTone(e.target.value as Tone)}
                className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 bg-white"
              >
                {TONES.map((tone) => (
                  <option key={tone.value} value={tone.value}>{tone.label}</option>
                ))}
              </select>
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">ملاحظات إضافية (اختياري)</label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="مثال: ذكر رصيد الإجازات المتبقي..."
              className="w-full p-2.5 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
            />
          </div>

          <button
            onClick={handleGenerate}
            disabled={(!incomingMessage.trim() && !attachment) || isLoading}
            className={`w-full py-3 px-4 rounded-xl flex items-center justify-center gap-2 font-bold text-white transition-all transform active:scale-95 ${
              (!incomingMessage.trim() && !attachment) || isLoading 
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
                <span>جاري الصياغة...</span>
              </>
            ) : (
              <>
                <span>✨ صياغة الرد</span>
              </>
            )}
          </button>
        </div>

        {/* Output Section */}
        <div className="bg-slate-50 rounded-2xl border border-slate-200 p-1 flex flex-col h-full min-h-[400px]">
          {generatedReply ? (
            <div className="flex flex-col h-full">
               <div className="bg-white rounded-xl p-6 flex-1 shadow-sm overflow-auto whitespace-pre-line border border-slate-100">
                {generatedReply}
              </div>
              <div className="p-3 flex justify-end gap-3">
                <button
                  onClick={shareViaWhatsApp}
                  className="flex items-center gap-2 px-4 py-2 bg-[#25D366] text-white rounded-lg hover:bg-[#128C7E] transition-colors font-medium text-sm shadow-sm"
                  title="إرسال عبر واتساب"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" viewBox="0 0 16 16">
                    <path d="M13.601 2.326A7.854 7.854 0 0 0 7.994 0C3.627 0 .068 3.558.064 7.926c0 1.399.366 2.76 1.057 3.965L0 16l4.204-1.102a7.933 7.933 0 0 0 3.79.965h.004c4.368 0 7.926-3.558 7.93-7.93A7.898 7.898 0 0 0 13.6 2.326zM7.994 14.521a6.573 6.573 0 0 1-3.356-.92l-.24-.144-2.494.654.666-2.433-.156-.251a6.56 6.56 0 0 1-1.007-3.505c0-3.626 2.957-6.584 6.591-6.584a6.56 6.56 0 0 1 4.66 1.931 6.557 6.557 0 0 1 1.928 4.66c-.004 3.639-2.961 6.592-6.592 6.592zm3.615-4.934c-.197-.099-1.17-.578-1.353-.646-.182-.065-.315-.099-.445.099-.133.197-.513.646-.627.775-.114.133-.232.148-.43.05-.197-.1-.836-.308-1.592-.985-.59-.525-.985-1.175-1.103-1.372-.114-.198-.011-.304.088-.403.087-.088.197-.232.296-.346.1-.114.133-.198.198-.33.065-.134.034-.248-.015-.347-.05-.099-.445-1.076-.612-1.47-.16-.389-.323-.335-.445-.34-.114-.007-.247-.007-.38-.007a.729.729 0 0 0-.529.247c-.182.198-.691.677-.691 1.654 0 .977.71 1.916.81 2.049.098.133 1.394 2.132 3.383 2.992.47.205.84.326 1.129.418.475.152.904.129 1.246.08.38-.058 1.171-.48 1.338-.943.164-.464.164-.86.114-.943-.049-.084-.182-.133-.38-.232z"/>
                  </svg>
                  {phoneNumber.trim() ? 'إرسال للموظف' : 'مشاركة عبر واتساب'}
                </button>
                <button
                  onClick={copyToClipboard}
                  className="flex items-center gap-2 px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50 transition-colors font-medium text-sm shadow-sm"
                >
                  📋 نسخ النص
                </button>
              </div>
            </div>
          ) : (
            <div className="flex-1 flex flex-col items-center justify-center text-slate-400 p-8 text-center">
              <span className="text-4xl mb-3">📝</span>
              <p>سيظهر الرد المقترح هنا</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default EmailDrafter;