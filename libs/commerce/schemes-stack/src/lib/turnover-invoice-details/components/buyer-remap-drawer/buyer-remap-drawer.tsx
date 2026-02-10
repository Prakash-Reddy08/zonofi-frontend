import Drawer from '@mui/material/Drawer';
import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { Avatar, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import './buyer-remap-drawer.scss';
import { useBuyerRemapDrawer } from './hooks/use-buyer-remap-drawer';
import { splitPhoneNumber } from '@zonofi/common';
import {
  ListInputItemOptions,
  SiftScreenEnum,
  StringInputItemOptions,
  TreeInputItemOptions,
} from '@zonofi/seller-rtk-store';

interface BuyerRemapDrawerProps {
  open: boolean;
  onClose: () => void;
  invoiceName: string;
  invoiceId: string;
  onSuccess?: () => void;
  setToastObj: (val: {
    displayToast: boolean;
    toastMessage: string;
    type: 'success' | 'error';
  }) => void;
}

export const BuyerRemapDrawer: React.FC<BuyerRemapDrawerProps> = ({
  open,
  onClose,
  invoiceName,
  invoiceId,
  onSuccess,
  setToastObj,
}) => {
  const {
    customers,
    isLoading,
    onSearchBuyer,
    onClearSearch,
    pageNo,
    pageSize,
    pagination,
    setPageNo,
    setPageSize,
    handleReplaceBuyer,
    isUpdating,
  } = useBuyerRemapDrawer({
    open: open,
    invoiceId: invoiceId,
    onSuccess: onSuccess,
    setToastObj: setToastObj,
  });

  return (
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: {
          width: '50%',
          overflowX: 'hidden',
          zIndex: 999999,
          display: 'flex',
          flexDirection: 'column',
        },
      }}
    >
      <div className="buyer-remap-drawer">
        <div className="buyer-remap-drawer-header">
          <div className="buyer-remap-drawer-header-left">
            <CustomHeader
              left={['other']}
              right={['search', 'filter', 'break', 'pagination']}
              search={{
                placeholderText: 'Search Buyer',
                handleKeyEnter: onSearchBuyer,
                onCancelSearch: onClearSearch,
                showEnterIcon: true,
                searchActiveScreen: 'buyer-remap-drawer',
              }}
              SiftScreenType={SiftScreenEnum.CUSTOMER_SCREEN}
              filter={{
                listInputItemOptions: [
                  ListInputItemOptions.cfa,
                  ListInputItemOptions.divisions,
                  // ListInputItemOptions.groups,
                  ListInputItemOptions.customerStatus,
                ],
                stringInputItemOptions: [
                  StringInputItemOptions.customerCode,
                  StringInputItemOptions.mobileNumber,
                ],
                treeInputItemOptions: [
                  TreeInputItemOptions.threadRoutes,
                  TreeInputItemOptions.threadSegments,
                  TreeInputItemOptions.threadCustomerLifeCycleGroups,
                  TreeInputItemOptions.threadDynamicSegments,
                ],
              }}
              pagination={{
                startRecord: pagination?.startRecord,
                endRecord: pagination?.endRecord,
                pageNo: pageNo,
                setPageNo: setPageNo,
                lastPage: Math.ceil(pagination?.totalRecords / pageSize),
                totalRecords: pagination?.totalRecords,
                pageSize: pageSize,
                setPageSize: setPageSize,
              }}
              extraJSXElements={[
                <div className="buyer-remap-drawer-header-text">
                  <span className="buyer-remap-drawer-header-text-heading primary-font-semibold">
                    Remap Buyer
                  </span>
                  <span className="buyer-remap-drawer-header-text-description primary-font-regular">
                    {invoiceName}
                  </span>
                </div>,
              ]}
            />
          </div>
          <img
            src={SHARED_SVGS.CloseIconNew}
            alt=""
            className="close-drawer-icon"
            onClick={onClose}
          />
        </div>
        <AppliedSmartFilterView />
        <div className="buyer-remap-drawer-body">
          <div className="buyer-remap-drawer-body-table">
            {isLoading ? (
              <TableSkeleton columnCount={2} />
            ) : (
              <>
                <div className="buyer-remap-drawer-body-table-header">
                  <span className="buyer-remap-drawer-body-table-header-firmName primary-font-semibold">
                    Firm Name
                  </span>
                  <span className="buyer-remap-drawer-body-table-header-actions primary-font-semibold">
                    Actions
                  </span>
                </div>
                <div className="buyer-remap-drawer-body-table-items">
                  {customers?.map((customer) => {
                    const phone = splitPhoneNumber(customer?.mobile ?? '');
                    const mobileNumber =
                      `${phone?.dialCode} ${phone?.phone}`.trim();
                    return (
                      <div className="buyer-item">
                        <div className="buyer-item-firmName">
                          <Avatar title={customer?.companyName} />
                          <div className="buyer-item-firmName-details">
                            <span className="buyer-item-firmName-details-heading primary-font-regular">
                              {customer?.companyName}
                            </span>
                            <span className="buyer-item-firmName-details-text primary-font-regular">
                              {`${customer?.name ?? '-'} • ${mobileNumber}`}
                            </span>
                          </div>
                        </div>
                        <div className="buyer-item-actions">
                          <button
                            className="buyer-item-actions-button primary-font-semibold"
                            onClick={async () => {
                              try {
                                await handleReplaceBuyer({
                                  id: customer.id,
                                  companyName: customer.companyName,
                                  name: customer.name,
                                  address: customer.address,
                                  gstin: customer.gstin,
                                  email: customer?.email,
                                  phone: customer?.phone,
                                });
                                onClose();
                              } catch (error) {
                                console.error(
                                  'Failed to replace buyer:',
                                  error
                                );
                                // You might want to show an error toast here
                              }
                            }}
                            disabled={isUpdating}
                          >
                            {isUpdating ? 'Replacing...' : 'Replace'}
                          </button>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </>
            )}
          </div>
        </div>
      </div>
    </Drawer>
  );
};
