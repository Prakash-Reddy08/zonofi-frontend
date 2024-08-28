import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import {
  AllInclusiveTable,
  SHARED_SVGS,
  TableSkeleton,
  ThemeContext,
} from '@zonofi/shared';
import React, { useContext, useEffect, useMemo, useState } from 'react';
import Footer from './footer';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncLedgerConfig } from '../configs/ledger';
import { getFormattedAmount } from '@zonofi/common';
import { MappingStatusTag } from '../common/mapping-status-tag';
import {
  BulkImportDataRecord,
  ErrorVariants,
  dispatch,
  showToast,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
} from '@zonofi/seller-rtk-store';
import { useSearchParams } from 'react-router-dom';

interface LedgerProps {
  onContinue: () => any;
  uploadBatchId: string;
}

export const Ledger: React.FC<LedgerProps> = ({
  onContinue,
  uploadBatchId,
}) => {
  const [params] = useSearchParams();
  const erpBatchStatus = params?.get('status');
  const { theme } = useContext(ThemeContext);

  const [pageSize, setPageSize] = useState(20);
  const [pageNo, setPageNo] = useState(1);
  const [editedRecords, setEditedRecords] = useState<
    Record<string, BulkImportDataRecord>
  >({});

  const [getLedgerPreviewAPI, getLedgerPreviewAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();

  const onSelectPage = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };

  const onConfirm = () => {
    updateRecordAPI({
      uploadBatchId,
      body: Object.keys(editedRecords)?.map((key) => {
        const value = editedRecords[key];
        return {
          id: value?.id,
          toBeProcessed: value?.toBeProcessed,
        };
      }),
      params: {
        isConfirmed: true,
      },
    });
  };

  const verifyAndUpdate = (editedRecord: BulkImportDataRecord) => {
    const originalRecord = getLedgerPreviewAPIResponse?.data?.records?.filter(
      (i) => i?.id === editedRecord?.id
    )?.[0];
    const isEdited =
      originalRecord?.toBeProcessed !== editedRecord?.toBeProcessed ||
      originalRecord?.mapping_selected !== editedRecord?.mapping_selected ||
      originalRecord?.mapping_status !== editedRecord?.mapping_status;

    if (isEdited) {
      setEditedRecords((prevState) => ({
        ...prevState,
        [editedRecord?.id]: editedRecord,
      }));
    } else {
      setEditedRecords((prevState) => {
        const newState = { ...prevState };
        delete newState[editedRecord?.id];
        return newState;
      });
    }
  };

  const toggleSelection = (item: BulkImportDataRecord) => {
    let temp = { ...item };
    temp = { ...temp, toBeProcessed: !item?.toBeProcessed };
    verifyAndUpdate(temp);
  };

  const renderCheckbox = (item: any) => {
    return (
      <img
        alt="checkbox"
        className="erp-sync-checkbox"
        src={
          item?.toBeProcessed
            ? SHARED_SVGS.CheckBoxZonoBlue
            : SHARED_SVGS.CheckBoxDefault
        }
        onClick={() => erpBatchStatus !== 'COMPLETED' && toggleSelection(item)}
        style={{
          padding: '0px 32px',
          opacity: erpBatchStatus !== 'COMPLETED' ? 1 : 0.5,
        }}
      />
    );
  };

  const columns = useReactTableCell(
    ERPDataSyncLedgerConfig,
    () => {},
    '',
    () => {},
    ''
  );

  const getColumnData = () => {
    return getLedgerPreviewAPIResponse?.data?.records?.map((item, index) => {
      let isEdited = editedRecords?.[item?.id];

      if (isEdited) {
        item = editedRecords[item?.id];
      }

      return {
        sNo: index + 1,
        updateData: renderCheckbox(item),
        paymentId: item?.docNumber,
        paymentDate: item?.transactionDate,
        customerName: item?.customerFirmName,
        transactionType: item?.transactionType,
        amountPaid: getFormattedAmount(Number(item?.transactionAmount)),
        transactionRefNo: item?.transactionReferenceCode,
        noOfInvoices: '-',
        mappingStatus: (
          <MappingStatusTag status={item?.mapping_status} entity="LEDGER" />
        ),
      };
    });
  };

  const mappedValue = useMemo(() => {
    return getLedgerPreviewAPIResponse?.data?.records?.filter((i) => {
      let isEdited = editedRecords?.[i?.id];

      if (isEdited) {
        i = editedRecords[i?.id];
      }

      return i?.mapping_selected && i?.mapping_selected?.length !== 0;
    })?.length;
  }, [getLedgerPreviewAPIResponse, editedRecords]);

  const isModalBtnDisable = useMemo(() => {
    return updateRecordAPIResponse?.isLoading;
  }, [updateRecordAPIResponse]);

  useEffect(() => {
    if (uploadBatchId) {
      getLedgerPreviewAPI({
        uploadBatchId: uploadBatchId,
        params: {
          entity: 'LEDGER_DETAILS',
          pageNo: pageNo,
          pageSize: pageSize,
        },
      });
    }
  }, [uploadBatchId, pageNo, pageSize]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      onContinue();
    } else if (updateRecordAPIResponse?.isError) {
      dispatch(
        showToast({
          canDisplay: true,
          message: 'Something went wrong!',
          responseStatus: 'Error',
          type: ErrorVariants.DANGER,
        })
      );
    }
  }, [updateRecordAPIResponse]);

  console.log('editedRecords: ', editedRecords);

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
          left={['heading']}
          right={['pagination']}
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
                overrideCellWidth={true}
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
                  erpBatchStatus === 'COMPLETED' ? 'Done' : undefined
                }
                onClickFirstButton={onContinue}
                secondButtonText={
                  erpBatchStatus === 'COMPLETED'
                    ? undefined
                    : updateRecordAPIResponse?.isLoading
                    ? 'Please Wait...'
                    : 'Done'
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
                  erpBatchStatus === 'COMPLETED'
                    ? undefined
                    : 'Confirm & Continue'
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
    </>
  );
};
