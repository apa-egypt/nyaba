
import React, { useState } from 'react';
import { Settings, Building2, Save, CheckCircle2 } from 'lucide-react';

interface NiyabaSettingsProps {
  niyabaName: string;
  onSave: (newName: string) => void;
}

const NiyabaSettings: React.FC<NiyabaSettingsProps> = ({ niyabaName, onSave }) => {
  const [tempName, setTempName] = useState(niyabaName);
  const [showSuccess, setShowSuccess] = useState(false);

  const handleSave = () => {
    onSave(tempName);
    setShowSuccess(true);
    setTimeout(() => setShowSuccess(false), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-['Cairo']">
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-200 overflow-hidden">
        {/* Header Section */}
        <div className="bg-slate-900 p-8 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-amber-600 rounded-2xl shadow-lg">
              <Building2 size={32} />
            </div>
            <div>
              <h2 className="text-2xl font-black">إعدادات النيابة</h2>
              <p className="text-slate-400 font-bold text-sm">هيئة النيابة الإدارية — تخصيص بيانات المقر</p>
            </div>
          </div>
          <Settings className="text-slate-700" size={40} />
        </div>

        {/* Content Section */}
        <div className="p-10 space-y-8">
          <div className="space-y-4">
            <label className="text-lg font-black text-slate-700 flex items-center gap-2">
              <Building2 className="text-amber-600" size={20} />
              اسم النيابة (سيظهر في جميع الكشوف والتقارير)
            </label>
            <div className="relative group">
              <input 
                type="text" 
                className="w-full p-5 bg-slate-50 border-2 border-slate-100 rounded-[24px] font-black text-xl text-slate-800 focus:border-amber-500 focus:bg-white outline-none transition-all shadow-inner group-hover:border-slate-200"
                placeholder="مثال: النيابة الإدارية بـ المنصورة - القسم الرابع"
                value={tempName}
                onChange={(e) => setTempName(e.target.value)}
              />
              <div className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-300 font-bold italic text-sm pointer-events-none">
                يرجى كتابة الاسم بدقة
              </div>
            </div>
            <p className="text-xs text-slate-400 font-bold px-2">
              * ملاحظة: هذا الاسم سيتم اعتماده تلقائياً في رؤوس الكشوف الشهرية، الربع سنوية، والسنوية (من كشف 1 إلى كشف 15).
            </p>
          </div>

          <div className="pt-6 border-t border-slate-100 flex items-center justify-between">
            <button 
              onClick={handleSave}
              className="bg-slate-900 text-white px-12 py-5 rounded-[24px] font-black text-lg shadow-2xl hover:bg-black transition-all flex items-center gap-3 active:scale-95"
            >
              <Save size={24} />
              حفظ اسم النيابة
            </button>

            {showSuccess && (
              <div className="flex items-center gap-2 text-emerald-600 font-black animate-in fade-in zoom-in-90">
                <CheckCircle2 size={24} />
                تم حفظ التعديلات وتحديث النظام بنجاح
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Preview Card */}
      <div className="bg-amber-50/50 rounded-[32px] border-2 border-dashed border-amber-200 p-8">
        <h4 className="text-amber-800 font-black mb-4 flex items-center gap-2 text-sm">
          <CheckCircle2 size={16} />
          معاينة ظهور الاسم في التقارير الرسمية:
        </h4>
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-amber-100 text-center">
          <p className="text-slate-400 text-xs font-bold mb-1">جمهورية مصر العربية</p>
          <p className="text-slate-400 text-xs font-bold mb-2">رئاسة هيئة النيابة الإدارية</p>
          <p className="text-xl font-black text-slate-900 border-b-2 border-slate-900 pb-2 inline-block">
            {tempName || "لم يتم تحديد اسم النيابة بعد"}
          </p>
        </div>
      </div>
    </div>
  );
};

export default NiyabaSettings;
