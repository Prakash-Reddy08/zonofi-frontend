import {store} from '../../../App';
// import {usersAdapter} from './UserSlice'

// This comment is kept as a future reference, it is not required in the codebase as of now.
// const usersSelectors = usersAdapter.getSelectors((state: any) => state.usersData.users)

export const getAllSessionData = () => store.getState()?.sessionData?.session;
