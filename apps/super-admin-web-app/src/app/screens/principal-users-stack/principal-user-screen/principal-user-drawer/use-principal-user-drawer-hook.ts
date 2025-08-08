import React, { useState, useEffect } from 'react';
import { PrincipalUserDetailsState } from './principal-user-drawer-interface';
import { useLazyGetPrincipalUserQuery } from '@zonofi/seller-rtk-store';

export const usePrincipalUserDrawerHook = ({ principalUserId }) => {
  const [fetchPrincipalUser, fetchPrincipalUserResponse] =
    useLazyGetPrincipalUserQuery();
  const [principalUserDetails, setPrincipalUserDetails] = useState<
    PrincipalUserDetailsState[]
  >([]);

  useEffect(() => {
    if (fetchPrincipalUserResponse.isSuccess) {
      const workspace = fetchPrincipalUserResponse?.data?.workspace;
      const principalUserDetailsList = [
        {
          title: 'Company Details',
          titleObj: [
            {
              name: 'Company Name',
              value: workspace?.businessDetails?.companyName || 'N/A',
            },
            {
              name: 'GST',
              value: workspace?.businessDetails?.gstin || 'N/A',
            },
            {
              name: 'Trade Name',
              value: workspace?.spaceName || 'N/A',
            },
            {
              name: 'Account Status',
              value: workspace?.businessDetails?.accountStatus || 'N/A',
            },

            {
              name: 'Address',
              value:
                workspace?.businessDetails?.physicalAddress?.address1 || 'N/A',
            },
          ],
        },
        {
          title: 'Contact Details',
          titleObj: [
            {
              name: 'Contact Name',
              value: workspace?.user?.firstName || 'N/A',
            },
            {
              name: 'Mobile Number',
              value: workspace?.user?.mobile || 'N/A',
            },
            {
              name: 'Email',
              value: workspace?.user?.email || 'N/A',
            },
          ],
        },
        {
          title: 'Other Details',
          titleObj: [
            {
              name: 'Business Category',
              value: workspace?.businessCategory || 'N/A',
            },
            {
              name: 'Industry',
              value: workspace?.industry || 'N/A',
            },
          ],
        },
      ];
      setPrincipalUserDetails(principalUserDetailsList);
    }
  }, [fetchPrincipalUserResponse]);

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
  useEffect(() => {
    if (principalUserId) {
      fetchPrincipalUser({ principalUserId: principalUserId });
    }
  }, [principalUserId]);

  return { principalUserDetails };
};
