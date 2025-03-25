// import {
//   AllInclusiveTable,
//   CreateTemplate,
//   HeaderFeatures,
//   LinearGradientCard,
//   ListingPageBaseLayout,
//   SHARED_SVGS,
//   SuccessModal,
//   TableSkeleton,
//   ThemeContext,
// } from '@zonofi/shared';
// import './wabaUser.scss';
// import React, { useContext, useEffect, useState } from 'react';
// import { WabaUserList } from './components/WabaUserList';

// import { AppliedSmartFilterView } from '@zonofi/super-admin-components';
// import { CustomHeader } from '@zonofi/shared';
// import {
//   getConfigByTableKey,
//   getUpdatedWabaUsersList,
//   getWorkspaces,
//   ListInputItemOptions,
//   useAppSelector,
// } from '@zonofi/seller-rtk-store';
// import { useWabaUserComponent } from './components/wabaUserComponent';

// import { WabaUserDrawer } from './components/WabaUserDrawer';
// import { GetString } from '@zonofi/zo-components';

// export const WabaUserScreen: React.FC = () => {
//   const tabs = ['WABA List', 'Master Templates'];
//   const [successModal, setSuccessModal] = useState<boolean>(false);
//   const { theme } = useContext(ThemeContext);
//   const columnConfig = useAppSelector(getConfigByTableKey('wabaUser'));
//   const workspaces = useAppSelector(getWorkspaces);

//   // waba users list from RTK:
//   const wabaUsersList = useAppSelector(getUpdatedWabaUsersList);

//   console.log(columnConfig);
//   console.log(workspaces);
//   const {
//     wabakebabMenuOptions,
//     setVersionUpgradeDrawer,
//     versionUpgradeDrawer,
//     selectedTab,
//     setSelectedTab,
//     initialUsers,
//     setInitialUsers,
//     selectedWabaUser,
//     setSelectedWabaUser,
//     handleGetWabaUsersList,
//     getWabaUsersList,
//     getWabaUsersListResponse,
//     wabaUserScreenTableData,
//     columns,
//     pageNo,
//     pageNoMaster,
//     setPageNo,
//     setPageNoMaster,
//     pageSize,
//     setPageSize,
//     getWabaMasterTemplateListResponse,
//     handleGetMasterTemplateList,
//     handleGetVersionList,
//     getVersionListResponse,
//     initialMasterJson,
//     masterTemplateDetails,
//     masterTemplateItemData,
//   } = useWabaUserComponent();

//   const dummyList = [
//     {
//       version: 'v1.0.0',
//       isCurrent: false,
//       branchName: 'main',
//       listUpdateVersions: [
//         'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
//         'Add Nvidia Blackwell/50 series support',
//         'Drop support for Python 3.8',
//         'Improve error messages for common errors',
//         'Fix uni_pc samplers not working on audio and video models',
//         'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
//         'PromptServer: Return 400 for empty filename param',
//         'Remove comfy.samplers self-import',
//         'Frontend Update: v1.7.14',
//         'Use torch.special.expm1',
//         'Implement gradient-estimation sampler',
//       ],
//     },
//     {
//       version: 'v1.1.0',
//       isCurrent: false,
//       branchName: 'develop',
//       listUpdateVersions: [
//         'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
//         'Add Nvidia Blackwell/50 series support',
//         'Drop support for Python 3.8',
//         'Improve error messages for common errors',
//         'Fix uni_pc samplers not working on audio and video models',
//         'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
//         'PromptServer: Return 400 for empty filename param',
//         'Remove comfy.samplers self-import',
//         'Frontend Update: v1.7.14',
//         'Use torch.special.expm1',
//         'Implement gradient-estimation sampler',
//       ],
//     },
//     {
//       version: 'v2.0.0',
//       isCurrent: true,
//       branchName: 'release',
//       listUpdateVersions: [
//         'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
//         'Add Nvidia Blackwell/50 series support',
//         'Drop support for Python 3.8',
//         'Improve error messages for common errors',
//         'Fix uni_pc samplers not working on audio and video models',
//         'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
//         'PromptServer: Return 400 for empty filename param',
//         'Remove comfy.samplers self-import',
//         'Frontend Update: v1.7.14',
//         'Use torch.special.expm1',
//         'Implement gradient-estimation sampler',
//       ],
//     },
//     {
//       version: 'v2.1.0',
//       isCurrent: false,
//       branchName: 'feature/xyz',
//       listUpdateVersions: [
//         'Update PyTorch in standalone package to PyTorch 2.6, CUDA 12.6',
//         'Add Nvidia Blackwell/50 series support',
//         'Drop support for Python 3.8',
//         'Improve error messages for common errors',
//         'Fix uni_pc samplers not working on audio and video models',
//         'Add FluxDisableGuidance node to disable guidance embed on Flux and Hunyuan video models',
//         'PromptServer: Return 400 for empty filename param',
//         'Remove comfy.samplers self-import',
//         'Frontend Update: v1.7.14',
//         'Use torch.special.expm1',
//         'Implement gradient-estimation sampler',
//       ],
//     },
//   ];

