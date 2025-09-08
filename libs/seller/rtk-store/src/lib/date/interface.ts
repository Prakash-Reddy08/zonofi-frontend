import { store } from '../root/store';

export type DateRootState = ReturnType<typeof store.getState>;

export interface DateRangeState {
  key?: string;
  startDate: Date;
  endDate: Date;
}
