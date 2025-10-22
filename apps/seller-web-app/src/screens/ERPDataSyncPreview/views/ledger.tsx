import {
  AppliedSmartFilterView,
  CustomHeader,
  HeaderFeatures,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  TableSkeleton,
  ThemeContext,
  SHARED_SVGS,
} from '@zonofi/shared';
import React, { useContext, useMemo } from 'react';
import Footer from './footer';
import { useSearchParams } from 'react-router-dom';
import { useErpLedgerView } from '../hooks/use-erp-ledger-view';
import {
  BulkImportStatus,
  ListInputItemOptions,
} from '@zonofi/seller-rtk-store';
import { LedgerListDrawer } from '@zonofi/commerce-ledger-stack';
import { camelCase, startCase } from 'lodash';

interface LedgerProps {
  onContinue: () => any;
  uploadBatchId: string;
  isLastPage: boolean;
}

export const Ledger: React.FC<LedgerProps> = ({
  onContinue,
  uploadBatchId,
  isLastPage,
}) => {
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const { theme } = useContext(ThemeContext);

  const {
    pageNo,
    pageSize,
    setPageNo,
    onSelectPage,
    getLedgerPreviewAPIResponse,
    columns,
    getColumnData,
    mappedValue,
    isModalBtnDisable,
    onConfirm,
    updateRecordAPIResponse,
    openConfirmationModal,
    openPaymentListDrawer,
    setOpenConfirmationModal,
    setOpenPaymentListDrawer,
    onSelectLedger,
    getUploadedFileData,
    selectedTab,
    setSelectedTab,
    tabs,
  } = useErpLedgerView(onContinue, uploadBatchId);
  const tableHeaderRightItems = useMemo(() => {
    const items: HeaderFeatures[] = [
      'search',
      'newDownload',
      'break',
      'pagination',
    ];
    if (
      erpBatchStatus === BulkImportStatus.COMPLETED ||
      erpBatchStatus === BulkImportStatus.FAILED ||
      erpBatchStatus === BulkImportStatus.CONFIRMED ||
      erpBatchStatus === BulkImportStatus.PROCESSING
    ) {
      items.splice(2, 0, 'filter');
    }
    return items;
  }, [erpBatchStatus]);
  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Ledger', fontSize: 16 }}
          subHeading={{
            text: 'Below are the transactions from the file.',
            textColor: '#44546F',
            fontSize: 16,
          }}
          left={['tabs']}
          right={tableHeaderRightItems}
          pagination={{
            startRecord: getLedgerPreviewAPIResponse?.data?.startRecord ?? 0,
            endRecord: getLedgerPreviewAPIResponse?.data?.endRecord ?? 0,
            totalRecords: getLedgerPreviewAPIResponse?.data?.totalRecords ?? 0,
            pageNo: pageNo,
            setPageNo: setPageNo,
            lastPage: Math.ceil(
              getLedgerPreviewAPIResponse?.data?.totalRecords / pageSize
            ),
            setPageSize: onSelectPage,
            pageSize: pageSize,
          }}
          filter={{
            listInputItemOptions: [ListInputItemOptions.erpTaskStatus],
          }}
          search={{}}
          download={{
            onClick: () => {
              getUploadedFileData({
                uploadBatchId: uploadBatchId,
              });
            },
          }}
          tabs={{
            tabContent: tabs?.map((name) => startCase(camelCase(name))) || [],
            selectedTab,
            setSelectedTab: (number) => {
              setSelectedTab(number);
            },
          }}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        {getLedgerPreviewAPIResponse?.isFetching ||
        getLedgerPreviewAPIResponse?.isLoading ? (
          <TableSkeleton columnCount={5} />
        ) : getLedgerPreviewAPIResponse?.isSuccess ? (
          getLedgerPreviewAPIResponse?.data?.records?.length !== 0 ? (
            <>
              <AllInclusiveTable
                headerPaddingLeft={32}
                rowPaddingLeft={32}
                columns={columns}
                data={getColumnData() || []}
                wrapperClassName={'fixActionColumn'}
              />
              <Footer
                progressBar={{
                  totalValue:
                    getLedgerPreviewAPIResponse?.data?.records?.length,
                  mappedValue: mappedValue,
                }}
                firstButtonText={
                  !['COMPLETED'].includes(erpBatchStatus) ? 'Done' : undefined
                }
                onClickFirstButton={onContinue}
                secondButtonText={
                  ['COMPLETED'].includes(erpBatchStatus)
                    ? undefined
                    : updateRecordAPIResponse?.isLoading
                      ? 'Please Wait...'
                      : isLastPage
                        ? ['COMPLETED'].includes(erpBatchStatus)
                          ? undefined
                          : 'Done'
                        : 'Confirm & Continue'
                }
                onClickSecondButton={onConfirm}
              />
            </>
          ) : (
            <>
              <div className="erp-error-screen">
                <span style={theme.fontConfig.regular}>No records found</span>
              </div>
              <Footer
                secondButtonText={
                  erpBatchStatus === 'COMPLETED' ? undefined : 'Done'
                }
                onClickSecondButton={isModalBtnDisable ? null : onConfirm}
              />
            </>
          )
        ) : getLedgerPreviewAPIResponse?.isError ? (
          <div className="erp-error-screen">
            <span style={theme.fontConfig.regular}>Something went wrong!</span>
          </div>
        ) : null}
      </div>

      <LedgerListDrawer
        open={openPaymentListDrawer?.open}
        onClose={() =>
          setOpenPaymentListDrawer({
            open: false,
            editingRecord: null,
          })
        }
        headingText="View All Ledgers"
        onSelect={(selectedLedger) => onSelectLedger(selectedLedger)}
      />
    </>
  );
};
