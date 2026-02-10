
import React from 'react';
import { StatisticsRow } from '../types';
import { FileDown } from 'lucide-react';
import * as XLSX from 'xlsx';
import { YEARS } from '../constants';

interface StatsTableProps {
  data: StatisticsRow[];
  month: number;
  setMonth: (m: number) => void;
  year: number;
  setYear: (y: number) => void;
  niyabaName: string;
}

const StatsTable: React.FC<StatsTableProps> = ({ data, month, setMonth, year, setYear, niyabaName }) => {
  
  const exportToExcel = () => {
    const table = document.getElementById('stats-table');
    const wb = XLSX.utils.table_to_book(table);
    XLSX.writeFile(wb, `احصائية_${month}_${year}.xlsx`);
  };

  const months = [
    { id: 1, name: 'يناير' }, { id: 2, name: 'فبراير' }, { id: 3, name: 'مارس' },
    { id: 4, name: 'أبريل' }, { id: 5, name: 'مايو' }, { id: 6, name: 'يونيو' },
    { id: 7, name: 'يوليو' }, { id: 8, name: 'أغسطس' }, { id: 9, name: 'سبتمبر' },
    { id: 10, name: 'أكتوبر' }, { id: 11, name: 'نوفمبر' }, { id: 12, name: 'ديسمبر' }
  ];

  return (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200 overflow-hidden font-['Cairo']">
      <div className="flex justify-between items-center mb-8 border-b pb-6">
        <div className="text-right">
          <p className="text-sm font-bold text-slate-400 mb-2">{niyabaName}</p>
          <div className="flex items-center gap-3 text-2xl font-black text-slate-800">
            <span>البيان الإحصائي للنيابة عن شهر</span>
            <select 
              className="bg-slate-100 border-none rounded-xl px-4 py-1 text-indigo-600 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={month}
              onChange={(e) => setMonth(parseInt(e.target.value))}
            >
              {months.map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
            </select>
            <span>لسنة</span>
            <select 
              className="bg-slate-100 border-none rounded-xl px-4 py-1 text-indigo-600 focus:ring-2 focus:ring-indigo-500 outline-none"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
            >
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>
        <button 
          onClick={exportToExcel}
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-6 py-3 rounded-2xl font-black transition-all shadow-lg active:scale-95"
        >
          <FileDown size={22} />
          تصدير Excel
        </button>
      </div>

      <div className="overflow-x-auto">
        <table id="stats-table" className="w-full text-[10px] text-center border-collapse border border-slate-300">
          <thead className="bg-slate-50 font-bold">
            <tr>
              <th rowSpan={4} className="border border-slate-300 p-1">مسلسل</th>
              <th rowSpan={4} className="border border-slate-300 p-1 min-w-[120px]">الاسم</th>
              <th rowSpan={4} className="border border-slate-300 p-1">الدرجة</th>
              <th rowSpan={4} className="border border-slate-300 p-1">تاريخ الالتحاق بالنيابة</th>
              <th rowSpan={4} className="border border-slate-300 p-1 bg-amber-50">إرجاءات البت (أعوام سابقة)</th>
              
              <th colSpan={11} className="border border-slate-300 p-1 bg-blue-100/50 text-blue-900">قضايا الأعوام السابقة</th>
              <th rowSpan={4} className="border border-slate-300 p-1 bg-red-50 text-red-700">إجمالي المتبقي الكلي</th>
              
              <th colSpan={11} className="border border-slate-300 p-1 bg-indigo-100/50 text-indigo-900">قضايا العام الحالي</th>
              <th rowSpan={4} className="border border-slate-300 p-1 bg-red-50 text-red-700">إجمالي المتبقي الكلي</th>
              
              <th rowSpan={4} className="border border-slate-300 p-1 bg-emerald-50 text-emerald-900">استيفاء وارد من نيابات أخرى</th>
              <th rowSpan={4} className="border border-slate-300 p-1 bg-amber-50">إرجاءات البت (العام الحالي)</th>
              <th rowSpan={4} className="border border-slate-300 p-1 bg-emerald-600 text-white text-xs">نسبة الإنجاز</th>
            </tr>
            <tr>
              <th rowSpan={3} className="border border-slate-300 p-1 bg-blue-50/50">إجمالي القضايا المقيدة</th>
              <th rowSpan={3} className="border border-slate-300 p-1 bg-blue-50/50">إجمالي القضايا المنتهية</th>
              <th colSpan={9} className="border border-slate-300 p-1 bg-blue-50/50">توزيع القضايا المتبقية</th>
              
              <th rowSpan={3} className="border border-slate-300 p-1 bg-indigo-50/50">إجمالي القضايا المقيدة</th>
              <th rowSpan={3} className="border border-slate-300 p-1 bg-indigo-50/50">إجمالي القضايا المنتهية</th>
              <th colSpan={9} className="border border-slate-300 p-1 bg-indigo-50/50">توزيع القضايا المتبقية</th>
            </tr>
            <tr>
              <th rowSpan={2} className="border border-slate-300 p-1">قيد التحقيق</th>
              <th colSpan={2} className="border border-slate-300 p-1">مكتب فني</th>
              <th colSpan={2} className="border border-slate-300 p-1">فرع دعوى</th>
              <th rowSpan={2} className="border border-slate-300 p-1">الإدارات المركزية</th>
              <th rowSpan={2} className="border border-slate-300 p-1">استيفاء</th>
              <th rowSpan={2} className="border border-slate-300 p-1">متغيرات مكانية</th>
              <th rowSpan={2} className="border border-slate-300 p-1 bg-red-50/50">إجمالي المتبقي</th>
              
              <th rowSpan={2} className="border border-slate-300 p-1">قيد التحقيق</th>
              <th colSpan={2} className="border border-slate-300 p-1">مكتب فني</th>
              <th colSpan={2} className="border border-slate-300 p-1">فرع دعوى</th>
              <th rowSpan={2} className="border border-slate-300 p-1">الإدارات المركزية</th>
              <th rowSpan={2} className="border border-slate-300 p-1">استيفاء</th>
              <th rowSpan={2} className="border border-slate-300 p-1">متغيرات مكانية</th>
              <th rowSpan={2} className="border border-slate-300 p-1 bg-red-50/50">إجمالي المتبقي</th>
            </tr>
            <tr className="bg-slate-50 text-[8px]">
              <th className="border border-slate-300 p-0.5">أرسلت</th><th className="border border-slate-300 p-0.5">نسخ</th>
              <th className="border border-slate-300 p-0.5">أرسلت</th><th className="border border-slate-300 p-0.5">نسخ</th>
              <th className="border border-slate-300 p-0.5">أرسلت</th><th className="border border-slate-300 p-0.5">نسخ</th>
              <th className="border border-slate-300 p-0.5">أرسلت</th><th className="border border-slate-300 p-0.5">نسخ</th>
            </tr>
          </thead>
          <tbody className="font-bold">
            {data.map((row, idx) => (
              <tr key={row.memberId} className="hover:bg-slate-50">
                <td className="border border-slate-300 p-1 bg-slate-100">{idx + 1}</td>
                <td className="border border-slate-300 p-1 text-right">{row.memberName}</td>
                <td className="border border-slate-300 p-1 text-[9px]">{row.rank}</td>
                <td className="border border-slate-300 p-1 text-[9px]">{row.joinDate}</td>
                <td className="border border-slate-300 p-1 bg-amber-50/30">{row.prevYears.deferred}</td>
                
                {/* الأعوام السابقة - 11 خلية */}
                <td className="border border-slate-300 p-1 bg-blue-50/30">{row.prevYears.total}</td>
                <td className="border border-slate-300 p-1 text-emerald-700">{row.prevYears.finished}</td>
                <td className="border border-slate-300 p-1">{row.prevYears.pending.underInvestigation}</td>
                <td className="border border-slate-300 p-1">{row.prevYears.pending.techOffice.sent}</td>
                <td className="border border-slate-300 p-1 text-slate-300">0</td>
                <td className="border border-slate-300 p-1">{row.prevYears.pending.claimBranch.sent}</td>
                <td className="border border-slate-300 p-1 text-slate-300">0</td>
                <td className="border border-slate-300 p-1">{row.prevYears.pending.centralAdmin}</td>
                <td className="border border-slate-300 p-1">{row.prevYears.pending.requirement}</td>
                <td className="border border-slate-300 p-1">{row.prevYears.pending.spatial}</td>
                <td className="border border-slate-300 p-1 bg-red-50/50 text-red-600">{row.prevYears.totalRemaining}</td>
                
                {/* إجمالي المتبقي الكلي للأعوام السابقة - خلية واحدة خارج النطاق */}
                <td className="border border-slate-300 p-1 bg-red-50 text-red-700 font-black">{row.prevYears.totalRemaining}</td>

                {/* العام الحالي - 11 خلية */}
                <td className="border border-slate-300 p-1 bg-indigo-50/30">{row.currentYear.total}</td>
                <td className="border border-slate-300 p-1 text-emerald-700">{row.currentYear.finished}</td>
                <td className="border border-slate-300 p-1">{row.currentYear.pending.underInvestigation}</td>
                <td className="border border-slate-300 p-1">{row.currentYear.pending.techOffice.sent}</td>
                <td className="border border-slate-300 p-1 text-slate-300">0</td>
                <td className="border border-slate-300 p-1">{row.currentYear.pending.claimBranch.sent}</td>
                <td className="border border-slate-300 p-1 text-slate-300">0</td>
                <td className="border border-slate-300 p-1">{row.currentYear.pending.centralAdmin}</td>
                <td className="border border-slate-300 p-1">{row.currentYear.pending.requirement}</td>
                <td className="border border-slate-300 p-1">{row.currentYear.pending.spatial}</td>
                <td className="border border-slate-300 p-1 bg-red-50/50 text-red-600">{row.currentYear.totalRemaining}</td>
                
                {/* إجمالي المتبقي الكلي للعام الحالي - خلية واحدة خارج النطاق */}
                <td className="border border-slate-300 p-1 bg-red-50 text-red-700 font-black">{row.currentYear.totalRemaining}</td>

                <td className="border border-slate-300 p-1 bg-emerald-50/30">{row.requirementFromOthers}</td>
                <td className="border border-slate-300 p-1 bg-amber-50/30">{row.currentYear.deferred}</td>
                <td className="border border-slate-300 p-1 bg-emerald-600 text-white font-black text-xs">{row.completionRate.toFixed(1)}%</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StatsTable;
