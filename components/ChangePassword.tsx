
import React, { useState } from 'react';
import { UserAccount } from '../types';
import { KeyRound, ShieldCheck, AlertCircle, Save } from 'lucide-react';

interface ChangePasswordProps {
  currentUser: UserAccount;
  onUpdatePassword: (newPassword: string) => boolean;
}

const ChangePassword: React.FC<ChangePasswordProps> = ({ currentUser, onUpdatePassword }) => {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    // التحقق من كلمة المرور الحالية
    if (currentPassword !== currentUser.password) {
      setError('كلمة المرور الحالية غير صحيحة');
      return;
    }

    // التحقق من تطابق الجديدة
    if (newPassword !== confirmPassword) {
      setError('كلمتا المرور الجديدتان غير متطابقتين');
      return;
    }

    if (newPassword.length < 3) {
      setError('يجب أن تكون كلمة المرور 3 رموز على الأقل');
      return;
    }

    const isUpdated = onUpdatePassword(newPassword);
    if (isUpdated) {
      setSuccess('تم تحديث كلمة المرور بنجاح');
      setCurrentPassword('');
      setNewPassword('');
      setConfirmPassword('');
    } else {
      setError('حدث خطأ أثناء التحديث');
    }
  };

  return (
    <div className="max-w-md mx-auto mt-10">
      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        <div className="bg-slate-900 p-6 text-white flex items-center gap-3">
          <div className="p-2 bg-amber-500 rounded-lg">
            <KeyRound size={24} />
          </div>
          <div>
            <h3 className="text-xl font-bold">تغيير كلمة المرور</h3>
            <p className="text-xs text-slate-400">تحديث بيانات الدخول الخاصة بك</p>
          </div>
        </div>

        <form onSubmit={handleSubmit} className="p-8 space-y-5">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2 text-sm border border-red-100">
              <AlertCircle size={18} />
              {error}
            </div>
          )}
          
          {success && (
            <div className="bg-emerald-50 text-emerald-600 p-3 rounded-lg flex items-center gap-2 text-sm border border-emerald-100">
              <ShieldCheck size={18} />
              {success}
            </div>
          )}

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 block">كلمة المرور الحالية</label>
            <input 
              type="password"
              required
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
            />
          </div>

          <hr className="border-gray-100" />

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 block">كلمة المرور الجديدة</label>
            <input 
              type="password"
              required
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 block">تأكيد كلمة المرور الجديدة</label>
            <input 
              type="password"
              required
              className="w-full px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button 
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg shadow-lg shadow-slate-200 transition-all flex items-center justify-center gap-2"
          >
            <Save size={20} />
            حفظ التغييرات
          </button>
        </form>
      </div>
    </div>
  );
};

export default ChangePassword;
