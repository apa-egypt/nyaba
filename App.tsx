
import React, { useState, useEffect, useMemo } from 'react';
import { 
  Plus, Search, Filter, CheckCircle2, Clock, ArrowLeftRight,
  Briefcase as CaseIcon, Users as UserIcon, History as HistoryIcon, CalendarDays,
  UserCircle, Settings as SettingsIcon, Save, Building2, FileBarChart, ShieldAlert, 
  Gavel, ClipboardList, BarChart3, Map, Trash2, UserPlus, Fingerprint, Coins, 
  RefreshCcw, UserCheck, Eye, XCircle, FileText, Menu, Scale, RefreshCw, AlertCircle,
  ShieldCheck, ToggleLeft, ToggleRight
} from 'lucide-react';

import Sidebar from './components/Sidebar';
import StatsTable from './components/StatsTable';
import QuarterlyStatsTable from './components/QuarterlyStatsTable';
import SecondaryStats from './components/SecondaryStats';
import LoginForm from './components/LoginForm';
import UserManagement from './components/UserManagement';
import ChangePassword from './components/ChangePassword';
import NiyabaSettings from './components/NiyabaSettings';
import UpdateProgram from './components/UpdateProgram';

import { 
  Case, Member, CaseMovement, Rank, ViolationType, CaseStatus, 
  FinalDisposition, PreservationReason, CriminalType, UserAccount, UserRole,
  AdminViolationDetail, FinancialViolationDetail, StatisticsRow, QuarterlyStatsRow, 
  CentralAdminUnit, CaseSector, CaseCategory
} from './types';
import { 
  RANKS_LIST, YEARS, NIYABA_NAME, FINAL_DISPOSITIONS, PRESERVATION_REASONS
} from './constants';
import { loadData, saveData } from './store';

