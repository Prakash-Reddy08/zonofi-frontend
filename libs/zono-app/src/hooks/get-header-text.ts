import {
  getUserData,
  getWorkspace,
  store,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { getFormattedName } from '../helpers';

export const useGetHeaderText = (headerTxt?: string, subHeaderTxt?: string) => {
  const loggedInUser = useGetLoggedInUserType();
  const firmName = getWorkspace(store.getState()).spaceName;
  const userName = getUserData(store.getState()).firstName;
  let headerText = getFormattedName(firmName);
  let subHeaderText = getFormattedName(userName);

  if (loggedInUser === 'sales') {
    headerText = getFormattedName(userName);
    subHeaderText = 'Sales Rep · ' + getFormattedName(firmName);
  } else if (loggedInUser === 'distributor') {
    headerText = getFormattedName(userName);
    subHeaderText = getFormattedName(firmName);
  } else if (loggedInUser === 'cfa') {
    headerText = getFormattedName(userName);
    subHeaderText = 'Cfa · ' + getFormattedName(firmName);
  } else {
    headerText = getFormattedName(firmName);
    subHeaderText = 'Admin · ' + getFormattedName(userName);
  }

  return React.useMemo(
    () => ({
      headerText: headerTxt || headerText,
      subHeaderText: subHeaderTxt || subHeaderText,
    }),
    []
  );
};
