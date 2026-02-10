
import { CaseMovement } from './types';

const STORAGE_KEYS = {
  CASES: 'apms_cases',
  MEMBERS: 'apms_members',
  MOVEMENTS: 'apms_movements',
  CONFIG: 'apms_config'
};

export const loadData = <T,>(key: string, defaultValue: T): T => {
  const stored = localStorage.getItem(key);
  return stored ? JSON.parse(stored) : defaultValue;
};

export const saveData = <T,>(key: string, data: T): void => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const getCaseHistory = (caseId: string, movements: CaseMovement[]) => {
  return movements.filter(m => m.caseId === caseId).sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
};

export const getCaseCurrentMovementInfo = (caseId: string, movements: CaseMovement[]) => {
  const history = getCaseHistory(caseId, movements);
  return history[0]; // The latest movement
};