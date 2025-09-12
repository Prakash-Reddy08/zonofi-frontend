import { useLazyGetSupportUserQuery } from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
// import { PrincipalUserDetailsState } from './principal-user-drawer-interface';
export const useSupportUserDrawerHook = ({ supportUserId }) => {
  console.log(supportUserId, 'hoookss');
  const [supportUserList, setSupportUserList] = useState([]);
  const [fetchSupportUser, fetchSupportUserResponse] =
    useLazyGetSupportUserQuery();

  useEffect(() => {
    if (supportUserId) {
      console.log('return the workspace222');
      fetchSupportUser({
        supportUserId: supportUserId,
      });
    }
  }, [supportUserId]);

  useEffect(() => {
    if (fetchSupportUserResponse.isSuccess) {
      const workspace = fetchSupportUserResponse?.data;
      console.log(workspace, 'return the workspace');
      const supportUserDetails = [
        {
          title: 'Support Details',
          titleObj: [
            {
              name: 'First Name',
              value: workspace?.firstName,
            },
            {
              name: 'Mobile',
              value: workspace?.mobile || 'N/A',
            },
            {
              name: 'email',
              value: workspace?.email || 'N/A',
            },
          ],
        },
      ];
      setSupportUserList(supportUserDetails);
    }
  }, [fetchSupportUserResponse]);

  useEffect(() => {
    const dummyPrincipalUserDetails = [
      {
        title: 'Support Details',
        titleObj: [
          {
            name: 'First Name',
            value: 'N/A',
          },
          {
            name: 'Mobile',
            value: 'N/A',
          },
          {
            name: 'email',
            value: 'N/A',
          },
        ],
      },
    ];
    setSupportUserList(dummyPrincipalUserDetails);
  }, []);

  return { supportUserList };
};
