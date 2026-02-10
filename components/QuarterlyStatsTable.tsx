
import React from 'react';
import { QuarterlyStatsRow } from '../types';
import { FileDown, CalendarRange } from 'lucide-react';
import * as XLSX from 'xlsx';
import { YEARS } from '../constants';

interface QuarterlyStatsTableProps {
  data: QuarterlyStatsRow[];
  quarter: number;
  setQuarter: (q: number) => void;
  year: number;
  setYear: (y: number) => void;
  niyabaName: string;
}

const QuarterlyStatsTable: React.FC<QuarterlyStatsTableProps> = ({ data, quarter, setQuarter, year, setYear, niyabaName }) => {
  const exportToExcel = () => {
    const table = document.getElementById('quarterly-stats-table');
    const wb = XLSX.utils.table_to_book(table);
    XLSX.writeFile(wb, `احصائية_ربع_سنوية_Q${quarter}_${year}.xlsx`);
  };

  const quarters = [
    { id: 1, name: 'الربع الأول (يناير - مارس)' },
    { id: 2, name: 'الربع الثاني (أبريل - يونيو)' },
    { id: 3, name: 'الربع الثالث (يوليو - سبتمبر)' },
    { id: 4, name: 'الربع الرابع (أكتوبر - ديسمبر)' }
  ];

  return (
    <div className="bg-white p-8 rounded-3xl shadow-sm border border-gray-200 overflow-hidden font-['Cairo']">
      <div className="flex justify-between items-center mb-8 border-b pb-6">
        <div className="text-right">
          <p className="text-sm font-bold text-slate-400 mb-2">{niyabaName}</p>
          <div className="flex items-center gap-3 text-2xl font-black text-slate-800">
            <CalendarRange className="text-amber-600" size={32} />
            <span>البيان الربع سنوي للقضايا المتأخرة عن</span>
            <select 
              className="bg-slate-100 border-none rounded-xl px-4 py-1 text-amber-600 focus:ring-2 focus:ring-amber-500 outline-none"
              value={quarter}
              onChange={(e) => setQuarter(parseInt(e.target.value))}
            >
              {quarters.map(q => <option key={q.id} value={q.id}>{q.name}</option>)}
            </select>
            <span>لسنة</span>
            <select 
              className="bg-slate-100 border-none rounded-xl px-4 py-1 text-amber-600 focus:ring-2 focus:ring-amber-500 outline-none"
              value={year}
              onChange={(e) => setYear(parseInt(e.target.value))}
            >
              {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
            </select>
          </div>
        </div>
        <button 
          onClick={exportToExcel}
          className="flex items-center gap-2 bg-amber-600 hover:bg-amber-700 text-white px-6 py-3 rounded-2xl font-black shadow-lg active:scale-95"
        >
          <FileDown size={22} />
          تصدير Excel
        </button>
      </div>

      <div className="overflow-x-auto">
        <table id="quarterly-stats-table" className="w-full text-sm text-center border-collapse border border-gray-300">
          <thead className="bg-slate-100 font-bold">
            <tr>
              <th rowSpan={2} className="border border-gray-300 p-2">مسلسل</th>
              <th rowSpan={2} className="border border-gray-300 p-2 min-w-[180px]">اسم العضو</th>
              <th rowSpan={2} className="border border-gray-300 p-2">الدرجة</th>
              <th rowSpan={2} className="border border-gray-300 p-2">تاريخ الالتحاق</th>
              <th rowSpan={2} className="border border-gray-300 p-2 bg-red-50 text-red-700">القضايا المتبقية (أكثر من 3 أشهر)</th>
              <th rowSpan={2} className="border border-gray-300 p-2 bg-emerald-50 text-emerald-700">منتهي</th>
              <th colSpan={8} className="border border-gray-300 p-2 bg-blue-50">سبب البقاء (توزيع الحالات)</th>
            </tr>
            <tr className="bg-blue-50/50 text-[10px]">
              <th className="border border-gray-300 p-2">تحقيق</th>
              <th className="border border-gray-300 p-2">دعوى</th>
              <th className="border border-gray-300 p-2">مكتب فني</th>
              <th className="border border-gray-300 p-2">إرجاء بت</th>
              <th className="border border-gray-300 p-2">مكتب فني رئيس الهيئة</th>
              <th className="border border-gray-300 p-2">لجان تأديب</th>
              <th className="border border-gray-300 p-2">استيفاء</th>
              <th className="border border-gray-300 p-2">متغيرات مكانية</th>
            </tr>
          </thead>
          <tbody className="font-bold">
            {data.map((row, idx) => (
              <tr key={row.memberId} className="hover:bg-gray-50 transition-colors">
                <td className="border border-gray-300 p-2 bg-slate-50">{idx + 1}</td>
                <td className="border border-gray-300 p-2 text-right font-black">{row.memberName}</td>
                <td className="border border-gray-300 p-2 text-[11px]">{row.rank}</td>
                <td className="border border-gray-300 p-2 text-[11px] font-medium">{row.joinDate}</td>
                <td className="border border-gray-300 p-2 bg-red-50/30 text-red-600 font-black text-lg">{row.delayedCount}</td>
                <td className="border border-gray-300 p-2 bg-emerald-50/30 text-emerald-600 font-black text-lg">{row.finishedCount}</td>
                
                <td className="border border-gray-300 p-2">{row.reasons.investigation}</td>
                <td className="border border-gray-300 p-2">{row.reasons.claim}</td>
                <td className="border border-gray-300 p-2">{row.reasons.techOffice}</td>
                <td className="border border-gray-300 p-2">{row.reasons.deferred}</td>
                <td className="border border-gray-300 p-2">{row.reasons.headOffice}</td>
                <td className="border border-gray-300 p-2 text-indigo-600">{row.reasons.disciplinary}</td>
                <td className="border border-gray-300 p-2">{row.reasons.requirement}</td>
                <td className="border border-gray-300 p-2">{row.reasons.spatial}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default QuarterlyStatsTable;
