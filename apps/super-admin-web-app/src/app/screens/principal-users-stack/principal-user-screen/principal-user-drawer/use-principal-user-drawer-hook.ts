import React, { useState, useEffect } from 'react';
import { PrincipalUserDetailsState } from './principal-user-drawer-interface';

export const usePrincipalUserDrawerHook = () => {
  const [principalUserDetails, setPrincipalUserDetails] = useState<
    PrincipalUserDetailsState[]
  >([]);

  useEffect(() => {
    const dummyPrincipalUserDetails = [
      {
        title: 'Company Details',
        titleObj: [
          {
            name: 'Contact Name',
            value: 'Saiteja',
          },
          {
            name: 'Mobile Name',
            value: '8019456164',
          },
          {
            name: 'Email',
            value: 'teja.badini@zotok.ai',
          },
          {
            name: 'GST',
            value: '',
          },
        ],
      },
    ];
    setPrincipalUserDetails(dummyPrincipalUserDetails);
  }, []);

  return { principalUserDetails };
};
