import {store} from '../../../App';

export const getPubnubData = () => store.getState().pubnubData.pubnub;