//   useEffect(() => {
//     console.log('Waba Users List : ', wabaUsersList);
//   }, [wabaUsersList]);

//   return (
//     <div className="waba-super-admin-details">
//       <LinearGradientCard
//         cardStyle={{
//           marginTop: 12,
//           borderRadius: 4,
//           flex: 1,
//           zIndex: 1,
//         }}
//       >
//         <div
//           style={{ paddingRight: 16, paddingLeft: 16 }}
//           className="primary-font-regular"
//         >
//           <CustomHeader
//             heading={{ text: 'WABA Templates', fontSize: 16 }}
//             left={['heading', 'tabs']}
//             right={[
//               'search',
//               'filter',
//               'break',
//               'refresh',
//               'break',
//               ...(selectedTab === 1
//                 ? (['other', 'break'] as HeaderFeatures[])
//                 : []),
//               'pagination',
//             ]}
//             tabs={{
//               selectedTab: selectedTab,
//               setSelectedTab: setSelectedTab,
//               tabContent: tabs,
//               tabStyles: selectedTab
//                 ? {
//                     backgroundColor: '#32A7E8 !important',
//                     color: 'white !important',
//                   }
//                 : {
//                     backgroundColor: 'transparent !important',
//                     color: 'black !important',
//                   },
//             }}
//             filter={{
//               listInputItemOptions: [
//                 ListInputItemOptions.TemplateStatus,
//                 ListInputItemOptions.Language,
//                 ListInputItemOptions.TemplateCategory,
//               ],
//               stringInputItemOptions: [],
//             }}
//             pagination={{
//               pageNo: selectedTab === 0 ? pageNo : pageNoMaster,
//               pageSize,
//               setPageNo: selectedTab === 0 ? setPageNo : setPageNoMaster,
//               setPageSize,
//               startRecord:
//                 selectedTab === 0
//                   ? getWabaUsersListResponse?.data &&
//                     ((getWabaUsersListResponse?.data?.page || 1) - 1) *
//                       (getWabaUsersListResponse?.data?.limit || 0) +
//                       1
//                   : getWabaMasterTemplateListResponse?.data &&
//                     ((getWabaMasterTemplateListResponse?.data?.page || 1) - 1) *
//                       (getWabaMasterTemplateListResponse?.data?.limit || 0) +
//                       1,
//               endRecord:
//                 selectedTab === 0
//                   ? Math.min(
//                       (getWabaUsersListResponse?.data?.page - 1) *
//                         (getWabaUsersListResponse?.data?.limit || 0) +
//                         (getWabaUsersListResponse?.data?.limit || 0),
//                       getWabaUsersListResponse?.data?.total || 0
//                     )
//                   : Math.min(
//                       ((getWabaMasterTemplateListResponse?.data?.page || 1) -
//                         1) *
//                         (getWabaMasterTemplateListResponse?.data?.limit || 0) +
//                         (getWabaMasterTemplateListResponse?.data?.limit || 0),
//                       getWabaMasterTemplateListResponse?.data?.total || 0
//                     ),
//               totalRecords:
//                 selectedTab === 0
//                   ? getWabaUsersListResponse?.data?.total || 0
//                   : getWabaMasterTemplateListResponse?.data?.total || 0,
//               lastPage:
//                 selectedTab === 0
//                   ? Math.trunc(
//                       (getWabaUsersListResponse?.data?.total || 0) / pageSize
//                     ) + 1
//                   : Math.trunc(
//                       (getWabaMasterTemplateListResponse?.data?.total || 0) /
//                         pageSize
//                     ) + 1,
//             }}
//             // search={{
//             //   searchData: principalsSearchRes.data?.workspaces ?? [],
//             //   isLoading: principalsSearchRes.isFetching,
//             //   handleKeyEnter,
//             //   showSearchCard: showSearchCard,
//             //   renderSearchCard,
//             //   placeholderText: 'Search by user, mobile number and email Id',
//             //   searchKeyboardHandler: false,
//             // }}
//             extraJSXElements={selectedTab ? [<CreateTemplate />] : []}
//             headingStyle={{
//               fontSize: 16,
//               color: '#000',
//               alignItems: 'center',
//               jusitifyContent: 'center',
//               marginRight: '8px',
//             }}
//           />
//         </div>
//         <AppliedSmartFilterView />
//         {selectedTab === 0 ? (
//           <WabaUserList
//             columnConfig={columnConfig}
//             userList={initialUsers}
//             wabakebabMenuOptions={wabakebabMenuOptions}
//             setVersionUpgradeDrawer={setVersionUpgradeDrawer}
//             setWabaUser={setSelectedWabaUser}
//             versionList={dummyList}
//             wabaUsersList={wabaUsersList}
//           />
//         ) : (
//           <div className="waba-master-templates-details-table-wrapper">
//             {/* {wabaUserScreenTableData ? (
//                 <div style={{ flex: 1, display: 'flex' }}>
//                   <TableSkeleton columnCount={5} />
//                 </div>
//               ) :  */}

