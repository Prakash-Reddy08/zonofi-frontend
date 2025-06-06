export interface StepObject {
  stepNo: number;
  totalTasks: number;
  completedTasks: number;
  heading: string;
  description: string;
  btnText: string;
  isSelected: boolean;
  isCompleted: boolean;
  image: string;
  onBtnClick: () => void;
}