const App: React.FC = () => {
  // Authentication & Users
  const [currentUser, setCurrentUser] = useState<UserAccount | null>(() => {
    const saved = sessionStorage.getItem('apms_session');
    return saved ? JSON.parse(saved) : null;
  });

  const [users, setUsers] = useState<UserAccount[]>(() => {
    const defaultAdmin: UserAccount = { id: 'admin', username: 'admin', password: '123', fullName: 'المدير المسؤول', role: UserRole.Admin };
    return loadData('apms_users', [defaultAdmin]);
  });

  // Core App States
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const [cases, setCases] = useState<Case[]>(() => loadData('apms_cases', []));
  const [members, setMembers] = useState<Member[]>(() => loadData('apms_members', []));
  const [movements, setMovements] = useState<CaseMovement[]>(() => loadData('apms_movements', []));
  const [niyabaName, setNiyabaName] = useState<string>(() => loadData('apms_niyaba_name', NIYABA_NAME));

  // Filter States
  const [statsMonth, setStatsMonth] = useState(new Date().getMonth() + 1);
  const [statsYear, setStatsYear] = useState(new Date().getFullYear());
  const [statsQuarter, setStatsQuarter] = useState(Math.floor(new Date().getMonth() / 3) + 1);

  // Search & Lookup States
  const [searchCaseNum, setSearchCaseNum] = useState<string>('');
  const [searchCaseYear, setSearchCaseYear] = useState<string>(new Date().getFullYear().toString());
  const [activeCaseFile, setActiveCaseFile] = useState<Case | null>(null);
  
  // New States for Case Management Search
  const [casesSearchNum, setCasesSearchNum] = useState<string>('');
  const [casesSearchYear, setCasesSearchYear] = useState<string>('');

  const [searchMemberName, setSearchMemberName] = useState<string>('');
  const [activeMemberFile, setActiveMemberFile] = useState<Member | null>(null);
  const [memberCasesFilter, setMemberCasesFilter] = useState<string>('pending'); // 'all', 'pending', 'finished'

  // Modals Management
  const [isCaseModalOpen, setIsCaseModalOpen] = useState(false);
  const [isMemberModalOpen, setIsMemberModalOpen] = useState(false);
  const [isSurveyModalOpen, setIsSurveyModalOpen] = useState(false);
  const [isReassignModalOpen, setIsReassignModalOpen] = useState(false);
  const [isReopenModalOpen, setIsReopenModalOpen] = useState(false);
  
  const [selectedCaseForAction, setSelectedCaseForAction] = useState<string | null>(null);
  const [selectedCaseForMovement, setSelectedCaseForMovement] = useState<string | null>(null);
  const [surveyCaseId, setSurveyCaseId] = useState<string | null>(null);
  const [reopenCaseId, setReopenCaseId] = useState<string | null>(null);
  const [reopenReason, setReopenReason] = useState('');

  // Data Entry Templates
  const [newCase, setNewCase] = useState<Partial<Case>>({ 
    number: 1, 
    year: new Date().getFullYear(), 
    violationType: ViolationType.Administrative, 
    category: CaseCategory.Normal,
    sector: CaseSector.Other,
    isSpatialVariables: false 
  });

  const [newMember, setNewMember] = useState<Partial<Member>>({ 
    name: '', 
    rank: Rank.Maawan, 
    joinDate: new Date().toISOString().split('T')[0], 
    isActive: true 
  });

  const [newMovement, setNewMovement] = useState<Partial<CaseMovement & { centralAdminUnit?: CentralAdminUnit }>>({ 
    toStatus: CaseStatus.UnderInvestigation, 
    date: new Date().toISOString().split('T')[0],
    notes: '',
    centralAdminUnit: CentralAdminUnit.Other
  });

  const [reassignTargetMember, setReassignTargetMember] = useState<string>('');
  const [violationCategory, setViolationCategory] = useState<'admin' | 'financial'>('admin');

  const initialSurveyData: Partial<Case> = {
    finalDisposition: FinalDisposition.Preservation,
    preservationReason: PreservationReason.NoViolation,
    adminViolationDetail: AdminViolationDetail.Other,
    financialViolationDetail: FinancialViolationDetail.General_Rules_Violation,
    criminalType: CriminalType.None,
    isHighRankAccused: false,
    numberOfAccused: 1,
    hasFinancialDamage: false,
    actualFinancialDamageValue: 0,
    hasActualFinancialDamage: false,
    financialDamagePounds: 0,
    financialDamageMilliemes: 0,
    financialDamageNotes: '',
    financialRecoveredDuringInv: 0,
    financialRecommendedToBear: 0,
    financialDueAmountsValue: 0,
    financialRealEstateTaxArrears: 0,
    financialLandEstimatedValue: 0,
    isFromPublicProsecution: false,
    isFromCAO: false,
    isFromAdminControl: false,
    isReportedToPublicProsecution: false,
    isUsingAdminControlReport: false,
    isCitizenEmployeeComplaint: false,
    isWarehouseViolation: false,
    isRealEstateTaxViolation: false,
    isTendersViolation: false,
  };

  const [surveyData, setSurveyData] = useState<Partial<Case>>(initialSurveyData);

  // Auto-save Persistence
  useEffect(() => {
    saveData('apms_cases', cases);
    saveData('apms_members', members);
    saveData('apms_movements', movements);
    saveData('apms_users', users);
    saveData('apms_niyaba_name', niyabaName);
  }, [cases, members, movements, users, niyabaName]);

  // Logic: Filtered Cases for Case Management Tab
  const filteredCaseManagementList = useMemo(() => {
    return cases.filter(c => {
      const matchNum = casesSearchNum === '' || c.number.toString().includes(casesSearchNum);
      const matchYear = casesSearchYear === '' || c.year.toString().includes(casesSearchYear);
      return matchNum && matchYear;
    });
  }, [cases, casesSearchNum, casesSearchYear]);

  // Logic: Filtered Cases for Member Lookup
  const activeMemberCases = useMemo(() => {
    if (!activeMemberFile) return [];
    return cases.filter(c => {
      const isAssigned = c.assignedMemberId === activeMemberFile.id;
      if (!isAssigned) return false;
      if (memberCasesFilter === 'pending') return c.currentStatus !== CaseStatus.Finished;
      if (memberCasesFilter === 'finished') return c.currentStatus === CaseStatus.Finished;
      return true;
    });
  }, [cases, activeMemberFile, memberCasesFilter]);

  // Logic: Statistics Calculators (Filtered by Member Activity Status)
  const monthlyStatsData = useMemo(() => {
    const visibleMembers = members.filter(m => {
      if (m.isActive) return true;
      if (!m.inactiveDate) return false;
      const iDate = new Date(m.inactiveDate);
      return iDate.getFullYear() > statsYear || (iDate.getFullYear() === statsYear && iDate.getMonth() >= statsMonth - 1);
    });

    return visibleMembers.map(member => {
      const memberCases = cases.filter(c => c.assignedMemberId === member.id);
      
      const getStats = (isCurrent: boolean) => {
        const yearSet = memberCases.filter(c => isCurrent ? c.year === statsYear : c.year < statsYear);
        const normalCases = yearSet.filter(c => c.category === CaseCategory.Normal);
        const finished = normalCases.filter(c => c.currentStatus === CaseStatus.Finished).length;
        const remaining = normalCases.filter(c => c.currentStatus !== CaseStatus.Finished);
        
        return {
          total: normalCases.length,
          finished,
          deferred: yearSet.filter(c => c.category === CaseCategory.Deferred).length,
          totalRemaining: remaining.length,
          pending: {
            underInvestigation: remaining.filter(c => c.currentStatus === CaseStatus.UnderInvestigation).length,
            techOffice: { sent: remaining.filter(c => c.currentStatus === CaseStatus.TechnicalOffice).length, copying: 0 },
            claimBranch: { sent: remaining.filter(c => c.currentStatus === CaseStatus.ClaimBranch).length, copying: 0 },
            centralAdmin: remaining.filter(c => c.currentStatus === CaseStatus.CentralAdmin).length,
            requirement: remaining.filter(c => c.currentStatus === CaseStatus.Requirement).length,
            spatial: remaining.filter(c => c.currentStatus === CaseStatus.SpatialVariables).length
          }
        };
      };

      const prev = getStats(false);
      const current = getStats(true);

      return {
        memberId: member.id,
        memberName: member.name,
        rank: member.rank,
        joinDate: member.joinDate,
        prevYears: prev,
        currentYear: current, 
        requirementFromOthers: memberCases.filter(c => c.category === CaseCategory.Requirement && c.year === statsYear).length,
        totalDeferredOverall: prev.deferred + current.deferred,
        completionRate: (prev.total + current.total) > 0 ? ((prev.finished + current.finished) / (prev.total + current.total)) * 100 : 0
      } as StatisticsRow;
    });
  }, [members, cases, statsYear, statsMonth]);

  const quarterlyStatsData = useMemo(() => {
    const visibleMembers = members.filter(m => {
      if (m.isActive) return true;
      if (!m.inactiveDate) return false;
      const iDate = new Date(m.inactiveDate);
      if (iDate.getFullYear() > statsYear) return true;
      if (iDate.getFullYear() === statsYear) {
        const iQuarter = Math.floor(iDate.getMonth() / 3) + 1;
        return iQuarter >= statsQuarter;
      }
      return false;
    });

    return visibleMembers.map(member => {
      const memberCases = cases.filter(c => c.assignedMemberId === member.id);
      const delayed = memberCases.filter(c => c.currentStatus !== CaseStatus.Finished);
      const finished = memberCases.filter(c => c.currentStatus === CaseStatus.Finished);

      return {
        memberId: member.id, 
        memberName: member.name, 
        rank: member.rank, 
        joinDate: member.joinDate,
        delayedCount: delayed.length,
        finishedCount: finished.length,
        reasons: {
          investigation: delayed.filter(c => c.currentStatus === CaseStatus.UnderInvestigation).length,
          claim: delayed.filter(c => c.currentStatus === CaseStatus.ClaimBranch).length,
          techOffice: delayed.filter(c => c.currentStatus === CaseStatus.TechnicalOffice).length,
          deferred: delayed.filter(c => c.category === CaseCategory.Deferred).length,
          headOffice: delayed.filter(c => c.currentStatus === CaseStatus.HeadOffice).length,
          disciplinary: delayed.filter(c => c.currentStatus === CaseStatus.DisciplinaryCommittees).length,
          requirement: delayed.filter(c => c.currentStatus === CaseStatus.Requirement).length,
          spatial: delayed.filter(c => c.currentStatus === CaseStatus.SpatialVariables).length
        }
      } as QuarterlyStatsRow;
    });
  }, [members, cases, statsYear, statsQuarter]);

  // Handlers
  const handleAddMember = () => {
    if (!newMember.name) return alert('برجاء إدخال اسم العضو');
    const member: Member = {
      id: Math.random().toString(36).substr(2, 9),
      name: newMember.name,
      rank: newMember.rank as Rank,
      joinDate: newMember.joinDate as string,
      isActive: newMember.isActive ?? true,
      inactiveDate: !(newMember.isActive ?? true) ? new Date().toISOString().split('T')[0] : undefined
    };
    setMembers([...members, member]);
    setIsMemberModalOpen(false);
    setNewMember({ name: '', rank: Rank.Maawan, joinDate: new Date().toISOString().split('T')[0], isActive: true });
  };

  const handleToggleMemberStatus = (id: string) => {
    setMembers(members.map(m => {
      if (m.id === id) {
        const newStatus = !m.isActive;
        return {
          ...m,
          isActive: newStatus,
          inactiveDate: !newStatus ? new Date().toISOString().split('T')[0] : undefined
        };
      }
      return m;
    }));
  };

  const handleAddCase = () => {
    if (!newCase.assignedMemberId) return alert('يجب اختيار عضو النيابة');
    const isDuplicate = cases.some(c => c.number === newCase.number && c.year === newCase.year && c.category === newCase.category);
    if (isDuplicate) return alert("رقم القضية مستخدم مسبقًا لهذه السنة");

    const c: Case = {
      id: Math.random().toString(36).substr(2, 9),
      number: newCase.number || 1, 
      year: newCase.year || new Date().getFullYear(), 
      registrationDate: new Date().toISOString().split('T')[0],
      violationType: ViolationType.Administrative,
      category: newCase.category as CaseCategory,
      assignedMemberId: newCase.assignedMemberId as string,
      currentStatus: CaseStatus.UnderInvestigation, 
      isSpatialVariables: newCase.isSpatialVariables || false, 
      sector: newCase.sector as CaseSector || CaseSector.Other,
      isRequirementFromOther: newCase.category === CaseCategory.Requirement,
      isDeferred: newCase.category === CaseCategory.Deferred
    };
    setCases([c, ...cases]);
    setIsCaseModalOpen(false);
  };

  const handleAddMovement = () => {
    if (!selectedCaseForMovement) return;
    const targetStatus = newMovement.toStatus as CaseStatus;
    if (targetStatus === CaseStatus.Finished) {
      setSurveyCaseId(selectedCaseForMovement);
      setIsSurveyModalOpen(true);
      return;
    }
    const target = cases.find(c => c.id === selectedCaseForMovement)!;
    const m: CaseMovement = { 
      id: Math.random().toString(36).substr(2, 9), 
      caseId: selectedCaseForMovement, 
      date: newMovement.date!, 
      fromStatus: target.currentStatus, 
      toStatus: targetStatus,
      notes: newMovement.notes
    };
    setMovements([m, ...movements]);
    setCases(cases.map(c => c.id === selectedCaseForMovement ? { ...c, currentStatus: targetStatus, centralAdminUnit: targetStatus === CaseStatus.CentralAdmin ? newMovement.centralAdminUnit : c.centralAdminUnit } : c));
    setSelectedCaseForMovement(null);
  };

  const handleCompleteSurvey = () => {
    if (!surveyCaseId) return;
    const target = cases.find(c => c.id === surveyCaseId)!;
    const m: CaseMovement = { 
      id: Math.random().toString(36).substr(2, 9), 
      caseId: surveyCaseId, 
      date: new Date().toISOString().split('T')[0], 
      fromStatus: target.currentStatus, 
      toStatus: CaseStatus.Finished,
      notes: 'إقفال القضية بعد التحقيق'
    };
    
    const pounds = surveyData.financialDamagePounds || 0;
    const milliemes = surveyData.financialDamageMilliemes || 0;
    const totalValue = pounds + (milliemes / 1000);

    setMovements([m, ...movements]);
    setCases(cases.map(c => c.id === surveyCaseId ? { 
      ...c, 
      currentStatus: CaseStatus.Finished, 
      ...surveyData,
      actualFinancialDamageValue: totalValue 
    } : c));
    
    setIsSurveyModalOpen(false);
    setSelectedCaseForMovement(null);
    setSurveyData(initialSurveyData);
  };

  const handleConfirmReopen = () => {
    if (!reopenCaseId || !reopenReason.trim()) return alert('يجب ذكر سبب إعادة الفتح');
    const target = cases.find(c => c.id === reopenCaseId)!;
    const m: CaseMovement = { 
      id: Math.random().toString(36).substr(2, 9), 
      caseId: reopenCaseId, 
      date: new Date().toISOString().split('T')[0], 
      fromStatus: target.currentStatus, 
      toStatus: CaseStatus.UnderInvestigation,
      notes: `إعادة فتح القضية: ${reopenReason}`
    };
    setMovements([m, ...movements]);
    setCases(cases.map(c => c.id === reopenCaseId ? { ...c, currentStatus: CaseStatus.UnderInvestigation } : c));
    setIsReopenModalOpen(false);
    setReopenCaseId(null);
    setReopenReason('');
  };

  const handleDeleteCase = (id: string) => {
    if (window.confirm('هل أنت متأكد من حذف هذه القضية نهائياً من السجلات؟')) {
      setCases(cases.filter(c => c.id !== id));
      setMovements(movements.filter(m => m.caseId !== id));
    }
  };

  const handleReassignCase = () => {
    if (!selectedCaseForAction || !reassignTargetMember) {
      alert('يجب اختيار عضو النيابة الجديد لإتمام عملية التوزيع');
      return;
    }
    
    const targetCase = cases.find(c => c.id === selectedCaseForAction);
    if (!targetCase) return;

    const oldMember = members.find(m => m.id === targetCase.assignedMemberId);
    const newMember = members.find(m => m.id === reassignTargetMember);

    const distributionMovement: CaseMovement = { 
      id: Math.random().toString(36).substr(2, 9), 
      caseId: selectedCaseForAction, 
      date: new Date().toISOString().split('T')[0], 
      fromStatus: targetCase.currentStatus, 
      toStatus: targetCase.currentStatus,
      notes: `إعادة توزيع القضية: تم نقل الملف من السيد الأستاذ/ ${oldMember?.name || 'سابق'} إلى السيد الأستاذ/ ${newMember?.name || 'جديد'}`
    };

    setMovements([distributionMovement, ...movements]);
    setCases(cases.map(c => c.id === selectedCaseForAction ? { ...c, assignedMemberId: reassignTargetMember } : c));
    
    setIsReassignModalOpen(false);
    setSelectedCaseForAction(null);
    setReassignTargetMember('');
    alert('تمت عملية إعادة التوزيع وتحديث السجلات بنجاح');
  };

  if (!currentUser) return <LoginForm onLogin={(u) => { setCurrentUser(u); sessionStorage.setItem('apms_session', JSON.stringify(u)); }} users={users} />;

  const currentActingCase = cases.find(c => c.id === selectedCaseForAction);

  return (
    <div className="min-h-screen bg-gray-50 flex font-['Cairo'] relative" dir="rtl">
      <Sidebar 
        activeTab={activeTab} 
        setActiveTab={setActiveTab} 
        currentUser={currentUser} 
        onLogout={() => { setCurrentUser(null); sessionStorage.removeItem('apms_session'); }} 
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
      />

      <main className="flex-1 lg:mr-64 p-4 md:p-8 overflow-y-auto">
        <div className="lg:hidden flex justify-between items-center mb-6 bg-white p-4 rounded-2xl shadow-sm border border-slate-100">
           <div className="flex items-center gap-3">
             <Scale className="text-amber-500" size={28} />
             <span className="font-black text-slate-800">النيابة الإدارية</span>
           </div>
           <button onClick={() => setIsSidebarOpen(true)} className="p-2 bg-slate-900 text-white rounded-xl shadow-lg">
             <Menu size={24} />
           </button>
        </div>

        {activeTab === 'dashboard' && (
          <div className="space-y-8 animate-in fade-in duration-500">
             <div className="flex flex-col md:flex-row md:justify-between md:items-end gap-4">
              <div>
                <h1 className="text-2xl md:text-3xl font-black text-slate-800">مرحباً، {currentUser.fullName}</h1>
                <p className="text-slate-500 font-bold mt-1 opacity-75">{niyabaName}</p>
              </div>
              <div className="bg-white px-5 py-2 rounded-2xl shadow-sm border flex items-center gap-3 w-fit">
                <Clock className="text-amber-500" size={20}/>
                <span className="font-black text-slate-700">{new Date().toLocaleDateString('ar-EG', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</span>
              </div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[ 
                { label: 'قضايا السجل', val: cases.length, color: 'blue', icon: CaseIcon }, 
                { label: 'قضايا منتهية', val: cases.filter(c => c.currentStatus === CaseStatus.Finished).length, color: 'emerald', icon: CheckCircle2 }, 
                { label: 'قيد التحقيق', val: cases.filter(c => c.currentStatus === CaseStatus.UnderInvestigation).length, color: 'amber', icon: Clock }, 
                { label: 'أعضاء النيابة', val: members.filter(m => m.isActive).length, color: 'indigo', icon: UserIcon } 
              ].map((stat, i) => (
                <div key={i} className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col items-center text-center group hover:border-slate-400 transition-all">
                  <div className={`p-4 bg-${stat.color}-50 text-${stat.color}-600 rounded-2xl mb-4`}><stat.icon size={32}/></div>
                  <h4 className="text-slate-400 font-bold text-xs">{stat.label}</h4>
                  <p className="text-3xl font-black text-slate-800 mt-2">{stat.val}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === 'cases' && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-black flex items-center gap-3"><CaseIcon className="text-blue-600"/> إدارة ملفات القضايا</h2>
              <button onClick={() => setIsCaseModalOpen(true)} className="w-full sm:w-auto bg-blue-600 text-white px-8 py-3 rounded-2xl font-black shadow-xl hover:bg-blue-700 transition-all flex justify-center items-center gap-2 active:scale-95"><Plus/> قيد قضية جديدة</button>
            </div>

            <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-100 flex flex-col md:flex-row gap-4 items-center animate-in fade-in duration-500">
              <div className="flex-1 w-full relative">
                <Search className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="number" 
                  placeholder="ابحث برقم القضية..." 
                  className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-black outline-none transition-all shadow-inner"
                  value={casesSearchNum}
                  onChange={(e) => setCasesSearchNum(e.target.value)}
                />
              </div>
              <div className="w-full md:w-48 relative">
                <CalendarDays className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400" size={20} />
                <input 
                  type="number" 
                  placeholder="سنة القيد" 
                  className="w-full pr-12 pl-4 py-3.5 bg-slate-50 border-2 border-transparent focus:border-blue-500 rounded-2xl font-black outline-none transition-all shadow-inner"
                  value={casesSearchYear}
                  onChange={(e) => setCasesSearchYear(e.target.value)}
                />
              </div>
              {(casesSearchNum || casesSearchYear) && (
                <button 
                  onClick={() => { setCasesSearchNum(''); setCasesSearchYear(''); }}
                  className="text-red-500 font-bold px-4 py-2 hover:bg-red-50 rounded-xl transition-colors flex items-center gap-2"
                >
                  <XCircle size={18}/> مسح البحث
                </button>
              )}
            </div>

            <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-right border-collapse min-w-[800px]">
                  <thead className="bg-slate-50 border-b font-bold text-slate-500">
                    <tr><th className="p-5">رقم القضية</th><th className="p-5">التصنيف</th><th className="p-5">عضو النيابة</th><th className="p-5 text-center">الحالة</th><th className="p-5 text-left">الإجراءات</th></tr>
                  </thead>
                  <tbody className="divide-y">
                    {filteredCaseManagementList.length > 0 ? filteredCaseManagementList.map(c => (
                      <tr key={c.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="p-5">
                          <div className="flex items-center gap-2">
                            {c.isSpatialVariables && <Map className="text-amber-500" size={16} title="متغيرات مكانية" />}
                            <span className="font-black text-slate-800">{c.number} / {c.year}</span>
                          </div>
                        </td>
                        <td className="p-5 text-xs font-bold text-blue-600">{c.category}</td>
                        <td className="p-5 font-bold text-slate-600">{members.find(m => m.id === c.assignedMemberId)?.name}</td>
                        <td className="p-5 text-center">
                          <span className={`px-3 py-1 rounded-full text-[10px] font-black ${c.currentStatus === CaseStatus.Finished ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                            {c.currentStatus}
                          </span>
                        </td>
                        <td className="p-5 text-left">
                          <div className="flex gap-3">
                            {c.currentStatus !== CaseStatus.Finished ? (
                              <>
                                <button onClick={() => setSelectedCaseForMovement(c.id)} className="text-indigo-600 font-black text-xs flex items-center gap-1 hover:underline"><ArrowLeftRight size={14}/> حركة</button>
                                <button onClick={() => { setSelectedCaseForAction(c.id); setIsReassignModalOpen(true); }} className="text-amber-600 font-black text-xs flex items-center gap-1 hover:underline"><RefreshCcw size={14}/> توزيع</button>
                              </>
                            ) : (
                              <button onClick={() => { setReopenCaseId(c.id); setIsReopenModalOpen(true); }} className="text-red-600 font-black text-xs flex items-center gap-1 hover:underline"><RefreshCcw size={14}/> إعادة فتح</button>
                            )}
                            <button onClick={() => handleDeleteCase(c.id)} className="text-slate-300 hover:text-red-500 transition-colors"><Trash2 size={16}/></button>
                          </div>
                        </td>
                      </tr>
                    )) : (
                      <tr>
                        <td colSpan={5} className="p-20 text-center">
                          <div className="flex flex-col items-center gap-4">
                            <Search size={48} className="text-slate-200" />
                            <p className="text-slate-400 font-black text-xl">لم يتم العثور على أي قضايا مطابقة للبحث</p>
                          </div>
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {activeTab === 'members' && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <h2 className="text-2xl font-black flex items-center gap-3"><UserIcon className="text-indigo-600"/> أعضاء النيابة</h2>
              <button onClick={() => setIsMemberModalOpen(true)} className="w-full sm:w-auto bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black shadow-xl hover:bg-indigo-700 transition-all flex justify-center items-center gap-2"><UserPlus/> إضافة عضو جديد</button>
            </div>
            
            <div className="bg-white p-6 rounded-3xl shadow-sm border flex flex-col md:flex-row gap-4 items-center">
              <div className="relative flex-1 w-full">
                <Search className="absolute right-3 top-3.5 text-slate-400" size={20} />
                <input 
                  type="text" 
                  placeholder="بحث باسم عضو النيابة..." 
                  className="w-full pr-12 pl-4 py-3 bg-slate-50 border rounded-2xl font-bold" 
                  value={searchMemberName} 
                  onChange={e => setSearchMemberName(e.target.value)} 
                />
              </div>
              <button onClick={() => {
                const target = members.find(m => m.name.includes(searchMemberName));
                if (target) {
                  setActiveMemberFile(target);
                  setMemberCasesFilter('pending');
                } else alert('لم يتم العثور على العضو');
              }} className="w-full md:w-auto bg-slate-900 text-white px-10 py-3.5 rounded-2xl font-black shadow-lg">استطلاع العضو</button>
            </div>

            {activeMemberFile && (
              <div className="bg-indigo-50 p-8 rounded-[32px] border-2 border-indigo-100 animate-in zoom-in-95 space-y-6">
                <div className="flex justify-between items-start">
                  <div className="flex items-center gap-5">
                    <div className="p-5 bg-indigo-600 text-white rounded-[24px] shadow-lg shadow-indigo-200">
                      <UserCircle size={40}/>
                    </div>
                    <div>
                      <h3 className="text-3xl font-black text-indigo-900">{activeMemberFile.name}</h3>
                      <p className="text-lg font-bold text-indigo-600/70">{activeMemberFile.rank}</p>
                      <div className="flex items-center gap-4 mt-2">
                        <span className="text-xs font-black bg-white px-3 py-1 rounded-lg border border-indigo-100 text-slate-500 flex items-center gap-1">
                          <CalendarDays size={14}/> تاريخ الالتحاق: {activeMemberFile.joinDate}
                        </span>
                        <span className={`text-xs font-black px-3 py-1 rounded-lg ${activeMemberFile.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                          {activeMemberFile.isActive ? 'نشط حالياً' : `غير نشط منذ ${activeMemberFile.inactiveDate}`}
                        </span>
                      </div>
                    </div>
                  </div>
                  <button onClick={() => setActiveMemberFile(null)} className="text-slate-300 hover:text-red-500 transition-colors"><XCircle size={32}/></button>
                </div>

                <div className="bg-white rounded-[24px] shadow-sm border border-indigo-100 overflow-hidden">
                  <div className="p-4 bg-slate-50 border-b flex justify-between items-center">
                    {/* Fixed: Use CaseIcon instead of Briefcase */}
                    <h4 className="font-black text-slate-700 flex items-center gap-2"><CaseIcon size={18}/> القضايا المسندة للعضو</h4>
                    <div className="flex gap-2">
                      <button onClick={() => setMemberCasesFilter('pending')} className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${memberCasesFilter === 'pending' ? 'bg-indigo-600 text-white' : 'bg-white border text-slate-400'}`}>قيد التحقيق</button>
                      <button onClick={() => setMemberCasesFilter('finished')} className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${memberCasesFilter === 'finished' ? 'bg-indigo-600 text-white' : 'bg-white border text-slate-400'}`}>منتهية</button>
                      <button onClick={() => setMemberCasesFilter('all')} className={`px-4 py-1.5 rounded-xl text-xs font-black transition-all ${memberCasesFilter === 'all' ? 'bg-indigo-600 text-white' : 'bg-white border text-slate-400'}`}>الكل</button>
                    </div>
                  </div>
                  <div className="overflow-x-auto max-h-[400px] overflow-y-auto">
                    <table className="w-full text-right border-collapse">
                      <thead className="bg-slate-50 sticky top-0 font-bold text-slate-500 text-xs">
                        <tr><th className="p-4">رقم القضية</th><th className="p-4">سنة القيد</th><th className="p-4">التصنيف</th><th className="p-4">الحالة</th></tr>
                      </thead>
                      <tbody className="divide-y">
                        {activeMemberCases.length > 0 ? activeMemberCases.map(c => (
                          <tr key={c.id} className="hover:bg-slate-50 transition-colors">
                            <td className="p-4 font-black text-slate-800">{c.number}</td>
                            <td className="p-4 font-bold text-slate-600">{c.year}</td>
                            <td className="p-4 text-xs font-bold text-indigo-600">{c.category}</td>
                            <td className="p-4">
                              <span className={`px-3 py-1 rounded-full text-[10px] font-black ${c.currentStatus === CaseStatus.Finished ? 'bg-emerald-100 text-emerald-700' : 'bg-amber-100 text-amber-700'}`}>
                                {c.currentStatus}
                              </span>
                            </td>
                          </tr>
                        )) : (
                          <tr><td colSpan={4} className="p-10 text-center font-bold text-slate-400 italic">لا توجد قضايا مطابقة للتصفية</td></tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            )}

            <div className="bg-white rounded-3xl shadow-sm border overflow-hidden">
              <table className="w-full text-right border-collapse">
                <thead className="bg-slate-50 border-b font-bold text-slate-500">
                  <tr>
                    <th className="p-5">الاسم</th>
                    <th className="p-5">الدرجة</th>
                    <th className="p-5 text-center">الحالة</th>
                    <th className="p-5 text-center">القضايا المتداولة</th>
                    <th className="p-5 text-left">الإجراءات</th>
                  </tr>
                </thead>
                <tbody className="divide-y">
                  {members.map(m => (
                    <tr key={m.id} className={`hover:bg-slate-50/50 transition-colors ${!m.isActive ? 'bg-slate-50 opacity-70' : ''}`}>
                      <td className="p-5">
                        <span className={`font-black ${m.isActive ? 'text-slate-800' : 'text-slate-400 line-through'}`}>{m.name}</span>
                      </td>
                      <td className="p-5 font-bold text-slate-600">{m.rank}</td>
                      <td className="p-5 text-center">
                        <span className={`px-3 py-1 rounded-full text-[10px] font-black ${m.isActive ? 'bg-emerald-100 text-emerald-700' : 'bg-red-100 text-red-700'}`}>
                          {m.isActive ? 'نشط' : 'غير نشط'}
                        </span>
                      </td>
                      <td className="p-5 text-center">
                        <span className="px-4 py-1 bg-amber-100 text-amber-700 rounded-xl font-black">
                          {cases.filter(c => c.assignedMemberId === m.id && c.currentStatus !== CaseStatus.Finished).length}
                        </span>
                      </td>
                      <td className="p-5 text-left">
                         <button 
                           onClick={() => handleToggleMemberStatus(m.id)}
                           className={`p-2 rounded-xl transition-all ${m.isActive ? 'text-amber-600 hover:bg-amber-50' : 'text-emerald-600 hover:bg-emerald-50'}`}
                           title={m.isActive ? 'إيقاف النشاط' : 'تفعيل العضو'}
                         >
                           {m.isActive ? <ToggleRight size={24}/> : <ToggleLeft size={24}/>}
                         </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* باقي التبويبات الأخرى كما هي... */}
        {activeTab === 'movements' && (
          <div className="space-y-6 animate-in slide-in-from-bottom-4 duration-300">
            <h2 className="text-2xl font-black flex items-center gap-3"><HistoryIcon className="text-indigo-600"/> سجل حركة القضايا</h2>
            <div className="bg-white p-6 rounded-3xl shadow-sm border flex flex-col md:flex-row gap-4 items-center">
              <div className="flex gap-2 w-full md:w-auto flex-1">
                <input type="number" placeholder="رقم القضية..." className="w-full p-3 bg-slate-50 border rounded-2xl font-bold" value={searchCaseNum} onChange={e => setSearchCaseNum(e.target.value)} />
                <input type="number" placeholder="السنة..." className="w-full md:w-32 p-3 bg-slate-50 border rounded-2xl font-bold" value={searchCaseYear} onChange={e => setSearchCaseYear(e.target.value)} />
              </div>
              <button onClick={() => {
                const target = cases.find(c => c.number === parseInt(searchCaseNum) && c.year === parseInt(searchCaseYear));
                if (target) setActiveCaseFile(target);
                else alert('لم يتم العثور على القضية');
              }} className="w-full md:w-auto bg-blue-600 text-white px-10 py-3.5 rounded-2xl font-black shadow-lg">استطلاع التاريخ</button>
            </div>

            {activeCaseFile && (
              <div className="bg-blue-50 p-8 rounded-[32px] border-2 border-blue-100 animate-in zoom-in-95">
                <div className="flex justify-between items-center mb-8">
                  <div className="flex items-center gap-4">
                    <div className="p-4 bg-blue-600 text-white rounded-3xl shadow-lg"><FileText size={28}/></div>
                    <div>
                      <h3 className="text-2xl font-black text-blue-900">سجل القضية {activeCaseFile.number} / {activeCaseFile.year}</h3>
                      <p className="text-sm font-bold text-slate-500">الحالة الحالية: {activeCaseFile.currentStatus}</p>
                    </div>
                  </div>
                  <button onClick={() => setActiveCaseFile(null)} className="text-slate-400 hover:text-red-500 transition-colors"><XCircle size={32}/></button>
                </div>
                <div className="space-y-4">
                  {movements.filter(m => m.caseId === activeCaseFile.id).sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).map(m => (
                    <div key={m.id} className="bg-white p-6 rounded-2xl border-r-8 border-blue-600 shadow-sm flex flex-col sm:flex-row justify-between gap-4">
                      <div>
                        <span className="font-black text-blue-700 text-lg">{m.toStatus}</span>
                        <p className="text-sm text-slate-500 mt-1 font-bold italic">{m.notes || 'تم تسجيل الإجراء آلياً'}</p>
                      </div>
                      <div className="flex flex-col items-end">
                        <span className="text-xs text-slate-400 font-black mb-1">تاريخ الإجراء</span>
                        <div className="bg-slate-100 px-4 py-1 rounded-full font-black text-slate-600">{m.date}</div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'update' && <UpdateProgram />}
        {activeTab === 'stats' && <StatsTable data={monthlyStatsData} month={statsMonth} setMonth={setStatsMonth} year={statsYear} setYear={setStatsYear} niyabaName={niyabaName} />}
        {activeTab === 'quarterly' && <QuarterlyStatsTable data={quarterlyStatsData} quarter={statsQuarter} setQuarter={setStatsQuarter} year={statsYear} setYear={setStatsYear} niyabaName={niyabaName} />}
        {activeTab === 'secondary_stats' && <SecondaryStats cases={cases} movements={movements} currentYear={statsYear} setCurrentYear={setStatsYear} niyabaName={niyabaName} />}
        {activeTab === 'settings' && currentUser.role === UserRole.Admin && <NiyabaSettings niyabaName={niyabaName} onSave={(newName) => setNiyabaName(newName)} />}
        {activeTab === 'users' && currentUser.role === UserRole.Admin && <UserManagement users={users} onAddUser={(u) => setUsers([...users, u])} onDeleteUser={(id) => setUsers(users.filter(u => u.id !== id))} />}
        {activeTab === 'profile' && <ChangePassword currentUser={currentUser} onUpdatePassword={(p) => { setUsers(users.map(u => u.id === currentUser.id ? {...u, password: p} : u)); return true; }} />}
      </main>

      {/* مودال العضو */}
      {isMemberModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95">
            <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
              <h3 className="text-xl font-black">إضافة عضو جديد للهيئة</h3>
              <button onClick={() => setIsMemberModalOpen(false)} className="text-3xl">&times;</button>
            </div>
            <div className="p-8 space-y-5">
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">اسم العضو</label>
                <input type="text" className="w-full p-3 border rounded-xl font-bold focus:border-indigo-500 outline-none" value={newMember.name} onChange={e => setNewMember({...newMember, name: e.target.value})}/>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">الدرجة القضائية</label>
                <select className="w-full p-3 border rounded-xl font-bold" value={newMember.rank} onChange={e => setNewMember({...newMember, rank: e.target.value as Rank})}>
                  {RANKS_LIST.map(r => <option key={r} value={r}>{r}</option>)}
                </select>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">تاريخ الالتحاق بالنيابة</label>
                <input type="date" className="w-full p-3 border rounded-xl font-bold" value={newMember.joinDate} onChange={e => setNewMember({...newMember, joinDate: e.target.value})}/>
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">حالة العضو</label>
                <select className="w-full p-3 border rounded-xl font-bold" value={newMember.isActive ? 'active' : 'inactive'} onChange={e => setNewMember({...newMember, isActive: e.target.value === 'active'})}>
                  <option value="active">نشط</option>
                  <option value="inactive">غير نشط</option>
                </select>
              </div>
              <button onClick={handleAddMember} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black shadow-lg hover:bg-indigo-700 transition-all mt-4">حفظ بيانات العضو</button>
            </div>
          </div>
        </div>
      )}

      {/* مودال القضايا */}
      {isCaseModalOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-xl overflow-hidden animate-in zoom-in-95">
            <div className="p-6 bg-blue-600 text-white flex justify-between items-center">
              <h3 className="text-xl font-black flex items-center gap-3"><CaseIcon/> قيد قضية جديدة</h3>
              <button onClick={() => setIsCaseModalOpen(false)} className="text-3xl">&times;</button>
            </div>
            <div className="p-8 space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 pr-2">رقم القضية</label>
                  <input type="number" className="w-full p-3 border-2 border-slate-100 rounded-xl font-black text-xl shadow-inner focus:border-blue-500 outline-none" value={newCase.number} onChange={e => setNewCase({...newCase, number: parseInt(e.target.value)})}/>
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 pr-2">سنة القيد</label>
                  <select className="w-full p-3 border-2 border-slate-100 rounded-xl font-bold focus:border-blue-500 outline-none" value={newCase.year} onChange={e => setNewCase({...newCase, year: parseInt(e.target.value)})}>
                    {YEARS.map(y => <option key={y} value={y}>{y}</option>)}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">تصنيف القضية</label>
                <select className="w-full p-3 border-2 border-slate-100 rounded-xl font-bold bg-blue-50/50" value={newCase.category} onChange={e => setNewCase({...newCase, category: e.target.value as CaseCategory})}>
                  {Object.values(CaseCategory).map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-1">
                  <label className="text-xs font-black text-slate-500 pr-2">القطاع</label>
                  <select className="w-full p-3 border-2 border-slate-100 rounded-xl font-bold" value={newCase.sector} onChange={e => setNewCase({...newCase, sector: e.target.value as CaseSector})}>
                    {Object.values(CaseSector).map(s => <option key={s} value={s}>{s}</option>)}
                  </select>
                </div>
                <div className="flex items-center gap-3 bg-slate-50 p-3 rounded-xl border border-slate-200 mt-5">
                   <input type="checkbox" id="spatial" className="w-6 h-6 accent-blue-600" checked={newCase.isSpatialVariables} onChange={e => setNewCase({...newCase, isSpatialVariables: e.target.checked})} />
                   <label htmlFor="spatial" className="text-sm font-black text-slate-600 cursor-pointer">متغيرات مكانية</label>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">عضو النيابة المحقق</label>
                <select className="w-full p-3 border-2 border-slate-100 rounded-xl font-bold" value={newCase.assignedMemberId} onChange={e => setNewCase({...newCase, assignedMemberId: e.target.value})}>
                  <option value="">اختر عضو النيابة...</option>
                  {members.filter(m => m.isActive).map(m => <option key={m.id} value={m.id}>{m.name}</option>)}
                </select>
              </div>

              <button onClick={handleAddCase} className="w-full bg-blue-600 text-white py-5 rounded-[24px] font-black text-xl shadow-xl hover:bg-blue-700 transition-all flex justify-center items-center gap-3">
                <Save size={24}/> حفظ القيد الرسمي
              </button>
            </div>
          </div>
        </div>
      )}

      {/* مودال التوزيع */}
      {isReassignModalOpen && (
        <div className="fixed inset-0 bg-slate-900/70 backdrop-blur-sm flex items-center justify-center z-[150] p-4">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="p-8 bg-amber-600 text-white flex justify-between items-center">
              <div>
                <h3 className="text-2xl font-black flex items-center gap-3"><RefreshCcw/> إعادة توزيع الملف</h3>
                <p className="text-xs text-amber-100 mt-1">توزيع القضية رقم {currentActingCase?.number} / {currentActingCase?.year}</p>
              </div>
              <button onClick={() => { setIsReassignModalOpen(false); setSelectedCaseForAction(null); }} className="text-4xl hover:text-amber-200 transition-colors">&times;</button>
            </div>
            <div className="p-10 space-y-8">
              <div className="bg-amber-50 p-5 rounded-2xl border border-amber-100 flex gap-4 text-amber-900 shadow-inner">
                <AlertCircle className="shrink-0 text-amber-600" size={28} />
                <p className="text-sm font-bold leading-relaxed">تنبيه: سيتم نقل كافة صلاحيات التحقيق في هذه القضية إلى العضو الجديد المختار، وسيتم تسجيل هذا الإجراء في سجل تاريخ القضية.</p>
              </div>
              <div className="space-y-3">
                <label className="text-sm font-black text-slate-700 pr-2">اختيار عضو النيابة الجديد (المحال إليه)</label>
                <select 
                  className="w-full p-5 border-2 border-slate-100 rounded-2xl font-black text-lg bg-slate-50 focus:border-amber-500 focus:bg-white outline-none transition-all shadow-sm" 
                  value={reassignTargetMember} 
                  onChange={e => setReassignTargetMember(e.target.value)}
                >
                  <option value="">-- اختر عضو النيابة من القائمة --</option>
                  {members
                    .filter(m => m.isActive && m.id !== currentActingCase?.assignedMemberId)
                    .map(m => <option key={m.id} value={m.id}>{m.name} — {m.rank}</option>)
                  }
                </select>
                {members.filter(m => m.isActive).length === 1 && (
                  <p className="text-xs text-red-500 font-bold pr-2 italic">لا يوجد أعضاء نشطون آخرون حالياً لتوزيع القضية عليهم</p>
                )}
              </div>
              <button 
                onClick={handleReassignCase} 
                className="w-full bg-slate-900 text-white py-6 rounded-[28px] font-black text-xl shadow-2xl hover:bg-black transition-all flex justify-center items-center gap-4 active:scale-95"
              >
                <CheckCircle2 size={28} /> تثبيت التوزيع بالسجل
              </button>
            </div>
          </div>
        </div>
      )}

      {/* مودال الحركة */}
      {selectedCaseForMovement && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-[32px] shadow-2xl w-full max-w-md overflow-hidden">
            <div className="p-6 bg-indigo-600 text-white flex justify-between items-center">
              <h3 className="text-xl font-black">تسجيل حركة قضائية</h3>
              <button onClick={() => setSelectedCaseForMovement(null)} className="text-3xl">&times;</button>
            </div>
            <div className="p-8 space-y-4">
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">إلى حالة</label>
                <select className="w-full p-3 border rounded-xl font-bold" value={newMovement.toStatus} onChange={e => setNewMovement({...newMovement, toStatus: e.target.value as CaseStatus})}>
                  {Object.values(CaseStatus).map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </div>
              
              {newMovement.toStatus === CaseStatus.CentralAdmin && (
                <div className="space-y-1 animate-in fade-in">
                  <label className="text-xs font-black text-slate-500 pr-2">تحديد الإدارة المركزية</label>
                  <select className="w-full p-3 border rounded-xl font-bold" value={newMovement.centralAdminUnit} onChange={e => setNewMovement({...newMovement, centralAdminUnit: e.target.value as CentralAdminUnit})}>
                    {Object.values(CentralAdminUnit).map(u => <option key={u} value={u}>{u}</option>)}
                  </select>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">تاريخ الإجراء</label>
                <input type="date" className="w-full p-3 border rounded-xl font-bold" value={newMovement.date} onChange={e => setNewMovement({...newMovement, date: e.target.value})} />
              </div>
              <div className="space-y-1">
                <label className="text-xs font-black text-slate-500 pr-2">ملاحظات الإجراء</label>
                <textarea className="w-full p-3 border rounded-xl font-bold h-20" placeholder="ادخل ملاحظات إضافية..." value={newMovement.notes} onChange={e => setNewMovement({...newMovement, notes: e.target.value})}></textarea>
              </div>
              <button onClick={handleAddMovement} className="w-full bg-indigo-600 text-white py-4 rounded-xl font-black shadow-lg">حفظ الحركة بالسجل</button>
            </div>
          </div>
        </div>
      )}

      {/* مودال الاستبيان */}
      {isSurveyModalOpen && (
        <div className="fixed inset-0 bg-slate-900/95 backdrop-blur-md flex items-center justify-center z-[150] p-4 md:p-10">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-5xl max-h-[95vh] overflow-y-auto animate-in slide-in-from-bottom-10">
            <div className="p-8 bg-slate-900 text-white flex justify-between items-center sticky top-0 z-20">
              <div>
                <h3 className="text-2xl font-black text-amber-500">استبيان إقفال القضية النهائي</h3>
                <p className="text-xs text-slate-400 mt-1">يجب استيفاء كافة البيانات بدقة لضمان صحة الإحصائية</p>
              </div>
              <button onClick={() => setIsSurveyModalOpen(false)} className="text-4xl hover:text-amber-500">&times;</button>
            </div>
            
            <div className="p-10 space-y-12">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-4">
                  <h4 className="font-black text-slate-800 border-r-4 border-amber-500 pr-3">التصرف النهائي</h4>
                  <select className="w-full p-4 border rounded-2xl font-bold bg-slate-50" value={surveyData.finalDisposition} onChange={e => setSurveyData({...surveyData, finalDisposition: e.target.value as FinalDisposition})}>
                    {FINAL_DISPOSITIONS.map(d => <option key={d} value={d}>{d}</option>)}
                  </select>
                </div>
                
                {surveyData.finalDisposition === FinalDisposition.Preservation && (
                  <div className="space-y-4 animate-in fade-in">
                    <h4 className="font-black text-slate-800 border-r-4 border-blue-500 pr-3">سبب الحفظ</h4>
                    <select className="w-full p-4 border-2 border-blue-100 rounded-2xl font-bold bg-blue-50/50" value={surveyData.preservationReason} onChange={e => setSurveyData({...surveyData, preservationReason: e.target.value as PreservationReason})}>
                      {PRESERVATION_REASONS.map(r => <option key={r} value={r}>{r}</option>)}
                    </select>
                  </div>
                )}
              </div>

              <div className="bg-red-50 p-8 rounded-[32px] border-2 border-red-100 space-y-6">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                  <div className="flex items-center gap-4">
                    <div className="p-3 bg-red-600 text-white rounded-2xl shadow-lg"><ShieldAlert size={28}/></div>
                    <div>
                      <h4 className="text-xl font-black text-red-900">بيان الضرر المالي</h4>
                      <p className="text-sm font-bold text-red-600">هل ترتب على المخالفة ضرر مالي للدولة؟</p>
                    </div>
                  </div>
                  <div className="flex bg-white p-1 rounded-2xl border border-red-200">
                    <button onClick={() => setSurveyData({...surveyData, hasActualFinancialDamage: true})} className={`px-10 py-3 rounded-xl font-black transition-all ${surveyData.hasActualFinancialDamage ? 'bg-red-600 text-white shadow-md' : 'text-red-400'}`}>نعم</button>
                    <button onClick={() => setSurveyData({...surveyData, hasActualFinancialDamage: false})} className={`px-10 py-3 rounded-xl font-black transition-all ${!surveyData.hasActualFinancialDamage ? 'bg-slate-900 text-white shadow-md' : 'text-slate-400'}`}>لا</button>
                  </div>
                </div>

                {surveyData.hasActualFinancialDamage && (
                  <div className="grid grid-cols-2 gap-6 animate-in slide-in-from-top-4">
                    <div className="space-y-2">
                      <label className="text-xs font-black text-red-900 pr-2">المبلغ بالجنيه</label>
                      <input type="number" className="w-full p-4 border-2 border-white rounded-2xl font-black text-2xl text-red-700 shadow-inner" placeholder="0" value={surveyData.financialDamagePounds} onChange={e => setSurveyData({...surveyData, financialDamagePounds: parseInt(e.target.value) || 0})}/>
                    </div>
                    <div className="space-y-2">
                      <label className="text-xs font-black text-red-900 pr-2">المبلغ بالمليم</label>
                      <input type="number" max="999" className="w-full p-4 border-2 border-white rounded-2xl font-black text-2xl text-red-700 shadow-inner" placeholder="000" value={surveyData.financialDamageMilliemes} onChange={e => setSurveyData({...surveyData, financialDamageMilliemes: parseInt(e.target.value) || 0})}/>
                    </div>
                  </div>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="space-y-6">
                  <h4 className="text-xl font-black text-slate-800 border-r-4 border-indigo-600 pr-3">نوع المخالفة المرتكبة</h4>
                  <div className="grid grid-cols-2 gap-4">
                    <button onClick={() => setViolationCategory('admin')} className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${violationCategory === 'admin' ? 'bg-indigo-50 border-indigo-600 ring-2 ring-indigo-100' : 'bg-white opacity-60 border-slate-100'}`}>
                      <ShieldCheck className={violationCategory === 'admin' ? 'text-indigo-600' : 'text-slate-300'} size={32} />
                      <span className="font-black text-sm">إدارية</span>
                    </button>
                    <button onClick={() => setViolationCategory('financial')} className={`p-6 rounded-3xl border-2 flex flex-col items-center gap-2 transition-all ${violationCategory === 'financial' ? 'bg-emerald-50 border-emerald-600 ring-2 ring-emerald-100' : 'bg-white opacity-60 border-slate-100'}`}>
                      <Coins className={violationCategory === 'financial' ? 'text-emerald-600' : 'text-slate-300'} size={32} />
                      <span className="font-black text-sm">مالية</span>
                    </button>
                  </div>
                  <div className="mt-4">
                    <select className="w-full p-4 border-2 border-slate-100 rounded-2xl font-bold bg-slate-50 focus:border-indigo-500 outline-none" value={violationCategory === 'admin' ? surveyData.adminViolationDetail : surveyData.financialViolationDetail} onChange={e => setSurveyData(violationCategory === 'admin' ? {...surveyData, adminViolationDetail: e.target.value as AdminViolationDetail} : {...surveyData, financialViolationDetail: e.target.value as FinancialViolationDetail})}>
                      {violationCategory === 'admin' ? Object.values(AdminViolationDetail).map(v => <option key={v} value={v}>{v}</option>) : Object.values(FinancialViolationDetail).map(v => <option key={v} value={v}>{v}</option>)}
                    </select>
                  </div>
                </div>

                <div className="space-y-6">
                  <h4 className="text-xl font-black text-slate-800 border-r-4 border-slate-900 pr-3">مصادر البلاغ والشكوى</h4>
                  <div className="grid grid-cols-2 gap-3 bg-slate-50 p-6 rounded-[32px] border border-slate-100">
                    {[
                      { key: 'isFromPublicProsecution', label: 'النيابة العامة' },
                      { key: 'isFromCAO', label: 'الجهاز المركزي' },
                      { key: 'isFromAdminControl', label: 'الرقابة الإدارية' },
                      { key: 'isCitizenEmployeeComplaint', label: 'شكوى مواطن/موظف' },
                      { key: 'isReportedToPublicProsecution', label: 'أرسل للنيابة العامة' },
                      { key: 'isWarehouseViolation', label: 'مخالفات مخازن' },
                      { key: 'isRealEstateTaxViolation', label: 'ضرائب عقارية' },
                      { key: 'isTendersViolation', label: 'مناقصات ومزايدات' }
                    ].map(src => (
                      <label key={src.key} className="flex items-center gap-3 p-2 hover:bg-white rounded-xl cursor-pointer transition-colors group">
                        <input type="checkbox" className="w-5 h-5 accent-slate-900" checked={(surveyData as any)[src.key]} onChange={e => setSurveyData({...surveyData, [src.key]: e.target.checked})} />
                        <span className="text-[11px] font-bold text-slate-600 group-hover:text-black">{src.label}</span>
                      </label>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-10 border-t bg-slate-50 flex flex-col sm:flex-row justify-end gap-4 sticky bottom-0 z-20 rounded-b-[40px]">
                <button onClick={() => setIsSurveyModalOpen(false)} className="px-10 py-4 font-black text-slate-400 hover:text-red-500 transition-colors order-2 sm:order-1">إلغاء وإبقاء القضية مفتوحة</button>
                <button onClick={handleCompleteSurvey} className="w-full sm:w-auto bg-slate-900 text-white px-16 py-5 rounded-[24px] font-black shadow-2xl flex justify-center items-center gap-4 order-1 sm:order-2 hover:bg-black transition-all">
                  <Save size={24} /> حفظ بيانات التصرف النهائي
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* مودال الفتح */}
      {isReopenModalOpen && (
        <div className="fixed inset-0 bg-slate-900/90 backdrop-blur-md flex items-center justify-center z-[200] p-4">
          <div className="bg-white rounded-[40px] shadow-2xl w-full max-w-lg overflow-hidden animate-in zoom-in-95">
            <div className="p-8 bg-red-600 text-white flex justify-between items-center">
              <h3 className="text-2xl font-black flex items-center gap-3"><RefreshCcw/> إعادة فتح القضية</h3>
              <button onClick={() => setIsReopenModalOpen(false)} className="text-4xl">&times;</button>
            </div>
            <div className="p-10 space-y-6">
              <div className="bg-red-50 p-4 rounded-2xl border border-red-100 flex gap-3 text-red-800">
                <AlertCircle className="shrink-0" />
                <p className="text-xs font-bold leading-relaxed">تنبيه: سيتم تحويل حالة القضية من "منتهي" إلى "قيد التحقيق" مرة أخرى، وسيتم مسح بيانات التصرف النهائي السابقة.</p>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-black text-slate-700">سبب إعادة الفتح</label>
                <textarea 
                  className="w-full p-4 border-2 border-slate-100 rounded-2xl font-bold bg-slate-50 focus:border-red-500 outline-none h-32" 
                  placeholder="مثال: ظهور أدلة جديدة أو قرار من المكتب الفني..."
                  value={reopenReason}
                  onChange={e => setReopenReason(e.target.value)}
                ></textarea>
              </div>
              <button onClick={handleConfirmReopen} className="w-full bg-slate-900 text-white py-5 rounded-[24px] font-black shadow-xl hover:bg-black transition-all">تأكيد إعادة فتح الملف</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;
