import React from 'react';
import { CustomHeader } from '@zonofi/seller-design-system';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { ListingPageBaseLayout, ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { SupportUserManageAccessList } from './support-user-manage-access-list';

const dummyAccessList = [
  {
    access: 'Sun Pharma',
    role: 'Admin',
    cfaLocation: 'Gwalior',
    expiryDate: '12/09/2023',
  },
  {
    access: 'Pharma',
    role: 'Member',
    cfaLocation: 'Gwalior',
    expiryDate: '12/09/2023',
  },
  {
    access: 'Zydus',
    role: 'Cfa',
    cfaLocation: 'Gwalior',
    expiryDate: '12/09/2023',
  },
  {
    access: 'Dr Reddy',
    role: 'Admin',
    cfaLocation: 'Gwalior',
    expiryDate: '12/09/2023',
  },
  {
    access: 'Astrazeneca',
    role: 'Admin',
    cfaLocation: 'Gwalior',
    expiryDate: '12/09/2023',
  },
  {
    access: 'pfizer',
    role: '',
    cfaLocation: 'Kanpur',
    expiryDate: '12/09/2023',
  },
];

export const SupportUserManageAccessScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(
    getConfigByTableKey('supportUserManageAccess')
  );
  
  return (
    <ListingPageBaseLayout
      colors={[
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ]}
    >
      <div style={{ paddingLeft: 16, paddingBlock: 16 }}>
        <CustomHeader
          heading={{ text: 'Manage Access' }}
          left={['heading']}
          right={['search']}
          filter={{}}
          search={{
            searchData: [],
            handleKeyEnter: () => {},
            showSearchCard: false,
            placeholderText: 'Search by user, mobile number and email Id',
            searchKeyboardHandler: false,
          }}
        />
      </div>
      <SupportUserManageAccessList
        columnConfig={columnConfig}
        accessList={dummyAccessList}
      />
    </ListingPageBaseLayout>
  );
};
