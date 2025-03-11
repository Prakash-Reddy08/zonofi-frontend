import {
  ListingPageBaseLayout,
  SHARED_SVGS,
  SuccessModal,
  ThemeContext,
} from '@zonofi/shared';
import './wabaUser.scss';
import React, { useContext, useState } from 'react';
import { WabaUserList } from './components/WabaUserList';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  getConfigByTableKey,
  getWorkspaces,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { wabaUserComponent } from './components/wabaUserComponent';

import { WabaUserDrawer } from './components/WabaUserDrawer';
import { GetString } from '@zonofi/zo-components';

export const WabaUserScreen: React.FC = () => {
  const [successModal, setSuccessModal] = useState<boolean>(true);
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('wabaUser'));
  const workspaces = useAppSelector(getWorkspaces);
  console.log(workspaces);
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
    <>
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
      <SuccessModal
        open={successModal}
        onClose={() => {
          setSuccessModal(false);
        }}
        heading={'4 Templates Published'}
        content={
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
            }}
          >
            <GetString
              text={
                'You have published to templates to facebook for verification. Once they get approved the status will me changed.'
              }
              fontColor="#595959"
              fontSize="16px"
              fontStyle="regular"
              style={{ lineHeight: '22px', textOverflow: 'wrap' }}
            />
          </div>
        }
        cancelButton={{
          text: 'Done',
          backgroundColor: '#32A7E8',
          onPress: () => {
            setSuccessModal(false);
          },
        }}
        headingStyle={{
          fontSize: '20px',
          color: '#000000',
          fontWeight: 600,
          lineHeight: '28px',
          paddingBlock: '',
        }}
        contentStyle={{
          fontSize: '16px',
          fontWeight: 400,
          color: '#595959',
          lineHeight: '22px',
          textOverflow: 'wrap',
        }}
        imageContent={
          <img src={SHARED_SVGS?.SuccessTick} alt="TemplatePublishSuccess" />
        }
      />
    </>
  );
};
