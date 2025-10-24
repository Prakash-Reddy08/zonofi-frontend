// import { DrawerWrapperNew } from '@zonofi/zo-components';
// import React from 'react';
// import { IndividualHeader } from './individual-header';
// import { DeleteStatusEnum, SiftScreenEnum } from '@zonofi/seller-rtk-store';
// import './individual-product-customer-deletion.scss';
// import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
// import { AppliedSmartFilterView } from '../applied-smart-filter-view/applied-smart-filter-view';
// import CustomHeader from '../custom-header/custom-header';

// import { EmptyView } from '@zonofi/commerce-design-system';
// import { IndividualProductCustomerDeletionFooter } from './components/individual-product-customer-deletion.footer';
// import { useIndividualCustomersDeletion } from './components/use-individual-customers-deletion';
// import { useIndividualProductsDeletionProps } from './components/use-individual-products-deletion';

// interface IndividualProductCustomerDeletionProps {
//   drawerOpen: boolean;
//   onClose: () => void;
//   type: DeleteStatusEnum;
//   setDeletionStatus: React.Dispatch<React.SetStateAction<DeleteStatusEnum>>;
// }
// export const IndividualProductCustomerDeletion = ({
//   drawerOpen,
//   onClose,
//   type,
//   setDeletionStatus,
// }: IndividualProductCustomerDeletionProps) => {
//   const customerHeader = useIndividualCustomersDeletion({ type });
//   const {
//     pageNo,
//     setPageNo,
//     pageSize,
//     setPageSize,
//     customFilterList,
//     customerDetails,
//     isLoading,
//     columns,
//     getCustomerData,
//     selectedList,
//     setSelectedList,
//     onDeleteCustomers,
//     onSearchSelectEnter,
//     handleClearSelection,
//     customersListResponse,
//   } = customerHeader;

//   const productHeader = useIndividualProductsDeletionProps({ type });
//   const {
//     productpageNo,
//     setProductsetPageNo,
//     productpageSize,
//     setProductPageSize,
//     getProductListData,
//     getProducts,
//     productColumn,
//     productsResponse,
//     selectedProductVariants,
//   } = productHeader;

//   const paginationStatus = DeleteStatusEnum.INDIVIDUALCUSTOMER
//     ? customersListResponse
//     : productsResponse;

//   const isCustomer = type === DeleteStatusEnum.INDIVIDUALCUSTOMER;

