import {
  ListingPageBaseLayout,
  SHARED_SVGS,
  SuccessModal,
  ThemeContext,
} from '@zonofi/shared';
import './wabaUser.scss';
import React, { useContext, useEffect, useState } from 'react';
import { WabaUserList } from './components/WabaUserList';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  getConfigByTableKey,
  getUpdatedWabaUsersList,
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

  // waba users list from RTK:
  const wabaUsersList = useAppSelector(getUpdatedWabaUsersList);

  console.log(columnConfig);
  console.log(workspaces);
  const {
    wabakebabMenuOptions,
    setVersionUpgradeDrawer,
    versionUpgradeDrawer,
    selectedTab,
    setSelectedTab,
    initialUsers,
    setInitialUsers,
    selectedWabaUser,
    setSelectedWabaUser,
    handleGetWabaUsersList,
    getWabaUsersList,
    getWabaUsersListResponse,
  } = useWabaUserComponent();

  const dummyList = [
    {
      version: 'v1.0.0',
      isCurrent: false,
      branchName: 'main',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
    {
      version: 'v1.1.0',
      isCurrent: false,
      branchName: 'develop',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
    {
      version: 'v2.0.0',
      isCurrent: true,
      branchName: 'release',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
    {
      version: 'v2.1.0',
      isCurrent: false,
      branchName: 'feature/xyz',
      listUpdateVersions: [
        'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
        'Add Nvidia Blackwell/50 series support',
        'Drop support for Python 3.8',
        'Improve error messages for common errors',
        'Fix uni_pc samplers not working on audio and video models',
        'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
        'PromptServer: Return 400 for empty filename param',
        'Remove comfy.samplers self-import',
        'Frontend Update: v1.7.14',
        'Use torch.special.expm1',
        'Implement gradient-estimation sampler',
      ],
    },
  ];

  useEffect(() => {
    console.log('Waba Users List : ', wabaUsersList);
  }, [wabaUsersList]);

  return (
    <>
      <ListingPageBaseLayout
        colors={Object.values([
          theme.table.linearGradient.primary,
          theme.table.linearGradient.secondary,
        ])}
      >
        <div
          style={{ paddingRight: 16, paddingLeft: 16 }}
          className="primary-font-regular"
        >
          <CustomHeader
            heading={{ text: 'WABA Templates', fontSize: 16 }}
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
            headingStyle={{
              fontSize: 16,
              color: '#000',
              alignItems: 'center',
              jusitifyContent: 'center',
              marginRight: '8px',
            }}
          />
          <AppliedSmartFilterView />
          <WabaUserList
            columnConfig={columnConfig}
            userList={initialUsers}
            wabakebabMenuOptions={wabakebabMenuOptions}
            setVersionUpgradeDrawer={setVersionUpgradeDrawer}
            setWabaUser={setSelectedWabaUser}
            versionList={dummyList}
            wabaUsersList={wabaUsersList}
          />
        </div>
        <WabaUserDrawer
          versionUpgradeDrawer={versionUpgradeDrawer}
          setVersionUpgradeDrawer={setVersionUpgradeDrawer}
          wabaUser={selectedWabaUser}
          versionList={dummyList}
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
