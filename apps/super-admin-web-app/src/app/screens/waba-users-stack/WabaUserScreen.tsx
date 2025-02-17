import { ListingPageBaseLayout, ThemeContext } from '@zonofi/shared';
import './wabaUser.scss';
import React, { useContext } from 'react';
import { WabaUserList } from './components/WabaUserList';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { getConfigByTableKey, useAppSelector } from '@zonofi/seller-rtk-store';
import { wabaUserComponent } from './components/wabaUserComponent';

import { WabaUserDrawer } from './components/WabaUserDrawer';

export const WabaUserScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('wabaUser'));
  const {
    wabakebabMenuOptions,
    setVersionUpgradeDrawer,
    versionUpgradeDrawer,
  } = wabaUserComponent();

  const data = [
    {
      principal: 'John Doe',
      wabaphonenumber: '+1234567890',
      wabaId: 'WABA001',
      projectName: 'Project Alpha',
      currentVersion: '1.0.0',
      newVersion: '1.1.0',
      action: 'Update',
    },
    {
      principal: 'Jane Smith',
      wabaphonenumber: '+1987654321',
      wabaId: 'WABA002',
      projectName: 'Project Beta',
      currentVersion: '2.3.1',
      newVersion: '2.4.0',
      action: 'Update',
    },
    {
      principal: 'Alice Johnson asit biswal Css ',
      wabaphonenumber: '+1122334455',
      wabaId: 'WABA003',
      projectName: 'Project Gamma',
      currentVersion: '3.5.2',
      newVersion: '3.6.0',
      action: 'Review',
    },
    {
      principal: 'Bob Brown',
      wabaphonenumber: '+2233445566',
      wabaId: 'WABA004',
      projectName: 'Project Delta',
      currentVersion: '4.0.0',
      newVersion: '4.1.2',
      action: 'Pending',
    },
    {
      principal: 'Charlie White',
      wabaphonenumber: '+3344556677',
      wabaId: 'WABA005',
      projectName: 'Project Epsilon',
      currentVersion: '5.2.1',
      newVersion: '5.3.0',
      action: 'Update',
    },
    {
      principal: 'Daniel Green',
      wabaphonenumber: '+4455667788',
      wabaId: 'WABA006',
      projectName: 'Project Zeta',
      currentVersion: '6.1.3',
      newVersion: '6.2.5',
      action: 'Approved',
    },
    {
      principal: 'Ella Black',
      wabaphonenumber: '+5566778899',
      wabaId: 'WABA007',
      projectName: 'Project Eta',
      currentVersion: '7.0.2',
      newVersion: '7.1.0',
      action: 'Review',
    },
    {
      principal: 'Frank Wilson',
      wabaphonenumber: '+6677889900',
      wabaId: 'WABA008',
      projectName: 'Project Theta',
      currentVersion: '8.4.0',
      newVersion: '8.5.1',
      action: 'Pending',
    },
  ];
  return (
    <ListingPageBaseLayout
      colors={Object.values([
        theme.table.linearGradient.primary,
        theme.table.linearGradient.secondary,
      ])}
    >
      <div
        style={{
          paddingLeft: '16px',
          zIndex: 9,
          marginTop: 8,
          marginBottom: 8,
        }}
      >
        <CustomHeader
          heading={{ text: 'WABA List' }}
          left={['heading']}
          right={['pagination', 'break', 'other']}
          filter={{}}
          // pagination={{
          //   pageNo,
          //   pageSize,
          //   setPageNo,
          //   setPageSize,
          //   startRecord: principalsRes.data?.startRecord ?? 0,
          //   endRecord: principalsRes.data?.endRecord ?? 0,
          //   totalRecords: principalsRes.data?.total ?? 0,
          //   lastPage: (principalsRes.data?.total ?? 0) / pageSize,
          // }}
          // search={{
          //   searchData: principalsSearchRes.data?.workspaces ?? [],
          //   isLoading: principalsSearchRes.isFetching,
          //   handleKeyEnter,
          //   showSearchCard: showSearchCard,
          //   renderSearchCard,
          //   placeholderText: 'Search by user, mobile number and email Id',
          //   searchKeyboardHandler: false,
          // }}
        />
        <AppliedSmartFilterView />
        <WabaUserList
          columnConfig={columnConfig}
          userList={data}
          wabakebabMenuOptions={wabakebabMenuOptions}
        />
      </div>
      <WabaUserDrawer
        versionUpgradeDrawer={versionUpgradeDrawer}
        setVersionUpgradeDrawer={setVersionUpgradeDrawer}
      />
    </ListingPageBaseLayout>
  );
};
