
import React, { useState } from 'react';
import { UserAccount, UserRole } from '../types';
import { Plus, UserPlus, Shield, Key, UserCheck, Trash2 } from 'lucide-react';

interface UserManagementProps {
  users: UserAccount[];
  onAddUser: (user: UserAccount) => void;
  onDeleteUser: (id: string) => void;
}

const UserManagement: React.FC<UserManagementProps> = ({ users, onAddUser, onDeleteUser }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newUser, setNewUser] = useState<Partial<UserAccount>>({
    role: UserRole.Viewer
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newUser.username || !newUser.password || !newUser.fullName) return;
    
    onAddUser({
      id: Math.random().toString(36).substr(2, 9),
      username: newUser.username,
      password: newUser.password,
      fullName: newUser.fullName,
      role: newUser.role as UserRole
    });
    setIsModalOpen(false);
    setNewUser({ role: UserRole.Viewer });
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-2xl font-bold flex items-center gap-2">
          <Shield className="text-indigo-600" size={24} />
          إدارة حسابات المستخدمين والصلاحيات
        </h2>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 font-bold transition-all shadow-md"
        >
          <UserPlus size={20} />
          إنشاء حساب جديد
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-right">
          <thead className="bg-slate-50 border-b">
            <tr>
              <th className="p-4 font-bold text-slate-600">الاسم الكامل</th>
              <th className="p-4 font-bold text-slate-600">اسم المستخدم</th>
              <th className="p-4 font-bold text-slate-600">الصلاحية</th>
              <th className="p-4 font-bold text-slate-600">إجراءات</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id} className="border-b hover:bg-slate-50/50 transition-colors">
                <td className="p-4 font-medium">{u.fullName}</td>
                <td className="p-4 text-slate-500">{u.username}</td>
                <td className="p-4">
                  <span className={`px-2 py-1 rounded-full text-xs font-bold ${
                    u.role === UserRole.Admin ? 'bg-red-100 text-red-600' :
                    u.role === UserRole.Editor ? 'bg-amber-100 text-amber-600' :
                    'bg-blue-100 text-blue-600'
                  }`}>
                    {u.role}
                  </span>
                </td>
                <td className="p-4">
                  {u.username !== 'admin' && (
                    <button 
                      onClick={() => onDeleteUser(u.id)}
                      className="text-red-400 hover:text-red-600 p-1"
                    >
                      <Trash2 size={18} />
                    </button>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
              <h3 className="text-xl font-bold flex items-center gap-2"><UserPlus /> حساب جديد</h3>
              <button onClick={() => setIsModalOpen(false)}>×</button>
            </div>
            <form onSubmit={handleSubmit} className="p-6 space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-bold">الاسم الكامل</label>
                <input 
                  type="text" required
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  onChange={(e) => setNewUser({...newUser, fullName: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold">اسم المستخدم</label>
                <input 
                  type="text" required
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  onChange={(e) => setNewUser({...newUser, username: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold">كلمة المرور</label>
                <input 
                  type="password" required
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  onChange={(e) => setNewUser({...newUser, password: e.target.value})}
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-bold">تحديد الصلاحية</label>
                <select 
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-indigo-500 focus:outline-none"
                  onChange={(e) => setNewUser({...newUser, role: e.target.value as UserRole})}
                >
                  <option value={UserRole.Viewer}>{UserRole.Viewer}</option>
                  <option value={UserRole.Editor}>{UserRole.Editor}</option>
                  <option value={UserRole.Admin}>{UserRole.Admin}</option>
                </select>
              </div>
              <div className="pt-4 flex gap-3">
                <button 
                  type="submit"
                  className="flex-1 bg-indigo-600 text-white font-bold py-2 rounded-lg hover:bg-indigo-700 transition-colors"
                >
                  حفظ الحساب
                </button>
                <button 
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-6 py-2 text-gray-400 font-bold border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
                >
                  إلغاء
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default UserManagement;
