
import { Rank, ViolationType, CaseStatus, FinalDisposition, PreservationReason, CriminalType } from './types';

export const RANKS_LIST = Object.values(Rank);
export const VIOLATION_TYPES = Object.values(ViolationType);
export const CASE_STATUSES = Object.values(CaseStatus);
export const FINAL_DISPOSITIONS = Object.values(FinalDisposition);
export const PRESERVATION_REASONS = Object.values(PreservationReason);
export const CRIMINAL_TYPES = Object.values(CriminalType);

export const YEARS = Array.from({ length: 11 }, (_, i) => 2020 + i);
export const CASE_NUMBERS = Array.from({ length: 2500 }, (_, i) => i + 1);

export const NIYABA_NAME = "النيابة الادارية";
export const APP_VERSION = "1.2.0";
