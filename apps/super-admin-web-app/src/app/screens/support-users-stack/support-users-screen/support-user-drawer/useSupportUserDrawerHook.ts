import React, { useEffect, useState } from 'react';
// import { PrincipalUserDetailsState } from './principal-user-drawer-interface';
export const useSupportUserDrawerHook = ({ principalUserId }) => {
  const [supportUserList, setSupportUserList] = useState([]);

  useEffect(() => {
    const dummyPrincipalUserDetails = [
      {
        title: 'User Details',
        titleObj: [
          {
            name: 'User',
            value: 'ZoTok',
          },
          {
            name: 'Mobile Number',
            value: '9999999987',
          },

          {
            name: 'Email',
            value: 'zotok.ai',
          },
          {
            name: 'access',
            value: 's12',
          },
        ],
      },
    ];
    setSupportUserList(dummyPrincipalUserDetails);
  }, []);

  return { supportUserList };
};
