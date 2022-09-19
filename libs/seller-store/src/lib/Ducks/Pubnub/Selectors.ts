import { store } from '../../root/ReduxStore';

export const getPubnubData = () => store.getState().pubnubData.pubnub;
