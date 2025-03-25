// import React, { useEffect, useMemo, useState } from 'react';
// import './waba-templates-details.scss';
// import { WabaTemplatesDetailsHeader } from './components/WabaTemplateDetailsHeader';
// import { WabaTemplatesDetailsInformation } from './components/WabaTemplateDetailsInformation';
// import { CustomHeader, HeaderFeatures } from '@zonofi/shared';
// import {
//   AllInclusiveTable,
//   LinearGradientCard,
//   TableSkeleton,
//   CreateTemplate,
// } from '@zonofi/shared';
// import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';
// import { useWabaTemplate } from './components/useWabaTemplate';
// import { WabaTemplateDetails } from './components/WabaTemplateDetails';
// import { Toast, ToastType } from '../toast/toast';
// import {
//   dispatch,
//   getSearchKey,
//   updateSearchKey,
//   useAppSelector,
//   ListInputItemOptions,
//   getAppliedFilters,
//   getSelectedFilterIds,
//   Languages,
//   TemplateStatus,
//   TemplateCategory,
//   getSelectedWabaUser,
// } from '@zonofi/seller-rtk-store';
// import { TemplateSearchCard } from './components/template-search-card';
// import { FetchBaseQueryError } from '@reduxjs/toolkit/dist/query';
// import { ZoAvatar } from '@zonofi/zo-components';

// export interface TostMsg {
//   toast: boolean;
//   toastType: ToastType;
//   msg: string;
//   title: string;
//   extraComponents?: JSX.Element | null;
// }

// export const WabaTemplateDetailsScreen: React.FC = () => {
//   const tabs = ['Default Templates', 'Custom Templates'];
//   const searchText = useAppSelector(getSearchKey);

//   const {
//     columns,
//     whatsappTemplateDrawer,
//     setWhatsappTemplateDrawer,
//     wabaTemplateList,
//     initialJson,
//     setInitialJson,
//     pageNo,
//     setPageNo,
//     pageSize,
//     setPageSize,
//     getTemplateListDataResponse,
//     deleteTemplateApiResponse,
//     searchTemplateApiResponse,
//     selectedTab,
//     setSelectedTab,
//     templateDetails,
//     setTemplateDetails,
//     handleGetTemplateList,
//     templateCustom,
//     templateCustomResponse,
//     templateItemData,
//     getStatusLabel,
//     getColor,
//     workspaceId,
//     searchTemplateApi,
//     id,
//     updatedDate,
//     navgiteToWhatsapp,
//     tableData,
//     setTableData,
//     setWabaTemplateList,
//   } = useWabaTemplate();

//   const appliedFilters = useAppSelector(getAppliedFilters);

//   const selectedWabaUser = useAppSelector(getSelectedWabaUser);

//   const getSelectedIds = (key) => getSelectedFilterIds(appliedFilters, key);

//   console.log('Initial Json : ', initialJson);

//   // useEffect(() => {
//   //   const timer = setTimeout(() => {
//   //     setWhatsappTemplateDrawer(true);
//   //   }, 2000);

//   //   return () => clearTimeout(timer); // Cleanup to prevent memory leaks
//   // }, []);
//   const [toastMsg, setToastMsg] = useState<TostMsg>({
//     toast: false,
//     toastType: ToastType.WARNING,
//     title: '',
//     msg: '',
//     extraComponents: null,
//   });

//   const [appliedFiltersState, setAppliedFiltersState] = useState<any>({
//     status: [],
//     language: [],
//     category: [],
//   });

//   const [showSearchCard, setShowSearchCard] = useState<boolean>(false);
//   const [isSearchShow, setIsSearchShow] = useState(false);
//   const [prevTab, setPrevTab] = useState(selectedTab);
//   const [isTabSwitching, setIsTabSwitching] = useState(false);
//   // const [templateListData, setTemplateListData] = useState([]);

//   const getTemplatesSearchList = async (eventType) => {
//     if (eventType === 'searchTerm') {
//       await searchTemplateApi({
//         sellerWorkspaceId: workspaceId,
//         payload: {
//           wabaId: id,
//           platformFlag: selectedTab === 0 ? true : false,
//           sellerWorkSpaceId: workspaceId,
//           pageNo: pageNo,
//           pageSize: 300,
//           searchKey: searchText || '',
//         },
//       });
//     } else {
//       setIsSearchShow(false);
//     }
//   };

//   const renderSearchCard = (item: any) => {
//     return (
//       <TemplateSearchCard
//         selectedTab={selectedTab}
//         updatedDate={updatedDate}
//         item={item}
//         navigateToWhatsapp={navgiteToWhatsapp}
//         whatsappTemplateDrawer={whatsappTemplateDrawer}
//         setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
//         templateDetails={item?.templateDetails || item?.templateBody}
//         setInitialJson={setInitialJson}
//         templateName={
//           item?.templateName ||
//           item?.templateDetails?.name ||
//           item?.templateBody?.name
//         }
//         templateCategory={
//           item?.category ||
//           item?.tempmateDetails?.category ||
//           item?.templateBody?.category
//         }
//         templateStatus={
//           getStatusLabel(item?.status) ||
//           getStatusLabel(item?.templateDetails?.status)
//         }
//         bgColor={
//           getColor(
//             getStatusLabel(item?.templateDetails?.status || item?.status)
//           ).bgColor
//         }
//         fontColor={
//           getColor(
//             getStatusLabel(item?.templateDetails?.status || item?.status)
//           ).fontColor
//         }
//         enableDivider={true}
//       />
//     );
//   };

