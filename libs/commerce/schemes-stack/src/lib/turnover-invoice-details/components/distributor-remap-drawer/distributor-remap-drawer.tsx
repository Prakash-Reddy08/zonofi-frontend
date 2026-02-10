import Drawer from '@mui/material/Drawer';
import { CustomHeader } from '@zonofi/seller-design-system';
import { Avatar, SHARED_SVGS, TableSkeleton } from '@zonofi/shared';
import React from 'react';
import './distributor-remap-drawer.scss';
import { useDistributorRemapDrawer } from './hooks/use-distributor-remap-drawer';
import { splitPhoneNumber } from '@zonofi/common';

interface DistributorRemapDrawerProps {
  open: boolean;
  onClose: () => void;
  invoiceName: string;
  invoiceId: string;
  invoiceNumber?: string;
  invoiceDate?: string;
  onSuccess?: () => void;
  setToastObj: (val: {
    displayToast: boolean;
    toastMessage: string;
    type: 'success' | 'error';
  }) => void;
}

export const DistributorRemapDrawer: React.FC<DistributorRemapDrawerProps> = ({
  open,
  onClose,
  invoiceName,
  invoiceId,
  invoiceNumber,
  invoiceDate,
  onSuccess,
  setToastObj,
}) => {
  const {
    cfas,
    isLoading,
    onSearchCfaLocations,
    onClearSearch,
    pageNo,
    pageSize,
    pagination,
    setPageNo,
    setPageSize,
    handleReplaceCfa,
    isUpdating,
  } = useDistributorRemapDrawer({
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
      <div className="distributor-remap-drawer">
        <div className="distributor-remap-drawer-header">
          <div className="distributor-remap-drawer-header-left">
            <CustomHeader
              left={['other']}
              right={['search', 'break', 'pagination']}
              search={{
                placeholderText: 'Search CFA Locations',
                handleKeyEnter: onSearchCfaLocations,
                onCancelSearch: onClearSearch,
                showEnterIcon: true,
                searchActiveScreen: 'distributor-remap-drawer',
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
                <div className="distributor-remap-drawer-header-text">
                  <span className="distributor-remap-drawer-header-text-heading primary-font-semibold">
                    Remap Distributor / CFA
                  </span>
                  <span className="distributor-remap-drawer-header-text-description primary-font-regular">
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
        <div className="distributor-remap-drawer-body">
          <div className="distributor-remap-drawer-body-table">
            {isLoading ? (
              <TableSkeleton columnCount={2} />
            ) : (
              <>
                <div className="distributor-remap-drawer-body-table-header">
                  <span className="distributor-remap-drawer-body-table-header-firmName primary-font-semibold">
                    Firm Name
                  </span>
                  <span className="distributor-remap-drawer-body-table-header-actions primary-font-semibold">
                    Actions
                  </span>
                </div>
                <div className="distributor-remap-drawer-body-table-items">
                  {cfas?.map((cfa) => {
                    const phone = splitPhoneNumber(cfa?.phone ?? '-');
                    const mobileNumber =
                      `${phone?.dialCode} ${phone?.phone}`.trim();
                    return (
                      <div className="distributor-item">
                        <div className="distributor-item-firmName">
                          <Avatar title={cfa?.supplierName} />
                          <div className="distributor-item-firmName-details">
                            <span className="distributor-item-firmName-details-heading primary-font-regular">
                              {cfa?.supplierName}
                            </span>
                            <span className="distributor-item-firmName-details-text primary-font-regular">
                              {`${mobileNumber || '-'} • ${cfa?.GSTNumber || '-'}`}
                            </span>
                            <span className="distributor-item-firmName-details-text primary-font-regular">
                              {cfa?.cfaAddress || '-'}
                            </span>
                          </div>
                        </div>
                        <div className="distributor-item-actions">
                          <button
                            className="distributor-item-actions-button primary-font-semibold"
                            onClick={async () => {
                              try {
                                await handleReplaceCfa(
                                  {
                                    id: cfa.id,
                                    supplierName: cfa.supplierName,
                                    cfaAddress: cfa.cfaAddress,
                                    phone: cfa.phone,
                                    email: cfa.email,
                                    GSTNumber: cfa.GSTNumber,
                                  },
                                  invoiceNumber,
                                  invoiceDate
                                );
                                onClose();
                              } catch (error) {
                                console.error('Failed to replace CFA:', error);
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
