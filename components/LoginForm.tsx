
import React, { useState } from 'react';
import { UserAccount, UserRole } from '../types';
import { Scale, Lock, User as UserIcon, AlertCircle } from 'lucide-react';

interface LoginFormProps {
  onLogin: (user: UserAccount) => void;
  users: UserAccount[];
}

const LoginForm: React.FC<LoginFormProps> = ({ onLogin, users }) => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const user = users.find(u => u.username === username && u.password === password);
    if (user) {
      onLogin(user);
    } else {
      setError('اسم المستخدم أو كلمة المرور غير صحيحة');
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4 font-['Cairo']">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden flex flex-col">
        <div className="bg-slate-900 p-8 text-center text-white">
          <div className="inline-flex items-center justify-center p-3 bg-amber-600 rounded-xl mb-4 shadow-lg">
            <Scale size={40} />
          </div>
          <h1 className="text-2xl font-bold">منصة النيابة الإدارية</h1>
          <p className="text-slate-400 text-sm mt-2">نظام إدارة القضايا والإحصائيات</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          {error && (
            <div className="bg-red-50 text-red-600 p-3 rounded-lg flex items-center gap-2 text-sm">
              <AlertCircle size={18} />
              {error}
            </div>
          )}
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 block">اسم المستخدم</label>
            <div className="relative">
              <UserIcon className="absolute right-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="text"
                required
                className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                placeholder="أدخل اسم المستخدم"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
              />
            </div>
          </div>
          
          <div className="space-y-2">
            <label className="text-sm font-bold text-gray-700 block">كلمة المرور</label>
            <div className="relative">
              <Lock className="absolute right-3 top-2.5 text-gray-400" size={18} />
              <input 
                type="password"
                required
                className="w-full pr-10 pl-4 py-2 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-amber-500 focus:outline-none transition-all"
                placeholder="أدخل كلمة المرور"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
          </div>
          
          <button 
            type="submit"
            className="w-full bg-slate-900 hover:bg-slate-800 text-white font-bold py-3 rounded-lg shadow-lg shadow-slate-200 transition-all active:scale-95"
          >
            تسجيل الدخول
          </button>
        </form>
        
        <div className="p-4 bg-gray-50 text-center border-t border-gray-100">
          <p className="text-xs text-gray-400 italic">جميع الحقوق محفوظة للنيابة الإدارية - 2026</p>
        </div>
      </div>
    </div>
  );
};

export default LoginForm;
