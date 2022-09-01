// import {store} from '../../ReduxStore';
import {createSelector} from 'reselect';
import {usersAdapter} from './UserSlice';
import {store} from '../../../App';

const users = () => store.getState().usersData.users;

// export const getUser = createSelector([users], (users) => {
//   return users.entities[users.ids[0]] || {};
// });

export const getUser = () => {
  const users = store.getState().usersData.users || {};
  return users?.entities[users.ids[0]] || {};
};

export const usersSelectors = usersAdapter.getSelectors((state: any) => state.user);

export const usersNativeSelectors = usersAdapter.getSelectors();

export const getAllUsers = (users) => {
  if (!users) {
    users = store.getState().usersData.users;
  }
  return usersNativeSelectors.selectAll(users);
};
export const getAllUserIds = (users) => {
  if (!users) {
    users = store.getState().usersData.users;
  }
  return usersNativeSelectors.selectIds(users);
};
export const getUserById = (id, users) => {
  if (!users) {
    users = store.getState().usersData.users;
  }
  return usersNativeSelectors.selectById(users, id);
};
export const getUsersCount = (users) => {
  if (!users) {
    users = store.getState().usersData.users;
  }
  return usersNativeSelectors.selectTotal(users);
};
