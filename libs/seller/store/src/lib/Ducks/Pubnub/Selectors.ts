import { store } from '../../root/root';

export const getPubnubData = () => store.getState().pubnubData.pubnub;