//             <AllInclusiveTable
//               columns={columns}
//               data={wabaUserScreenTableData || []}
//               overrideCellWidth={true}
//               customStyles={{
//                 borderTop: '1px solid #EEEFF2',
//                 borderBottom: '1px solid #EEEFF2',
//               }}
//               wrapperClassName={'fixMasterTemplateActionColumn'}
//             />
//           </div>
//         )}
//         <WabaUserDrawer
//           versionUpgradeDrawer={versionUpgradeDrawer}
//           setVersionUpgradeDrawer={setVersionUpgradeDrawer}
//           wabaUser={selectedWabaUser}
//           versionList={dummyList}
//         />
//       </LinearGradientCard>
//       <SuccessModal
//         open={successModal}
//         onClose={() => {
//           setSuccessModal(false);
//         }}
//         heading={'4 Templates Published'}
//         content={
//           <div
//             style={{
//               display: 'flex',
//               flexDirection: 'column',
//               alignItems: 'center',
//             }}
//           >
//             <GetString
//               text={
//                 'You have published to templates to facebook for verification. Once they get approved the status will me changed.'
//               }
//               fontColor="#595959"
//               fontSize="16px"
//               fontStyle="regular"
//               style={{ lineHeight: '22px', textOverflow: 'wrap' }}
//             />
//           </div>
//         }
//         cancelButton={{
//           text: 'Done',
//           backgroundColor: '#32A7E8',
//           onPress: () => {
//             setSuccessModal(false);
//           },
//         }}
//         headingStyle={{
//           fontSize: '20px',
//           color: '#000000',
//           fontWeight: 600,
//           lineHeight: '28px',
//           paddingBlock: '',
//         }}
//         contentStyle={{
//           fontSize: '16px',
//           fontWeight: 400,
//           color: '#595959',
//           lineHeight: '22px',
//           textOverflow: 'wrap',
//         }}
//         imageContent={
//           <img src={SHARED_SVGS?.SuccessTick} alt="TemplatePublishSuccess" />
//         }
//       />
//     </div>
//   );
// };
