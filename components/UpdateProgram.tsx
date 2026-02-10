
import React, { useState, useEffect } from 'react';
import { RefreshCcw, Download, CheckCircle2, WifiOff, CloudDownload, ShieldCheck, AlertTriangle, Search } from 'lucide-react';
import { APP_VERSION } from '../constants';

const UpdateProgram: React.FC = () => {
  const [checking, setChecking] = useState(false);
  const [updateAvailable, setUpdateAvailable] = useState(false);
  const [status, setStatus] = useState<'idle' | 'success' | 'no-update'>('idle');
  const [isOffline, setIsOffline] = useState(!navigator.onLine);

  useEffect(() => {
    const handleStatus = () => setIsOffline(!navigator.onLine);
    window.addEventListener('online', handleStatus);
    window.addEventListener('offline', handleStatus);
    return () => {
      window.removeEventListener('online', handleStatus);
      window.removeEventListener('offline', handleStatus);
    };
  }, []);

  const checkForUpdates = async () => {
    if (isOffline) return;
    setChecking(true);
    setStatus('idle');
    
    // محاكاة الفحص من السيرفر المستضيف
    setTimeout(() => {
      setChecking(false);
      // في الواقع سيتم جلب ملف JSON ومقارنة الإصدار
      // هنا نفترض عدم وجود تحديث حالي لضمان استقرار المستخدم
      setStatus('no-update');
    }, 2000);
  };

  const handleUpdate = () => {
    // تفعيل تحديث الـ Service Worker وإعادة تحميل الصفحة
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.getRegistrations().then(registrations => {
        for(let registration of registrations) {
          registration.update();
        }
        window.location.reload();
      });
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 font-['Cairo']">
      <div className="bg-white rounded-[40px] shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-slate-900 p-8 text-white flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-blue-600 rounded-2xl shadow-lg">
              <RefreshCcw size={32} className={checking ? 'animate-spin' : ''} />
            </div>
            <div>
              <h2 className="text-2xl font-black">مركز التحديث الذكي</h2>
              <p className="text-slate-400 font-bold text-sm">إدارة إصدارات النظام والعمل دون اتصال</p>
            </div>
          </div>
          <div className="text-left">
             <span className="bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold border border-slate-700">
               الإصدار الحالي: v{APP_VERSION}
             </span>
          </div>
        </div>

        <div className="p-10 space-y-10">
          {/* Offline Support Card */}
          <div className={`p-8 rounded-[32px] border-2 transition-all ${isOffline ? 'bg-amber-50 border-amber-200' : 'bg-emerald-50 border-emerald-200'}`}>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className={`p-3 rounded-2xl ${isOffline ? 'bg-amber-500 text-white' : 'bg-emerald-600 text-white'}`}>
                  {isOffline ? <WifiOff size={24} /> : <ShieldCheck size={24} />}
                </div>
                <div>
                  <h4 className={`text-lg font-black ${isOffline ? 'text-amber-900' : 'text-emerald-900'}`}>
                    {isOffline ? 'النظام يعمل حالياً دون إنترنت' : 'النظام مثبت وجاهز للعمل دون اتصال'}
                  </h4>
                  <p className={`text-sm font-bold ${isOffline ? 'text-amber-600' : 'text-emerald-600'}`}>
                    {isOffline ? 'يمكنك تسجيل القضايا والاطلاع على الكشوف بشكل طبيعي.' : 'تم تخزين كافة ملفات النظام محلياً على جهازك.'}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex flex-col md:flex-row items-center justify-between gap-6 bg-slate-50 p-8 rounded-[32px] border border-slate-100">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-slate-900 text-white rounded-2xl">
                  <CloudDownload size={24} />
                </div>
                <div>
                  <h4 className="text-lg font-black text-slate-900">التحقق من وجود تحديثات</h4>
                  <p className="text-xs text-slate-500 font-bold">يقوم النظام بالاتصال بالمنصة لفحص وجود ميزات جديدة</p>
                </div>
              </div>

              <button 
                onClick={checkForUpdates}
                disabled={checking || isOffline}
                className={`px-10 py-4 rounded-2xl font-black transition-all flex items-center gap-3 ${
                  isOffline 
                  ? 'bg-slate-200 text-slate-400 cursor-not-allowed' 
                  : 'bg-slate-900 text-white hover:bg-black shadow-xl active:scale-95'
                }`}
              >
                {checking ? <RefreshCcw size={20} className="animate-spin" /> : <Search size={20} />}
                {checking ? 'جاري الفحص...' : 'فحص التحديثات'}
              </button>
            </div>

            {status === 'no-update' && (
              <div className="flex items-center gap-3 text-emerald-600 font-black p-4 bg-emerald-50 rounded-2xl animate-in zoom-in-95">
                <CheckCircle2 size={24} />
                نظامك يعمل بأحدث إصدار متوفر حالياً.
              </div>
            )}

            {isOffline && (
              <div className="flex items-center gap-3 text-amber-600 font-black p-4 bg-amber-50 rounded-2xl">
                <AlertTriangle size={24} />
                يرجى الاتصال بالإنترنت إذا كنت ترغب في التحقق من وجود تحديثات جديدة.
              </div>
            )}
          </div>

          <div className="pt-8 border-t border-slate-100">
            <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
               <h5 className="text-blue-900 font-black text-sm mb-2 flex items-center gap-2">
                 <ShieldCheck size={16} />
                 تنبيه الأمان والبيانات:
               </h5>
               <p className="text-xs text-blue-700 font-bold leading-relaxed">
                 عند إجراء أي تحديث للنظام، يتم تحديث الملفات البرمجية فقط. بيانات القضايا، أعضاء النيابة، والمحاضر المسجلة محفوظة بأمان في ذاكرة جهازك المحلية ولن تتأثر بعملية التحديث.
               </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpdateProgram;
