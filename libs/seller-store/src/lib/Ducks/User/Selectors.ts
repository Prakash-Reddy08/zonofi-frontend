import {store} from '../../../App';
// import {usersAdapter} from './UserSlice'

// This comment is kept as a future reference, it is not required in the codebase as of now.
// const usersSelectors = usersAdapter.getSelectors((state: any) => state.usersData.users)

const getUserState = () => store.getState()?.usersData?.users;

export const getUser = () => {
  const users = store.getState().usersData.users || {};
  return users?.entities[users.ids[0]] || {};
};

export const isLoading = (userState: any = getUserState()) => {
  return userState.isLoading;
};

export const getToken = (userState: any = getUserState()) => {
  const {entities} = userState;
  const currentUserId = Object.keys(entities)[0];
  const currentUser = entities[currentUserId] ?? {};
  return currentUser.token;
};