//   return (
//     <DrawerWrapperNew
//       width="838px"
//       open={drawerOpen}
//       onClose={onClose}
//       variant="default"
//     >
//       <div className="individual-deletion">
//         <IndividualHeader
//           type={type}
//           closeAction={() => {
//             onClose();
//           }}
//           prevScreen={() =>
//             type === DeleteStatusEnum.PREVIEWPRODUCT
//               ? setDeletionStatus(DeleteStatusEnum.INDIVIDUALPRODUCT)
//               : setDeletionStatus(DeleteStatusEnum.INDIVIDUALCUSTOMER)
//           }
//         />
//         <div className="individual-deletion-body">
//           <div className="individual-deletion-body-warning-container">
//             <img
//               src={SHARED_SVGS.Info}
//               alt="info icon"
//               width={16}
//               height={16}
//             />
//             <span className="individual-deletion-body-warning-container-text primary-font-regular">
//               Warning :This will permanently delete selected{' '}
//               {DeleteStatusEnum.INDIVIDUALCUSTOMER ? 'Customers' : 'Products'}.
//               This action cannot be undone
//             </span>
//           </div>
//           <div className="individual-deletion-body-table">
//             <div>
//               {(type === DeleteStatusEnum.INDIVIDUALPRODUCT ||
//                 type === DeleteStatusEnum.INDIVIDUALCUSTOMER) && (
//                 <>
//                   <div
//                     style={{
//                       backgroundColor: '#fff',
//                       display: 'flex',
//                       alignItems: 'center',
//                       borderRadius: '12px 12px 0px 0px',
//                       padding: '7px 16px',
//                       justifyContent: 'space-between',
//                       borderBottom: '1px solid #D9D9D9',
//                       position: 'relative',
//                     }}
//                   >
//                     <CustomHeader
//                       left={['heading']}
//                       right={['search', 'filter', 'break', 'pagination']}
//                       heading={{
//                         text:
//                           type === DeleteStatusEnum.INDIVIDUALCUSTOMER
//                             ? 'Customers'
//                             : 'Products',
//                         fontSize: 14,
//                       }}
//                       pagination={{
//                         startRecord: paginationStatus?.data?.startRecord || 0,
//                         endRecord: paginationStatus?.data?.endRecord || 0,
//                         totalRecords: isCustomer
//                           ? customersListResponse?.data?.totalCount ?? 0
//                           : productsResponse?.data?.total ?? (0 || 0),
//                         setPageNo: isCustomer ? setPageNo : setProductsetPageNo,
//                         pageNo: isCustomer ? pageNo : productpageNo,
//                         lastPage: Math.ceil(
//                           (isCustomer
//                             ? customersListResponse?.data?.totalCount ?? 0
//                             : productsResponse?.data?.total ?? (0 || 0)) /
//                             (isCustomer ? pageSize : productpageSize)
//                         ),
//                         setPageSize: isCustomer
//                           ? setPageSize
//                           : setProductPageSize,
//                         pageSize: isCustomer ? pageSize : productpageSize,
//                       }}
//                       SiftScreenType={SiftScreenEnum.PRODUCTS_SCREEN}
//                       search={{
//                         placeholderText: isCustomer
//                           ? 'Search a customer Name'
//                           : 'Search by Product Name',
//                         // searchActiveScreen: 'campaignAddProducts',
//                         handleKeyEnter: isCustomer
//                           ? onSearchSelectEnter
//                           : getProducts,
//                         showEnterIcon: true,
//                         onCancelSearch: isCustomer
//                           ? handleClearSelection
//                           : getProducts,
//                       }}
//                       filter={customFilterList}
//                     />
//                   </div>
//                   <AppliedSmartFilterView />
//                 </>
//               )}
//             </div>
//             {isLoading ? (
//               <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
//                 <TableSkeleton columnCount={3} />
//               </div>
//             ) : customerDetails?.length === 0 ? (
//               <EmptyView header={'Customer not found'} image={''} />
//             ) : (
//               <AllInclusiveTable
//                 columns={isCustomer ? columns : productColumn}
//                 data={isCustomer ? getCustomerData() : getProductListData()}
//                 wrapperClassName={'fixActionColumn individual-data-table'}
//                 overrideCellWidth={true}
//                 customStyles={{
//                   borderTop: '1px solid #EEEFF2',
//                   borderBottom: '1px solid #EEEFF2',
//                 }}
//                 tableContainerStyles={{
//                   height: '100%',
//                 }}
//               />
//             )}
//           </div>
//         </div>
//       </div>
//       {(selectedList?.length > 0 || selectedProductVariants?.length > 0) && (
//         <IndividualProductCustomerDeletionFooter
//           selectedIds={selectedList ?? []}
//           setSelectedIds={setSelectedList}
//           updatePreview={() => {
//             if (type === DeleteStatusEnum.INDIVIDUALPRODUCT) {
//               setDeletionStatus(DeleteStatusEnum.PREVIEWPRODUCT);
//             } else if (type === DeleteStatusEnum.INDIVIDUALCUSTOMER) {
//               setDeletionStatus(DeleteStatusEnum.PREVIEWCUSTOMER);
//             }
//           }}
//           type={type}
//           deleteCustomers={() => {
//             if (DeleteStatusEnum.PREVIEWCUSTOMER) {
//               onDeleteCustomers();
//             }

//             onClose();
//           }}
//         />
//       )}
//     </DrawerWrapperNew>
//   );
// };
