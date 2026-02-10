
import React, { useState, useMemo } from 'react';
import { 
  Case, CaseMovement, ViolationType, CaseStatus, FinalDisposition, 
  PreservationReason, AdminViolationDetail, FinancialViolationDetail, CentralAdminUnit, CriminalType, CaseSector, CaseCategory, Member
} from '../types';
import { 
  FileSpreadsheet, Layers, Coins, Building2, Gavel, UserCheck, ShieldAlert, FileSearch, Trash2, Map, FileText
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { YEARS } from '../constants';
import { loadData } from '../store';

interface SecondaryStatsProps {
  cases: Case[];
  movements: CaseMovement[];
  currentYear: number;
  setCurrentYear: (y: number) => void;
  niyabaName: string;
}

const SecondaryStats: React.FC<SecondaryStatsProps> = ({ cases, movements, currentYear, setCurrentYear, niyabaName }) => {
  const [activeKeshf, setActiveKeshf] = useState(1);
  const members: Member[] = loadData('apms_members', []);

  const exportKeshf = (id: string, name: string) => {
    const table = document.getElementById(id);
    if (!table) return;
    const wb = XLSX.utils.table_to_book(table);
    XLSX.writeFile(wb, `${name}_${currentYear}.xlsx`);
  };

  const exportToWord = () => {
    const content = document.getElementById('keshf-content-area');
    if (!content) return;

    const header = `<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'>
      <head><meta charset='utf-8'><title>Export Word</title>
      <style>
        body { font-family: 'Cairo', 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; direction: rtl; text-align: right; }
        table { border-collapse: collapse; width: 100%; margin-bottom: 20px; }
        th, td { border: 1px solid black; padding: 8px; text-align: center; }
        .no-border { border: none !important; }
        .signature-table { width: 100%; margin-top: 50px; border: none !important; }
        .signature-table td { border: none !important; text-align: center; font-weight: bold; width: 50%; }
        .header-title { text-align: center; margin-bottom: 30px; }
      </style>
      </head><body>`;
    
    const footer = `
      <table class="signature-table">
        <tr>
          <td style="text-align: right;">مدير إدارة السكرتارية</td>
          <td style="text-align: left;">نائب رئيس الهيئة<br/>مدير النيابة المستشار / ............</td>
        </tr>
      </table>
      </body></html>`;

    const html = header + content.innerHTML + footer;
    const blob = new Blob(['\ufeff', html], { type: 'application/msword' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `كشف_${activeKeshf}_${currentYear}.doc`;
    link.click();
    URL.revokeObjectURL(url);
  };

  const isPrevYear = (c: Case) => c.year < currentYear;
  const isCurrentYear = (c: Case) => c.year === currentYear;
  
  const isFinishedInCurrentYear = (c: Case) => {
    const finishedMovement = movements.find(m => m.caseId === c.id && m.toStatus === CaseStatus.Finished);
    if (!finishedMovement) return false;
    return new Date(finishedMovement.date).getFullYear() === currentYear;
  };

  // Filter members for annual stats
  const activeMembersForYear = useMemo(() => {
    return members.filter(m => {
      if (m.isActive) return true;
      if (!m.inactiveDate) return false;
      const iDate = new Date(m.inactiveDate);
      return iDate.getFullYear() >= currentYear;
    });
  }, [members, currentYear]);

  const keshfTitles: Record<number, string> = {
    1: "بيان عام بالقضايا الواردة والمنتهية والمتبقية",
    2: "بيان قضايا إرجاء البت (كشف وارد ومنتهي)",
    3: "بيان أنواع التصرف النهائي في القضايا المنتهية",
    4: "كشف بأنواع الحفظ عن عام",
    5: "بيان توزيع القضايا المتبقية قيد التحقيق (توزيع جغرافي ونوعي)",
    6: "بيان تفصيلي بأنواع المخالفات الإدارية",
    7: "بيان تفصيلي بأنواع المخالفات المالية",
    8: "بيان الجرائم الجنائية التي كشفت عنها التحقيقات",
    9: "بيان قضايا المتغيرات المكانية (كشف التعديات)",
    10: "توزيع القضايا حسب القطاعات الحكومية المختصة",
    11: "بيان قضايا كبار المسؤولين (مدير عام فأعلى)",
    12: "بيان القضايا المحالة للمحاكم التأديبية وعدد المتهمين",
    13: "بيان المبالغ المستردة والمستحقة والموصى بها",
    14: "بيان عددي مجمع لمصادر البلاغات والشكاوى",
    15: "بيان بالقضايا التي ترتب عليها ضرر مالي لعام الإحصائية"
  };

  const kDetailed_logic = useMemo(() => {
    // Only cases assigned to members who were active during this year
    const memberIdsForYear = new Set(activeMembersForYear.map(m => m.id));
    const filteredCases = cases.filter(c => memberIdsForYear.has(c.assignedMemberId));
    const finishedCurrent = filteredCases.filter(isFinishedInCurrentYear);
    
    return {
      k6: Object.values(AdminViolationDetail).map(v => ({ label: v, count: finishedCurrent.filter(c => c.adminViolationDetail === v).length })),
      k7: Object.values(FinancialViolationDetail).map(v => ({ label: v, count: finishedCurrent.filter(c => c.financialViolationDetail === v).length })),
      k8: Object.values(CriminalType).filter(t => t !== CriminalType.None).map(t => ({ label: t, count: finishedCurrent.filter(c => c.criminalType === t).length })),
      k9: filteredCases.filter(c => c.isSpatialVariables && c.currentStatus !== CaseStatus.Finished).length,
      k10: Object.values(CaseSector).map(s => ({ label: s, count: filteredCases.filter(c => c.sector === s && isCurrentYear(c)).length })),
      k11: finishedCurrent.filter(c => c.isHighRankAccused).length,
      k12: {
        casesCount: finishedCurrent.filter(c => c.finalDisposition === FinalDisposition.Court).length,
        accusedCount: finishedCurrent.filter(c => c.finalDisposition === FinalDisposition.Court).reduce((sum, c) => sum + (c.numberOfAccused || 0), 0)
      },
      k13: [
        { label: "المبالغ المستردة أثناء التحقيق", val: finishedCurrent.reduce((sum, c) => sum + (c.financialRecoveredDuringInv || 0), 0) },
        { label: "المبالغ الموصى بتحميلها للمسؤولين", val: finishedCurrent.reduce((sum, c) => sum + (c.financialRecommendedToBear || 0), 0) },
        { label: "المبالغ المستحقة للدولة", val: finishedCurrent.reduce((sum, c) => sum + (c.financialDueAmountsValue || 0), 0) },
        { label: "متأخرات الضرائب العقارية", val: finishedCurrent.reduce((sum, c) => sum + (c.financialRealEstateTaxArrears || 0), 0) },
        { label: "القيمة التقديرية للأراضي المستردة", val: finishedCurrent.reduce((sum, c) => sum + (c.financialLandEstimatedValue || 0), 0) }
      ],
      k14: [
        { label: "من النيابة العامة", count: filteredCases.filter(c => c.isFromPublicProsecution && isCurrentYear(c)).length },
        { label: "من الجهاز المركزي للمحاسبات", count: filteredCases.filter(c => c.isFromCAO && isCurrentYear(c)).length },
        { label: "من الرقابة الإدارية", count: filteredCases.filter(c => c.isFromAdminControl && isCurrentYear(c)).length },
        { label: "بلاغات تم إرسالها للنيابة العامة", count: finishedCurrent.filter(c => c.isReportedToPublicProsecution).length },
        { label: "مخالفات بناء (متغيرات مكانية)", count: filteredCases.filter(c => c.isSpatialVariables && isCurrentYear(c)).length },
        { label: "شكاوى مواطنين / موظفين", count: filteredCases.filter(c => c.isCitizenEmployeeComplaint && isCurrentYear(c)).length }
      ],
      k15: finishedCurrent.filter(c => c.hasActualFinancialDamage)
    };
  }, [cases, movements, currentYear, activeMembersForYear]);

  const k5_logic = useMemo(() => {
    const memberIdsForYear = new Set(activeMembersForYear.map(m => m.id));
    const filteredCases = cases.filter(c => memberIdsForYear.has(c.assignedMemberId));
    const remaining = filteredCases.filter(c => c.currentStatus !== CaseStatus.Finished);
    
    const getRowData = (cohort: Case[]) => {
      const col1 = cohort.filter(c => c.currentStatus === CaseStatus.UnderInvestigation).length;
      const col2 = cohort.filter(c => c.currentStatus === CaseStatus.TechnicalOffice || c.currentStatus === CaseStatus.Disciplinary_TechOffice).length;
      const col3 = cohort.filter(c => c.currentStatus === CaseStatus.ClaimBranch || c.currentStatus === CaseStatus.Disciplinary_ClaimBranch).length;
      const col4 = cohort.filter(c => c.currentStatus === CaseStatus.DisciplinaryCommittees).length;
      const col5 = cohort.filter(c => c.currentStatus === CaseStatus.HeadOffice).length;
      const col6 = cohort.filter(c => c.currentStatus === CaseStatus.Disciplinary_HeadOffice).length;
      const col7 = cohort.filter(c => c.currentStatus === CaseStatus.Requirement).length;
      const col8 = cohort.filter(c => c.currentStatus === CaseStatus.SpatialVariables).length;
      const col9 = cohort.filter(c => c.currentStatus === CaseStatus.CentralAdmin).length;
      const total = col1 + col2 + col3 + col4 + col5 + col6 + col7 + col8 + col9;
      return [col1, col2, col3, col4, col5, col6, col7, col8, col9, total];
    };
    
    const centralUnits = Object.values(CentralAdminUnit).map(unit => {
      const unitCases = remaining.filter(c => c.currentStatus === CaseStatus.CentralAdmin && c.centralAdminUnit === unit);
      return { unit, current: unitCases.filter(isCurrentYear).length, prev: unitCases.filter(isPrevYear).length, total: unitCases.length };
    });
    
    return { table1: getRowData(remaining.filter(isCurrentYear)), table2: getRowData(remaining.filter(isPrevYear)), table3: centralUnits };
  }, [cases, currentYear, activeMembersForYear]);

  const k1_data = useMemo(() => {
    const memberIdsForYear = new Set(activeMembersForYear.map(m => m.id));
    const normal = cases.filter(c => c.category === CaseCategory.Normal && memberIdsForYear.has(c.assignedMemberId));
    const prevIn = normal.filter(isPrevYear).length;
    const currIn = normal.filter(isCurrentYear).length;
    const prevOut = normal.filter(c => isPrevYear(c) && c.currentStatus === CaseStatus.Finished).length;
    const currOut = normal.filter(c => isCurrentYear(c) && c.currentStatus === CaseStatus.Finished).length;
    return { prevIn, currIn, totalIn: prevIn + currIn, prevOut, currOut, totalOut: prevOut + currOut, prevRem: prevIn - prevOut, currRem: currIn - currOut, totalRem: (prevIn + currIn) - (prevOut + currOut) };
  }, [cases, currentYear, activeMembersForYear]);

  const k2_data = useMemo(() => {
    const memberIdsForYear = new Set(activeMembersForYear.map(m => m.id));
    const deferred = cases.filter(c => c.category === CaseCategory.Deferred && memberIdsForYear.has(c.assignedMemberId));
    const prevIn = deferred.filter(isPrevYear).length;
    const currIn = deferred.filter(isCurrentYear).length;
    const prevOut = deferred.filter(c => isPrevYear(c) && c.currentStatus === CaseStatus.Finished).length;
    const currOut = deferred.filter(c => isCurrentYear(c) && c.currentStatus === CaseStatus.Finished).length;
    return { prevIn, currIn, totalIn: prevIn + currIn, prevOut, currOut, totalOut: prevOut + currOut, prevRem: prevIn - prevOut, currRem: currIn - currOut, totalRem: (prevIn + currIn) - (prevOut + currOut) };
  }, [cases, currentYear, activeMembersForYear]);

  const k3_data = useMemo(() => {
    const memberIdsForYear = new Set(activeMembersForYear.map(m => m.id));
    const finished = cases.filter(c => memberIdsForYear.has(c.assignedMemberId) && isFinishedInCurrentYear(c));
    const getStats = (cond: (c: Case) => boolean) => {
      const f = finished.filter(cond);
      return { prev: f.filter(isPrevYear).length, curr: f.filter(isCurrentYear).length, sum: f.length };
    };
    return { 
      court: getStats(c => c.finalDisposition === FinalDisposition.Court), 
      penalty: getStats(c => c.finalDisposition === FinalDisposition.AdminPenalty), 
      preservation: getStats(c => c.finalDisposition === FinalDisposition.Preservation), 
      merger: getStats(c => c.finalDisposition === FinalDisposition.Merger), 
      incompetence: getStats(c => c.finalDisposition === FinalDisposition.Incompetence || c.finalDisposition === FinalDisposition.SpatialIncompetence || c.finalDisposition === FinalDisposition.JurisdictionalIncompetence), 
      deferred: getStats(c => c.finalDisposition === FinalDisposition.Deferred), 
      total: finished.length 
    };
  }, [cases, movements, currentYear, activeMembersForYear]);

  const k4_data = useMemo(() => {
    const memberIdsForYear = new Set(activeMembersForYear.map(m => m.id));
    const finished = cases.filter(c => memberIdsForYear.has(c.assignedMemberId) && isFinishedInCurrentYear(c));
    return Object.values(PreservationReason).map(reason => ({ label: reason, count: finished.filter(c => c.finalDisposition === FinalDisposition.Preservation && c.preservationReason === reason).length }));
  }, [cases, movements, currentYear, activeMembersForYear]);

  return (
    <div className="space-y-6 font-['Cairo']">
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-gray-200 overflow-x-auto">
        <div className="flex items-center gap-2">
          {Array.from({ length: 15 }, (_, i) => i + 1).map(n => (
            <button key={n} onClick={() => setActiveKeshf(n)} className={`px-5 py-3 rounded-2xl font-black text-xs transition-all whitespace-nowrap ${activeKeshf === n ? 'bg-slate-900 text-white shadow-lg' : 'bg-gray-100 text-gray-500 hover:bg-gray-200'}`}>
              كشف {n}
            </button>
          ))}
        </div>
      </div>

      <div className="bg-white rounded-[40px] shadow-sm border border-gray-200 p-10 min-h-[600px]">
        <div className="text-center mb-10 border-b pb-8">
            <h3 className="text-slate-400 font-bold mb-2 tracking-widest">{niyabaName}</h3>
            <div className="flex flex-col items-center justify-center gap-4">
              <h2 className="text-3xl font-black text-slate-800 flex items-center gap-3">
                <Layers className="text-indigo-600" size={32} />
                <span>البيان السنوي للنيابة (كشف رقم {activeKeshf}) لعام</span>
                <select 
                  className="bg-slate-100 border-none rounded-2xl px-6 py-2 text-indigo-600 focus:ring-2 focus:ring-indigo-500 outline-none font-black text-3xl"
                  value={currentYear}
                  onChange={(e) => setCurrentYear(parseInt(e.target.value))}
                >
                  {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                </select>
              </h2>
              <span className="text-xl font-bold text-indigo-600/70">{keshfTitles[activeKeshf]}</span>
            </div>
        </div>

        <div className="mb-8 flex justify-end gap-3">
           <button onClick={() => exportKeshf(`k${activeKeshf}`, `كشف_${activeKeshf}`)} className="bg-emerald-600 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-3 shadow-lg hover:bg-emerald-700 transition-all active:scale-95">
             <FileSpreadsheet size={24}/> تصدير Excel
           </button>
           <button onClick={exportToWord} className="bg-blue-600 text-white px-8 py-3 rounded-2xl font-black flex items-center gap-3 shadow-lg hover:bg-blue-700 transition-all active:scale-95">
             <FileText size={24}/> تصدير Word
           </button>
        </div>

        <div id="keshf-content-area" className="overflow-x-auto">
          {activeKeshf === 1 && (
            <table id="k1" className="w-full text-center border-collapse border-2 border-slate-200 text-xs font-bold">
              <thead className="bg-slate-50">
                <tr className="bg-slate-100"><th colSpan={3} className="border p-2">الوارد</th><th colSpan={3} className="border p-2">المنتهي</th><th colSpan={3} className="border p-2">المتبقي</th></tr>
                <tr><th className="border p-2">سابق</th><th className="border p-2">حالي</th><th className="border p-2">إجمالي</th><th className="border p-2">سابق</th><th className="border p-2">حالي</th><th className="border p-2">إجمالي</th><th className="border p-2">سابق</th><th className="border p-2">حالي</th><th className="border p-2">إجمالي</th></tr>
              </thead>
              <tbody className="text-xl font-black">
                <tr><td className="border p-6">{k1_data.prevIn}</td><td className="border p-6">{k1_data.currIn}</td><td className="border p-6 bg-blue-50">{k1_data.totalIn}</td><td className="border p-6">{k1_data.prevOut}</td><td className="border p-6">{k1_data.currOut}</td><td className="border p-6 bg-emerald-50">{k1_data.totalOut}</td><td className="border p-6">{k1_data.prevRem}</td><td className="border p-6">{k1_data.currRem}</td><td className="border p-6 bg-amber-50">{k1_data.totalRem}</td></tr>
              </tbody>
            </table>
          )}

          {activeKeshf === 2 && (
            <table id="k2" className="w-full text-center border-collapse border-2 border-slate-200 text-xs font-bold">
              <thead className="bg-slate-100">
                <tr><th colSpan={3} className="border p-2">الوارد (إرجاء بت)</th><th colSpan={3} className="border p-2">المنتهي</th><th colSpan={3} className="border p-2">المتبقي</th></tr>
                <tr><th className="border p-2">سابق</th><th className="border p-2">حالي</th><th className="border p-2">إجمالي</th><th className="border p-2">سابق</th><th className="border p-2">حالي</th><th className="border p-2">إجمالي</th><th className="border p-2">سابق</th><th className="border p-2">حالي</th><th className="border p-2">إجمالي</th></tr>
              </thead>
              <tbody className="text-xl font-black">
                <tr><td className="border p-6">{k2_data.prevIn}</td><td className="border p-6">{k2_data.currIn}</td><td className="border p-6 bg-blue-50">{k2_data.totalIn}</td><td className="border p-6">{k2_data.prevOut}</td><td className="border p-6">{k2_data.currOut}</td><td className="border p-6 bg-emerald-50">{k2_data.totalOut}</td><td className="border p-6">{k2_data.prevRem}</td><td className="border p-6">{k2_data.currRem}</td><td className="border p-6 bg-amber-50">{k2_data.totalRem}</td></tr>
              </tbody>
            </table>
          )}

          {activeKeshf === 3 && (
            <table id="k3" className="w-full text-center border-collapse border-2 border-slate-300 text-[10px] font-bold">
              <thead className="bg-slate-100">
                <tr><th className="border-2 p-3">البيان</th>{['محاكمة تأديبية', 'جزاء إداري', 'حفظ', 'ضم', 'عدم اختصاص', 'إرجاء بت'].map(h => <th key={h} className="border-2 p-3">{h}</th>)}<th className="border-2 p-3 bg-slate-900 text-white">الإجمالي</th></tr>
              </thead>
              <tbody className="text-lg font-black">
                <tr><td className="border p-4 bg-slate-50">أعوام سابقة</td><td className="border p-4">{k3_data.court.prev}</td><td className="border p-4">{k3_data.penalty.prev}</td><td className="border p-4">{k3_data.preservation.prev}</td><td className="border p-4">{k3_data.merger.prev}</td><td className="border p-4">{k3_data.incompetence.prev}</td><td className="border p-4">{k3_data.deferred.prev}</td><td className="border p-4 bg-slate-100">---</td></tr>
                <tr><td className="border p-4 bg-slate-50">عام حالي</td><td className="border p-4">{k3_data.court.curr}</td><td className="border p-4">{k3_data.penalty.curr}</td><td className="border p-4">{k3_data.preservation.curr}</td><td className="border p-4">{k3_data.merger.curr}</td><td className="border p-4">{k3_data.incompetence.curr}</td><td className="border p-4">{k3_data.deferred.curr}</td><td className="border p-4 bg-slate-100">---</td></tr>
                <tr className="bg-slate-200 font-black"><td className="border p-4">المجموع</td><td className="border p-4">{k3_data.court.sum}</td><td className="border p-4">{k3_data.penalty.sum}</td><td className="border p-4">{k3_data.preservation.sum}</td><td className="border p-4">{k3_data.merger.sum}</td><td className="border p-4">{k3_data.incompetence.sum}</td><td className="border p-4">{k3_data.deferred.sum}</td><td className="border p-4 bg-slate-900 text-white">{k3_data.total}</td></tr>
              </tbody>
            </table>
          )}

          {activeKeshf === 4 && (
            <table id="k4" className="w-full text-right border-collapse border-2 border-slate-200 text-xs font-bold">
              <thead className="bg-slate-900 text-white"><tr><th className="p-4 border">نوع الحفظ</th><th className="p-4 border text-center">العدد</th></tr></thead>
              <tbody>{k4_data.map((d, i) => (<tr key={i} className="hover:bg-slate-50"><td className="p-4 border">{d.label}</td><td className="p-4 border text-center font-black text-xl text-blue-700">{d.count}</td></tr>))}</tbody>
            </table>
          )}

          {activeKeshf === 5 && (
            <div className="space-y-6">
              <table id="k5" className="w-full text-center border-collapse border-2 border-slate-200 text-[10px] font-bold">
                <thead className="bg-slate-100"><tr>{['تحقيق بالنيابة', 'مكتب فني', 'فرع دعوى', 'لجان تأديب', 'مكتب رئيس الهيئة', 'لجان تأديب مكتب فني رئيس الهيئة', 'استيفاء خارجي', 'متغيرات مكانية', 'إدارات مركزية', 'الإجمالي'].map(h => <th key={h} className="border p-2">{h}</th>)}</tr></thead>
                <tbody className="text-lg font-black">
                  <tr><td colSpan={10} className="bg-indigo-50 p-2 text-right font-black">أولاً: قضايا متبقية عام حالي</td></tr>
                  <tr>{k5_logic.table1.map((val, i) => <td key={i} className="border p-4">{val}</td>)}</tr>
                  <tr><td colSpan={10} className="bg-amber-50 p-2 text-right font-black">ثانياً: قضايا متبقية سنوات سابقة</td></tr>
                  <tr>{k5_logic.table2.map((val, i) => <td key={i} className="border p-4">{val}</td>)}</tr>
                </tbody>
              </table>
              <table id="k5_t3" className="w-full text-center border-collapse border-2 border-slate-200 text-[10px] font-bold">
                <thead className="bg-emerald-50 text-emerald-900"><tr><th className="border p-2">ثالثاً: تفصيل الإدارات المركزية</th><th className="border p-2">عام حالي</th><th className="border p-2">سابق</th><th className="border p-2">الإجمالي</th></tr></thead>
                <tbody>{k5_logic.table3.map((row, i) => (<tr key={i} className="hover:bg-slate-50"><td className="border p-3 text-right font-black">{row.unit}</td><td className="border p-3">{row.current}</td><td className="border p-3">{row.prev}</td><td className="border p-3 font-black bg-slate-50">{row.total}</td></tr>))}</tbody>
              </table>
            </div>
          )}

          {activeKeshf === 15 && (
            <table id="k15" className="w-full text-center border-collapse border-4 border-red-200 rounded-3xl overflow-hidden shadow-2xl">
              <thead className="bg-red-800 text-white text-lg">
                <tr>
                  <th rowSpan={2} className="p-4 border-b-2 border-l border-white/20">مسلسل</th>
                  <th rowSpan={2} className="p-4 border-b-2 border-l border-white/20">رقم القضية</th>
                  <th colSpan={2} className="p-4 border-b-2 border-l border-white/20">المبلغ</th>
                  <th rowSpan={2} className="p-4 border-b-2">ملاحظات</th>
                </tr>
                <tr>
                  <th className="p-2 border-b-2 border-l border-white/20">بالجنيه</th>
                  <th className="p-2 border-b-2 border-l border-white/20">بالمليم</th>
                </tr>
              </thead>
              <tbody className="text-lg font-bold">
                {kDetailed_logic.k15.length > 0 ? kDetailed_logic.k15.map((c, i) => (
                  <tr key={c.id} className="hover:bg-red-50 transition-colors">
                    <td className="p-4 border border-red-100">{i + 1}</td>
                    <td className="p-4 border border-red-100 font-black text-red-900">{c.number} / {c.year}</td>
                    <td className="p-4 border border-red-100 text-xl">{c.financialDamagePounds || 0}</td>
                    <td className="p-4 border border-red-100 text-xl text-red-600">{c.financialDamageMilliemes || 0}</td>
                    <td className="p-4 border border-red-100 text-right">
                       <input 
                         type="text" 
                         className="w-full bg-transparent border-none focus:ring-0 text-slate-600 italic placeholder:text-slate-300" 
                         placeholder="اضف ملاحظاتك هنا..." 
                       />
                    </td>
                  </tr>
                )) : (
                  <tr><td colSpan={5} className="p-10 text-slate-400 font-black text-xl italic bg-slate-50">لا توجد قضايا ضرر مالي منتهية لهذا العام</td></tr>
                )}
              </tbody>
              {kDetailed_logic.k15.length > 0 && (
                <tfoot className="bg-red-50 text-xl font-black">
                  <tr>
                    <td colSpan={2} className="p-4 border text-red-900 text-right">الإجمالي العام</td>
                    <td className="p-4 border text-indigo-700">{kDetailed_logic.k15.reduce((sum, c) => sum + (c.financialDamagePounds || 0), 0)}</td>
                    <td className="p-4 border text-red-700">{kDetailed_logic.k15.reduce((sum, c) => sum + (c.financialDamageMilliemes || 0), 0)}</td>
                    <td className="p-4 border">---</td>
                  </tr>
                </tfoot>
              )}
            </table>
          )}

          {activeKeshf === 9 && (
            <div id="k9" className="p-16 text-center bg-amber-50 border-4 border-amber-200 rounded-[60px] shadow-xl">
               <Map className="mx-auto text-amber-600 mb-6" size={80} />
               <h4 className="text-3xl font-black text-amber-900 mb-4">إجمالي قضايا المتغيرات المكانية المتبقية (قيد التحقيق)</h4>
               <p className="text-9xl font-black text-amber-700">{kDetailed_logic.k9}</p>
               <p className="text-lg text-amber-500 mt-4 font-bold">قضية لم يتم الانتهاء منها حتى تاريخه</p>
               <table className="hidden" id="k9_table"><thead><tr><th>البيان</th><th>العدد</th></tr></thead><tbody><tr><td>قضايا متغيرات مكانية متبقية</td><td>{kDetailed_logic.k9}</td></tr></tbody></table>
            </div>
          )}

          {activeKeshf === 13 && (
            <table id="k13" className="w-full text-right border-collapse border-4 border-slate-200 rounded-3xl overflow-hidden shadow-2xl">
              <thead className="bg-indigo-900 text-white text-xl"><tr><th className="p-6 border-b-2">بيان المبالغ المالية</th><th className="p-6 border-b-2 text-center">القيمة بالجنيه المصري</th></tr></thead>
              <tbody className="text-2xl font-black">
                {kDetailed_logic.k13.map((item, i) => (
                  <tr key={i} className="hover:bg-slate-50 transition-colors">
                    <td className="p-6 border-b text-slate-700">{item.label}</td>
                    <td className="p-6 border-b text-center text-indigo-700">{item.val.toLocaleString('ar-EG')}</td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-slate-100 text-3xl font-black">
                <tr><td className="p-8">الإجمالي العام للمبالغ المحصلة والمستحقة</td><td className="p-8 text-center text-red-600">{kDetailed_logic.k13.reduce((s, i) => s + i.val, 0).toLocaleString('ar-EG')}</td></tr>
              </tfoot>
            </table>
          )}

          {(activeKeshf === 6 || activeKeshf === 7 || activeKeshf === 8 || activeKeshf === 10 || activeKeshf === 14) && (
            <table id={`k${activeKeshf}`} className="w-full text-right border-collapse border-2 border-slate-200 text-xs font-bold">
              <thead className="bg-slate-900 text-white"><tr><th className="p-4 border">البيان</th><th className="p-4 border text-center">العدد</th></tr></thead>
              <tbody>
                {(activeKeshf === 6 ? kDetailed_logic.k6 : activeKeshf === 7 ? kDetailed_logic.k7 : activeKeshf === 8 ? kDetailed_logic.k8 : activeKeshf === 10 ? kDetailed_logic.k10 : kDetailed_logic.k14).map((d, i) => (
                  <tr key={i} className="hover:bg-slate-50"><td className="p-4 border">{d.label}</td><td className="p-4 border text-center font-black text-xl text-indigo-700">{d.count}</td></tr>
                ))}
              </tbody>
            </table>
          )}

          {activeKeshf === 11 && (
            <div id="k11" className="p-16 text-center bg-indigo-50 border-4 border-indigo-200 rounded-[60px] shadow-xl">
               <UserCheck className="mx-auto text-indigo-600 mb-6" size={80} />
               <h4 className="text-3xl font-black text-indigo-900 mb-4">قضايا كبار المسؤولين (مدير عام فأعلى) المنتهية</h4>
               <p className="text-9xl font-black text-indigo-700">{kDetailed_logic.k11}</p>
            </div>
          )}

          {activeKeshf === 12 && (
            <div id="k12" className="grid grid-cols-2 gap-8">
              <div className="p-16 text-center bg-slate-900 text-white rounded-[60px]"><Gavel size={64} className="mx-auto text-amber-500 mb-4"/><h4 className="text-2xl font-black">القضايا المحالة</h4><p className="text-8xl font-black mt-4">{kDetailed_logic.k12.casesCount}</p></div>
              <div className="p-16 text-center bg-amber-600 text-white rounded-[60px]"><ShieldAlert size={64} className="mx-auto mb-4"/><h4 className="text-2xl font-black">إجمالي المتهمين</h4><p className="text-8xl font-black mt-4">{kDetailed_logic.k12.accusedCount}</p></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SecondaryStats;
