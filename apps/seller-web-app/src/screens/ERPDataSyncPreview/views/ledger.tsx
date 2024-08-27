import {
  AppliedSmartFilterView,
  CustomHeader,
} from '@zonofi/seller-design-system';
import { AllInclusiveTable, SHARED_SVGS } from '@zonofi/shared';
import React from 'react';
import Footer from './footer';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { ERPDataSyncLedgerConfig } from '../configs/ledger';
import dummyData from './dummyData';
import { getFormattedAmount } from '@zonofi/common';
import { MappingStatusTag } from './mapping-status-tag';
import { BulkRecordMappingStatus } from '@zonofi/seller-rtk-store';

export const Ledger: React.FC<{
  onContinue: () => any;
}> = ({ onContinue }) => {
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
        onClick={() => {}}
        style={{
          padding: '0px 32px',
          opacity: 1,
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
    return dummyData?.map(
      (
        item: {
          paymentId: string;
          paymentDate: string;
          customerName: string;
          transactionType: string;
          amountPaid: number;
          mapping_status: BulkRecordMappingStatus;
        },
        index
      ) => {
        return {
          sNo: index + 1,
          updateData: renderCheckbox(item),
          paymentId: item?.paymentId,
          paymentDate: item?.paymentDate,
          customerName: item?.customerName,
          transactionType: item?.transactionType,
          amountPaid: getFormattedAmount(item?.amountPaid),
          mappingStatus: (
            <MappingStatusTag status={item?.mapping_status} entity="LEDGER" />
          ),
        };
      }
    );
  };

  return (
    <>
      <div className="erp-sync-preview-custom-header">
        <CustomHeader
          customHeight={50}
          heading={{ text: 'Ledger', fontSize: 16 }}
          subHeading={{
            text: 'Below are the payments from the file.',
            textColor: '#44546F',
            fontSize: 16,
          }}
          left={['heading']}
          right={[]}
        />
      </div>
      <div style={{ zIndex: 1, position: 'relative' }}>
        <AppliedSmartFilterView />
      </div>
      <div className="invoice-table">
        <AllInclusiveTable
          headerPaddingLeft={32}
          rowPaddingLeft={32}
          overrideCellWidth={true}
          columns={columns}
          data={getColumnData() || []}
          wrapperClassName={'fixActionColumn'}
        />
        <Footer secondButtonText={'Next'} onClickSecondButton={onContinue} />
      </div>
    </>
  );
};