//   const handleKeyEnter = () => {
//     setShowSearchCard(false);
//   };
//   // const CreateTemplate = () => {
//   //   return (
//   //     <div
//   //       className="whatsapp-add-template"
//   //       onClick={() => {
//   //         setInitialJson({});
//   //         setWhatsappTemplateDrawer({
//   //           open: true,
//   //           screen: 'add',
//   //         });
//   //       }}
//   //     >
//   //       <img
//   //         src={SHARED_SVGS.AddCircle}
//   //         alt="plus icon"
//   //         width={20}
//   //         height={20}
//   //       />
//   //       <span className="whatsapp-add-template-text">Add Template</span>
//   //     </div>
//   //   );
//   // };

//   const handleError = (error: FetchBaseQueryError, title: string) => {
//     if (error.status === 400) {
//       setToastMsg({
//         toast: true,
//         toastType: ToastType.ERROR,
//         msg:
//           (error.data as any)?.message?.message ||
//           (error.data as any)?.message ||
//           '',
//         title,
//       });
//     } else if (error.status === 500) {
//       setToastMsg({
//         toast: true,
//         toastType: ToastType.ERROR,
//         msg: (error.data as any)?.message?.message || 'Internal Server Error !',
//         title,
//       });
//     }
//     setTimeout(() => {
//       setToastMsg({
//         toast: false,
//         toastType: ToastType.ERROR,
//         title: '',
//         msg: '',
//       });
//     }, 6000);
//   };

//   useEffect(() => {
//     if (getTemplateListDataResponse?.error as FetchBaseQueryError) {
//       handleError(
//         getTemplateListDataResponse.error as FetchBaseQueryError,
//         'GET Request Error!'
//       );
//     }
//   }, [getTemplateListDataResponse]);

//   useEffect(() => {
//     if (templateCustomResponse?.error as FetchBaseQueryError) {
//       handleError(
//         templateCustomResponse.error as FetchBaseQueryError,
//         'Update Error!'
//       );
//     }
//   }, [templateCustomResponse]);

//   useEffect(() => {
//     if (searchTemplateApiResponse?.error as FetchBaseQueryError) {
//       handleError(
//         searchTemplateApiResponse.error as FetchBaseQueryError,
//         'Invalid SearchKey'
//       );
//     }
//   }, [searchTemplateApiResponse]);

//   useEffect(() => {
//     if (deleteTemplateApiResponse?.error as FetchBaseQueryError) {
//       handleError(
//         deleteTemplateApiResponse.error as FetchBaseQueryError,
//         'Failed To Delete'
//       );
//     }
//   }, [deleteTemplateApiResponse]);

//   useEffect(() => {
//     if (searchText && searchText?.length > 2) {
//       console.log('Search Text : ', searchText);
//       setShowSearchCard(true);
//       getTemplatesSearchList('searchTerm');
//       // console.log('templateData = ', templateListData);
//     }
//     if (searchText?.length === 0) {
//       setIsSearchShow(false);
//     }
//   }, [searchText]);

//   useEffect(() => {
//     // If tab changed, set flag to show skeleton
//     if (prevTab !== selectedTab) {
//       setIsTabSwitching(true);
//       setPrevTab(selectedTab);
//     }
//   }, [selectedTab]);

//   useEffect(() => {
//     // Updating table data once API response is received
//     if (!getTemplateListDataResponse.isLoading) {
//       setIsTabSwitching(false); // Stop showing skeleton after data loads
//     }
//   }, [wabaTemplateList, getTemplateListDataResponse.isLoading]);

//   useEffect(() => {
//     if (appliedFilters && appliedFilters?.listInputItem) {
//       setAppliedFiltersState(appliedFilters?.listInputItem);
//     }
//   }, [appliedFilters]);

//   useEffect(() => {
//     console.log('appliedFilters : ', appliedFilters);
//     const getSelectedStatus = getSelectedIds(
//       ListInputItemOptions.TemplateStatus
//     );
//     const getSelectedCategory = getSelectedIds(
//       ListInputItemOptions.TemplateCategory
//     );
//     const getSelectedLanguage = getSelectedIds(ListInputItemOptions.Language);
//     console.log('getSelectedStatus : ', getSelectedStatus);
//     console.log('getSelectedCategory : ', getSelectedCategory);
//     console.log('getSelectedCategory : ', getSelectedLanguage);

