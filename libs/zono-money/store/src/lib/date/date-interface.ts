import { store } from '../root/ReduxStore.store';

export type DateRootState = ReturnType<typeof store.getState>;

export interface DateRangeState {
  key?: string;
  startDate: Date;
  endDate: Date;
}
