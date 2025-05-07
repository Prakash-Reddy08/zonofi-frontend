import { getUserId, useAppSelector } from '@zonofi/seller-rtk-store';
export interface StepState {
  id: string;
  isCompleted: boolean;
}

export interface ChecklistItem {
  id: string;
  name: string;
  description: string;
  isCompleted: boolean;
  buttonName: string;
  startCaseName: string;
  imageKey: string;
}

export const useHome = () => {
  const userID = useAppSelector(getUserId);

  return {
    userID,
  };
};
