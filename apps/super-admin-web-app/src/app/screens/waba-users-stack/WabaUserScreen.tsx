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
  ListInputItemOptions,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useWabaUserComponent } from './components/wabaUserComponent';

import { WabaUserDrawer } from './components/WabaUserDrawer';
import { GetString } from '@zonofi/zo-components';

export const WabaUserScreen: React.FC = () => {
  const tabs = ['WABA List', 'Master Templates'];
  const [successModal, setSuccessModal] = useState<boolean>(true);
  const { theme } = useContext(ThemeContext);
  const columnConfig = useAppSelector(getConfigByTableKey('wabaUser'));
  const workspaces = useAppSelector(getWorkspaces);
  console.log(workspaces);
  const {
    wabakebabMenuOptions,
    setVersionUpgradeDrawer,
    versionUpgradeDrawer,
    selectedTab,
    setSelectedTab,
    initialUsers,
    setInitialUsers,
  } = useWabaUserComponent();

  return (
    <>
      <ListingPageBaseLayout
        colors={Object.values([
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ])}
      >
        <div style={{ paddingRight: 16, paddingLeft: 16 }}>
          <CustomHeader
            heading={{ text: 'WABA Templates' }}
            left={['heading', 'tabs']}
            right={[
              'search',
              'filter',
              'break',
              'refresh',
              'break',
              'pagination',
            ]}
            tabs={{
              selectedTab: selectedTab,
              setSelectedTab: setSelectedTab,
              tabContent: tabs,
              tabStyles: selectedTab
                ? {
                    backgroundColor: '#32A7E8 !important',
                    color: 'white !important',
                  }
                : {
                    backgroundColor: 'transparent !important',
                    color: 'black !important',
                  },
            }}
            filter={{
              listInputItemOptions: [
                ListInputItemOptions.TemplateStatus,
                ListInputItemOptions.Language,
                ListInputItemOptions.TemplateCategory,
              ],
              stringInputItemOptions: [],
            }}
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
            // extraJSXElements={selectedTab ? [<CreateTemplate />] : []}
          />
          <AppliedSmartFilterView />
          <WabaUserList
            columnConfig={columnConfig}
            userList={initialUsers}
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
