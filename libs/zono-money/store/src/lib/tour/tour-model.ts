import { store } from '../root/ReduxStore.store';

export type TourRootState = ReturnType<typeof store.getState>;
