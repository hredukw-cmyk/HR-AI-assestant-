import React, { useState, useEffect } from 'react';
import { CompanyProfileData } from '../types';

const CompanyProfile: React.FC = () => {
  const [formData, setFormData] = useState<CompanyProfileData>({
    companyName: '',
    industry: '',
    culture: '',
    customRules: ''
  });
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const savedData = localStorage.getItem('mawarid_profile');
    if (savedData) {
      setFormData(JSON.parse(savedData));
    }
  }, []);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    setSaved(false);
  };

  const handleSave = () => {
    localStorage.setItem('mawarid_profile', JSON.stringify(formData));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <header className="mb-6">
        <h2 className="text-3xl font-bold text-slate-800 mb-2">إعدادات ملف العمل ⚙️</h2>
        <p className="text-slate-600">علم التطبيق عن شركتك وأسلوبك الخاص ليقوم بمحاكاته في جميع المهام.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 space-y-6">
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">اسم الشركة / المؤسسة</label>
            <input
              type="text"
              name="companyName"
              value={formData.companyName}
              onChange={handleChange}
              placeholder="مثال: شركة الحلول التقنية المتقدمة"
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">القطاع / المجال</label>
            <input
              type="text"
              name="industry"
              value={formData.industry}
              onChange={handleChange}
              placeholder="مثال: التجزئة، التكنولوجيا، المقاولات..."
              className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">ثقافة الشركة والأسلوب المفضل</label>
          <input
            type="text"
            name="culture"
            value={formData.culture}
            onChange={handleChange}
            placeholder="مثال: بيئة عمل مرنة وودودة، أو بيئة رسمية جداً وحازمة..."
            className="w-full p-3 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500"
          />
          <p className="text-xs text-slate-500 mt-1">سيؤثر هذا على نبرة جميع الرسائل والمحتوى المولد.</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">قواعد خاصة (طريقتك في العمل)</label>
          <textarea
            name="customRules"
            value={formData.customRules}
            onChange={handleChange}
            placeholder="اكتب أي تعليمات تريد من الذكاء الاصطناعي اتباعها دائماً.&#10;مثلاً:&#10;- ابدأ الرسائل دائماً بـ 'السلام عليكم ورحمة الله'&#10;- لا تستخدم كلمات إنجليزية معربة&#10;- اختم الرسائل بعبارة 'دمتم بخير، فريق الموارد البشرية'"
            className="w-full p-3 h-40 rounded-lg border border-slate-300 focus:ring-2 focus:ring-indigo-500 resize-none"
          />
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          <span className={`text-sm font-medium transition-opacity ${saved ? 'text-green-600 opacity-100' : 'opacity-0'}`}>
            ✅ تم حفظ التفضيلات بنجاح!
          </span>
          <button
            onClick={handleSave}
            className="px-6 py-3 bg-slate-900 text-white font-bold rounded-xl hover:bg-slate-800 transition-colors shadow-lg hover:shadow-xl"
          >
            حفظ الإعدادات
          </button>
        </div>

      </div>

      <div className="bg-indigo-50 border border-indigo-100 rounded-xl p-4 flex items-start gap-3">
        <span className="text-2xl">💡</span>
        <div>
          <h4 className="font-bold text-indigo-900">كيف يعمل هذا؟</h4>
          <p className="text-sm text-indigo-700 mt-1">
            عند حفظ هذه البيانات، سيقوم "موارد AI" بقراءتها قبل تنفيذ أي مهمة (مثل صياغة إيميل أو كتابة وصف وظيفي) لضمان أن النتيجة تشبه أسلوبك تماماً.
          </p>
        </div>
      </div>
    </div>
  );
};

export default CompanyProfile;