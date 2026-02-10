
export enum Rank {
  Maawan = 'معاون نيابة',
  Mosaad = 'مساعد نيابة',
  Wakil = 'وكيل نيابة',
  WakilMomtaz = 'وكيل نيابة من الفئة الممتازة',
  RaisB = 'رئيس نيابة (ب)',
  RaisA = 'رئيس نيابة (أ)',
  WakilAam = 'وكيل عام',
  WakilAamAwal = 'وكيل عام أول',
  NaebRais = 'نائب رئيس هيئة'
}

export enum ViolationType {
  Financial = 'مخالفة مالية',
  Administrative = 'مخالفة إدارية',
  CarViolation = 'مخالفة سيارات',
  Complaint = 'شكوى'
}

export enum CaseCategory {
  Normal = 'قضية عادية',
  Deferred = 'إرجاء بت',
  Requirement = 'استيفاء من نيابة أخرى'
}

export enum CaseStatus {
  UnderInvestigation = 'متداول بالتحقيق داخل النيابة',
  TechnicalOffice = 'مكتب فني',
  ClaimBranch = 'فرع دعوى',
  Disciplinary_TechOffice = 'لجان تأديب مكتب فني',
  Disciplinary_ClaimBranch = 'لجان تأديب فرع دعوى',
  DisciplinaryCommittees = 'لجان تأديب',
  HeadOffice = 'مكتب رئيس الهيئة',
  Disciplinary_HeadOffice = 'لجان تأديب مكتب فني رئيس الهيئة',
  Requirement = 'باستيفاء في نيابات خارجية',
  SpatialVariables = 'إدارة متغيرات مكانية',
  CentralAdmin = 'إدارات مركزية',
  Court = 'محكمة تأديبية',
  Finished = 'منتهي'
}

export enum FinalDisposition {
  Preservation = 'حفظ',
  AdminPenalty = 'جزاء إداري',
  Court = 'محاكمة تأديبية',
  Incompetence = 'عدم اختصاص',
  SpatialIncompetence = 'عدم اختصاص مكاني',
  JurisdictionalIncompetence = 'عدم اختصاص ولائي',
  Merger = 'ضم',
  Deferred = 'إرجاء بت',
  CancelDeferred = 'إلغاء بت',
  Other = 'أخرى'
}

export enum PreservationReason {
  NotValid = 'عدم الصحة',
  NoViolation = 'عدم المخالفة',
  InsufficientEvidence = 'عدم كفاية الأدلة',
  UnknownActor = 'عدم معرفة الفاعل',
  StatuteOfLimitations = 'انقضاء الدعوى التأديبية بمضي المدة',
  ExpirationByDeath = 'وفاة المتهم (انقضاء الدعوى بالوفاة)',
  PreviousJudgment = 'سابقة الفصل فيها',
  ServiceTermination = 'ترك الخدمة (عدم جواز إقامة الدعوى)',
  NoRequest = 'عدم تقديم طلب من السلطة المختصة',
  NoResponsibility = 'امتناع المسؤولية',
  NoPunishment = 'امتناع العقاب',
  Other = 'أسباب أخرى'
}

export enum CriminalType {
  None = 'لا يوجد',
  Embezzlement = 'الاختلاس',
  Misappropriation = 'الاستيلاء على المال العام وتسهيل الاستيلاء عليه',
  IntentionalDamage = 'الإضرار العمدي',
  UnintentionalDamage = 'الإضرار غير العمدي',
  Treachery = 'الغدر',
  ForgeryAndUse = 'جرائم التزوير واستعمال المحررات المزورة',
  StatePropertyAssault = 'الاعتداء على أملاك الدولة',
  MedicalNegligence = 'الإهمال الطبي',
  SexualCrimes = 'جرائم الاغتصاب وهتك العرض والتحرش الجنسي',
  BuildingViolations = 'مخالفات البناء',
  StatePropertySale = 'الجرائم المتعلقة ببيع أملاك الدولة',
  TendersViolations = 'مخالفات المناقصات والمزايدات',
  Other = 'جرائم أخرى'
}

export enum CaseSector {
  Health = 'قطاع الصحة',
  Education = 'قطاع التعليم',
  LocalAdmin = 'الإدارة المحلية ومخالفات البناء',
  AgriculturalReform = 'الإصلاح الزراعي',
  AgriculturalUnit = 'الجمعية الزراعية',
  Irrigation = 'قطاع الري والموارد المائية',
  Electricity = 'قطاع الكهرباء',
  SocialSolidarity = 'قطاع التضامن الاجتماعي',
  Communication = 'قطاع الاتصالات',
  Housing = 'قطاع الإسكان',
  Finance = 'قطاع المالية',
  Supply = 'قطاع التموين',
  YouthAndSports = 'قطاع الشباب والرياضة',
  Awqaf = 'الهيئة العامة للأوقاف',
  Antiquities = 'قطاع الآثار',
  UrbanCommunities = 'قطاع المجتمعات العمرانية',
  Transport = 'قطاع النقل',
  Other = 'أخرى'
}

