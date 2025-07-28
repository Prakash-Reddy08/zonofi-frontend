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
            name: 'Company Name',
            value: 'ZoTok',
          },
          {
            name: 'Trade Name',
            value: 'ZoTok',
          },

          {
            name: 'GST',
            value: '29AAACH1925Q1Z6',
          },
          {
            name: 'Address',
            value: 'secunderabad hyderabad telangana 500003',
          },
        ],
      },
      {
        title: 'Contact Details',
        titleObj: [
          {
            name: 'Contact Name',
            value: 'ZoTok',
          },
          {
            name: 'Mobile Number',
            value: 'ZoTok',
          },

          {
            name: 'Email',
            value: 'teja.badini@zotok.ai',
          },
        ],
      },
      {
        title: 'Other Details',
        titleObj: [
          {
            name: 'Business Category',
            value: 'ZoTok',
          },
          {
            name: 'Mobile Number',
            value: 'ZoTok',
          },

          {
            name: 'Email',
            value: 'teja.badini@zotok.ai',
          },
        ],
      },
    ];
    setPrincipalUserDetails(dummyPrincipalUserDetails);
  }, []);

  return { principalUserDetails };
};
