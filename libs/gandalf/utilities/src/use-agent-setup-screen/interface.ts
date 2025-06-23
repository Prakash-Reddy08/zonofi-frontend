export interface StepObject {
  btnText: string;
  completedTasks: number;
  description: string;
  heading: string;
  image: string;
  isCompleted: boolean;
  isSelected: boolean;
  onBtnClick: () => void;
  onStepClick: () => void;
  stepNo: number;
  totalTasks: number;
}
