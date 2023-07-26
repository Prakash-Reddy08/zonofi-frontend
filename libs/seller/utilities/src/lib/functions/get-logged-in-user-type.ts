import {
  getLinkedWorkspaces,
  getUserData,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import _ from 'lodash';

type loggedInUserType = 'principal' | 'distributor' | 'cfa';

export const useGetLoggedInUserType = () => {
  let loggedInUserType: loggedInUserType;

  const isCfa = useAppSelector(getUserData).inviteUserType === 'CFA';
  const linkedWorkSpaces = useAppSelector(getLinkedWorkspaces);
  if (_.isEmpty(linkedWorkSpaces)) {
    loggedInUserType = 'principal';
  } else {
    loggedInUserType = 'distributor';
  }

  if (isCfa) {
    loggedInUserType = 'cfa';
  }

  return loggedInUserType;
};
