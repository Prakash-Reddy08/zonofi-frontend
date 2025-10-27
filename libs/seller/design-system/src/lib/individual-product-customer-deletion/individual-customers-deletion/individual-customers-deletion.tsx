import { DrawerWrapperNew } from '@zonofi/zo-components';
import React from 'react';
import { DeleteStatusEnum, SiftScreenEnum } from '@zonofi/seller-rtk-store';
import '../individual-product-customer-deletion.scss';
import { AllInclusiveTable, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import { AppliedSmartFilterView } from '../../applied-smart-filter-view/applied-smart-filter-view';
import CustomHeader from '../../custom-header/custom-header';

import { EmptyView } from '@zonofi/commerce-design-system';
import { useIndividualCustomersDeletion } from './use-individual-customers-deletion';
import { IndividualProductCustomerDeletionFooter } from '../components/individual-product-customer-deletion.footer';
import { IndividualHeader } from '../individual-header';
import { IOSSwitch } from '../../IossSwitch';

interface IndividualCustomersDeletionsProps {
  drawerOpen: boolean;
  onClose: () => void;
  type: DeleteStatusEnum;
  setDeletionStatus: React.Dispatch<React.SetStateAction<DeleteStatusEnum>>;
}
export const IndividualCustomersDeletions = ({
  drawerOpen,
  onClose,
  type,
  setDeletionStatus,
}: IndividualCustomersDeletionsProps) => {
  const customerHeader = useIndividualCustomersDeletion({ type });
  const {
    pageNo,
    setPageNo,
    pageSize,
    setPageSize,
    customFilterList,
    customerDetails,
    isLoading,
    columns,
    getCustomerData,
    selectedList,
    setSelectedList,
    onDeleteCustomers,
    onSearchSelectEnter,
    handleClearSelection,
    customersListResponse,
    showSelect,
    setShowSelect,
  } = customerHeader;

  return (
    <DrawerWrapperNew
      width="838px"
      open={drawerOpen}
      onClose={onClose}
      variant="default"
    >
      <div className="individual-deletion">
        <IndividualHeader
          type={type}
          closeAction={() => {
            onClose();
          }}
          prevScreen={() =>
            setDeletionStatus(DeleteStatusEnum.INDIVIDUALCUSTOMER)
          }
        />
        <div className="individual-deletion-body">
          <div className="individual-deletion-body-warning-container">
            <img
              src={SHARED_SVGS.InfoIconBlack}
              alt="info icon"
              width={16}
              height={16}
            />
            <span className="individual-deletion-body-warning-container-text primary-font-regular">
              Warning :This will permanently delete selected Customers. This
              action cannot be undone
            </span>
          </div>
          <div className="individual-deletion-body-table">
            <div>
              {type === DeleteStatusEnum.INDIVIDUALCUSTOMER && (
                <>
                  <div
                    style={{
                      backgroundColor: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      borderRadius: '12px 12px 0px 0px',
                      padding: '7px 16px',
                      justifyContent: 'space-between',
                      borderBottom: '1px solid #D9D9D9',
                      position: 'relative',
                    }}
                  >
                    <CustomHeader
                      left={['heading']}
                      right={[
                        'search',
                        'filter',
                        'other',
                        'break',
                        'pagination',
                      ]}
                      heading={{
                        text:
                          type === DeleteStatusEnum.INDIVIDUALCUSTOMER
                            ? 'Customers'
                            : 'Products',
                        fontSize: 14,
                      }}
                      pagination={{
                        startRecord:
                          customersListResponse?.data?.startRecord || 0,
                        endRecord: customersListResponse?.data?.endRecord || 0,
                        totalRecords:
                          customersListResponse?.data?.totalCount ?? 0,
                        setPageNo: setPageNo,
                        pageNo: pageNo,
                        lastPage: Math.ceil(
                          customersListResponse?.data?.totalCount ??
                            0 / pageSize
                        ),
                        setPageSize: setPageSize,
                        pageSize: pageSize,
                      }}
                      extraJSXElements={[
                        <div className="show-select-container">
                          <IOSSwitch
                            checked={showSelect}
                            onChange={(e) => {
                              setShowSelect(!showSelect);
                            }}
                          />
                          <span className="show-select-container-text primary-font-regular">
                            Show Selected
                          </span>
                        </div>,
                      ]}
                      SiftScreenType={SiftScreenEnum.PRODUCTS_SCREEN}
                      search={{
                        placeholderText: 'Search a customer Name',

                        // searchActiveScreen: 'campaignAddProducts',
                        handleKeyEnter: onSearchSelectEnter,

                        showEnterIcon: true,
                        onCancelSearch: handleClearSelection,
                      }}
                      filter={customFilterList}
                    />
                  </div>
                  <AppliedSmartFilterView />
                </>
              )}
            </div>
            {customersListResponse?.isLoading ? (
              <div style={{ flex: 1, display: 'flex', minHeight: '100%' }}>
                <TableSkeleton columnCount={3} />
              </div>
            ) : (
                showSelect
                  ? selectedList?.length === 0
                  : customerDetails?.length === 0
              ) ? (
              <EmptyView
                header={
                  showSelect
                    ? 'Selected customer not found'
                    : 'Customer not found'
                }
                image={''}
              />
            ) : (
              <AllInclusiveTable
                columns={columns}
                data={getCustomerData()}
                wrapperClassName={'fixActionColumn individual-data-table'}
                overrideCellWidth={true}
                customStyles={{
                  borderTop: '1px solid #EEEFF2',
                  borderBottom: '1px solid #EEEFF2',
                }}
                tableContainerStyles={{
                  height: '100%',
                }}
              />
            )}
          </div>
        </div>
      </div>
      {selectedList?.length > 0 && (
        <IndividualProductCustomerDeletionFooter
          selectedIds={selectedList ?? []}
          setSelectedIds={setSelectedList}
          updatePreview={() => {
            setDeletionStatus(DeleteStatusEnum.PREVIEWCUSTOMER);
          }}
          type={type}
          deleteCustomers={() => {
            onDeleteCustomers();

            onClose();
          }}
        />
      )}
    </DrawerWrapperNew>
  );
};