//     const filters = {
//       status: getSelectedStatus as TemplateStatus[],
//       language: getSelectedLanguage as Languages[],
//       category: getSelectedCategory as TemplateCategory[],
//     };

//     handleGetTemplateList(filters);

//     // if (appliedFilters?.)
//   }, [appliedFilters]);

//   return (
//     <>
//       <div className="waba-templates-details">
//         <LinearGradientCard
//           cardStyle={{
//             marginTop: 12,
//             borderRadius: 4,
//             flex: 1,
//             zIndex: 1,
//           }}
//         >
//           <div style={{ paddingRight: 16, paddingLeft: 16 }}>
//             <CustomHeader
//               heading={{
//                 text: selectedWabaUser?.displayName,
//                 profilePic: selectedWabaUser?.displayName,
//                 backNavigation: true,
//               }}
//               left={['heading', 'text']}
//               right={[
//                 'search',
//                 'filter',
//                 'break',
//                 'refresh',
//                 'break',
//                 // 'columns',
//                 // 'calendar',
//                 ...(selectedTab === 1
//                   ? (['other', 'break'] as HeaderFeatures[])
//                   : []),
//                 'pagination',
//               ]}
//               tabs={{
//                 setSelectedTab: setSelectedTab,
//                 selectedTab: selectedTab,
//                 tabContent: tabs,
//                 tabStyles: selectedTab
//                   ? {
//                       backgroundColor: '#32A7E8 !important',
//                       color: 'white !important',
//                     }
//                   : {
//                       backgroundColor: 'transparent !important',
//                       color: 'black !important',
//                     },
//               }}
//               filter={{
//                 listInputItemOptions: [
//                   ListInputItemOptions.TemplateStatus,
//                   ListInputItemOptions.Language,
//                   ListInputItemOptions.TemplateCategory,
//                 ],
//                 stringInputItemOptions: [],
//               }}
//               pagination={{
//                 startRecord:
//                   (getTemplateListDataResponse?.data?.response?.page - 1) * 10 +
//                     1 || 0,
//                 endRecord:
//                   (getTemplateListDataResponse?.data?.response?.page - 1) * 10 +
//                     10 || 0,
//                 totalRecords:
//                   getTemplateListDataResponse?.data?.response?.total || 0,
//                 setPageNo: setPageNo,
//                 pageNo: pageNo,
//                 lastPage:
//                   getTemplateListDataResponse?.data?.response?.totalPages || 0,
//                 setPageSize: setPageSize,
//                 pageSize:
//                   getTemplateListDataResponse?.data?.response?.limit || 10,
//               }}
//               search={{
//                 renderSearchCard: renderSearchCard,
//                 handleKeyEnter: handleKeyEnter,
//                 showSearchCard: showSearchCard,
//                 searchData: searchTemplateApiResponse?.data?.wabaTemplates
//                   ? searchTemplateApiResponse?.data?.wabaTemplates
//                   : [],
//                 isLoading: searchTemplateApiResponse?.isLoading,
//                 onCancelSearch: () => dispatch(updateSearchKey('')),
//                 placeholderText:
//                   'Search by Template name, Template Category, Template Status',
//               }}
//               extraJSXElements={
//                 selectedTab
//                   ? [
//                       <CreateTemplate
//                         setInitialJson={setInitialJson}
//                         setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
//                       />,
//                     ]
//                   : []
//               }
//             />
//           </div>
//           <AppliedSmartFilterView />
//           <div className="waba-templates-details-table-wrapper">
//             {getTemplateListDataResponse?.isLoading &&
//             (tableData?.length === 0 || isTabSwitching) ? (
//               <div style={{ flex: 1, display: 'flex' }}>
//                 <TableSkeleton columnCount={5} />
//               </div>
//             ) : (
//               <AllInclusiveTable
//                 columns={columns}
//                 data={tableData || []}
//                 overrideCellWidth={true}
//                 customStyles={{
//                   borderTop: '1px solid #EEEFF2',
//                   borderBottom: '1px solid #EEEFF2',
//                 }}
//                 wrapperClassName={'fixTemplateActionColumn'}
//               />
//             )}
//           </div>
//         </LinearGradientCard>
//         <WabaTemplateDetails
//           whatsappTemplateDrawer={whatsappTemplateDrawer}
//           setWhatsappTemplateDrawer={setWhatsappTemplateDrawer}
//           initialJson={initialJson}
//           templateDetails={templateDetails}
//           setTemplateDetails={setTemplateDetails}
//           handleGetTemplateList={handleGetTemplateList}
//           templateCustom={templateCustom}
//           templateCustomResponse={templateCustomResponse}
//           updatedDate={updatedDate}
//           templateItemData={templateItemData}
//         />
//       </div>
//       <Toast
//         open={toastMsg.toast}
//         setToast={() =>
//           setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
//         }
//         title={toastMsg.title}
//         description={toastMsg.msg}
//         toastType={toastMsg.toastType}
//         extraComponents={toastMsg.extraComponents}
//       />
//     </>
//   );
// };