export enum AdminViolationDetail {
  Other = 'مخالفات أخرى',
  WorkRefusal = 'الامتناع عن العمل',
  Inaccuracy = 'عدم أداء العمل بدقة',
  Dishonesty = 'عدم أداء العمل بأمانة',
  WorkTimeMisuse = 'عدم تخصيص وقت العمل الرسمي لأداء واجبات الوظيفة',
  ScheduleViolation = 'عدم المحافظة على مواعيد العمل',
  DignityViolation = 'عدم المحافظة على كرامة الوظيفة',
  LackOfCooperation = 'عدم التعاون مع الزملاء',
  Disobedience = 'عدم إطاعة الرؤساء',
  DualEmployment = 'الجمع بين الوظيفة وعمل آخر',
  PaidWorkForOthers = 'أداء العمل للغير بمقابل أو مكافأة دون إذن من جهة العمل',
  SecretDisclosure = 'إفشاء أسرار العمل',
  DocumentRetention = 'الاحتفاظ بأصول الأوراق الرسمية',
  SecurityViolation = 'مخالفة إجراءات الأمن',
  AuthorityPurchasing = 'شراء ما تطرحه بعض السلطات للبيع إذا كان متصلًا بأعمال إدارية',
  BusinessInvolvement = 'الانشغال بعمل تجاري'
}

export enum FinancialViolationDetail {
  CAO_Doc_Refusal = 'عدم وفاء الجهات الإدارية للجهاز المركزي للمحاسبات بما يطلبه من مستندات أو أوراق بمناسبة ما يجري من فحص',
  General_Rules_Violation = 'مخالفة القواعد والتعليمات والإجراءات',
  Budget_Application_Violation = 'مخالفة القواعد والإجراءات الخاصة بتطبيق الموازنة العامة للدولة',
  Procurement_Laws_Violation = 'مخالفة القوانين واللوائح الخاصة بالمناقصات والمزايدات والمخازن والمشتريات وكافة القواعد المالية',
  Intentional_Financial_Damage = 'مخالفة الإضرار العمدي الذي يترتب عليه ضياع حق مالي للدولة أو المساس به',
  Negligence_Financial_Damage = 'الإهمال أو التقصير الذي يترتب عليه ضياع حق من الحقوق المالية للدولة أو لأحد الأشخاص العامة الأخرى أو الهيئات الخاضعة لرقابة الجهاز المركزي للمحاسبات أو المساس بمصلحة من مصالحها المالية أو يكون من شأنه أن يؤدي إلى ذلك بصفة مباشرة',
  CAO_Contracts_Notification_Violation = 'عدم وفاء الجهاز المركزي للمحاسبات بصورة من العقود أو الاتفاقات أو المناقصات التي تستوجب موافاته بها'
}

export enum CentralAdminUnit {
  AmanaFania = 'الأمانة الفنية',
  Fahous = 'مكتب فني رئيس الهيئة للفحوص',
  Taoun = 'مكتب فني رئيس الهيئة للطعون',
  Tahqiqat = 'مكتب فني رئيس الهيئة للتحقيقات',
  Taftish = 'التفتيش الفني',
  InternalTahqiq = 'وحدة التحقيقات الداخلية',
  Investment = 'وحدة قضايا الاستثمار',
  Other = 'إدارات أخرى'
}

export enum UserRole {
  Admin = 'مدير مسئول',
  Editor = 'مدخل بيانات',
  Viewer = 'عرض فقط'
}

export interface UserAccount {
  id: string;
  username: string;
  password: string;
  role: UserRole;
  fullName: string;
}

export interface Member {
  id: string;
  name: string;
  rank: Rank;
  joinDate: string;
  isActive: boolean;
  inactiveDate?: string;
  deletedAt?: string;
}

export interface CaseMovement {
  id: string;
  caseId: string;
  date: string;
  fromStatus: CaseStatus;
  toStatus: CaseStatus;
  movementStatus?: string;
  result?: string;
  notes?: string;
}

export interface Case {
  id: string;
  number: number;
  year: number;
  registrationDate: string;
  violationType: ViolationType;
  category: CaseCategory;
  assignedMemberId: string;
  currentStatus: CaseStatus;
  isSpatialVariables: boolean;
  sector: CaseSector;
  
  finalDisposition?: FinalDisposition;
  preservationReason?: PreservationReason;
  centralAdminUnit?: CentralAdminUnit;
  adminViolationDetail?: AdminViolationDetail;
  financialViolationDetail?: FinancialViolationDetail;
  criminalType?: CriminalType;
  isHighRankAccused?: boolean;
  numberOfAccused?: number;
  
  hasFinancialDamage?: boolean;
  financialRecoveredDuringInv?: number;
  financialRecommendedToBear?: number;
  financialLandAreaDetails?: string;
  financialLandEstimatedValue?: number;
  financialDueAmountsValue?: number;
  financialRealEstateTaxArrears?: number;
  financialRemarks?: string;

  hasActualFinancialDamage?: boolean;
  financialDamagePounds?: number;
  financialDamageMilliemes?: number;
  financialDamageNotes?: string;

  isFromPublicProsecution?: boolean;
  isFromCAO?: boolean;
  isFromAdminControl?: boolean;
  isReportedToPublicProsecution?: boolean;
  isUsingAdminControlReport?: boolean;
  isRealEstateTaxViolation?: boolean;
  isWarehouseViolation?: boolean;
  isConflictOfInterestViolation?: boolean;
  isWorkHoursViolation?: boolean;
  isTendersViolation?: boolean;
  isCitizenEmployeeComplaint?: boolean;
  isUtilityPensionComplaint?: boolean;

  actualFinancialDamageValue?: number;
  
  isRequirementFromOther: boolean;
  isDeferred: boolean;
}

export interface StatisticsRow {
  memberId: string;
  memberName: string;
  rank: Rank;
  joinDate: string;
  prevYears: any;
  currentYear: any;
  requirementFromOthers: number;
  totalDeferredOverall: number;
  completionRate: number;
}

export interface QuarterlyStatsRow {
  memberId: string;
  memberName: string;
  rank: Rank;
  joinDate: string;
  delayedCount: number;
  finishedCount: number;
  reasons: any;
}
