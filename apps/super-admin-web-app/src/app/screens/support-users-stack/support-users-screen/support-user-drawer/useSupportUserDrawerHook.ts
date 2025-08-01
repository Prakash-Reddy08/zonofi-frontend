import { useLazyGetSupportUserQuery } from '@zonofi/seller-rtk-store';
import React, { useEffect, useState } from 'react';
// import { PrincipalUserDetailsState } from './principal-user-drawer-interface';
export const useSupportUserDrawerHook = ({ supportUserId }) => {
  const [supportUserList, setSupportUserList] = useState([]);
  const [fetchSupportUser, fetchSupportUserResponse] =
    useLazyGetSupportUserQuery();

  useEffect(() => {
    if (supportUserId) {
      fetchSupportUser({
        supportUserId: supportUserId,
      });
    }
  }, [supportUserId]);

  useEffect(() => {
    if (fetchSupportUserResponse.isSuccess) {
      const workspace = fetchSupportUserResponse?.data?.workspace;
      const supportUserDetails = [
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
      setSupportUserList(supportUserDetails);
    }
  }, [fetchSupportUserResponse]);

  useEffect(() => {
    const dummyPrincipalUserDetails = [
      {
        title: 'Company Details',
        titleObj: [
          {
            name: 'Company Name',
            value: '-',
          },
          {
            name: 'Trade Name',
            value: '-',
          },

          {
            name: 'GST',
            value: '-',
          },
          {
            name: 'Address',
            value: '-',
          },
        ],
      },
      {
        title: 'Contact Details',
        titleObj: [
          {
            name: 'Contact Name',
            value: '-',
          },
          {
            name: 'Mobile Number',
            value: '-',
          },

          {
            name: 'Email',
            value: '-',
          },
        ],
      },
      {
        title: 'Other Details',
        titleObj: [
          {
            name: 'Business Category',
            value: '-',
          },
          {
            name: 'Mobile Number',
            value: '-',
          },

          {
            name: 'Email',
            value: '-',
          },
        ],
      },
    ];
    setSupportUserList(dummyPrincipalUserDetails);
  }, []);

  return { supportUserList };
};
