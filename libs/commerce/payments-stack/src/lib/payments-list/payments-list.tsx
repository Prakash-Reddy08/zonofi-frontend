import React, { useState } from 'react';
import { AllInclusiveTable, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  PaymentList,
  ColumnKey,
  ColumnConfig,
  PaymentModeMappingEnum,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount, PaymentStatusCode } from '@zonofi/common';

interface PaymentsListProps {
  paymentsList: PaymentList[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  onOpenDetails: (id: string) => void;
}

export const PaymentsList: React.FC<PaymentsListProps> = ({
  paymentsList,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  onOpenDetails,
}) => {
  const [toast, setToast] = useState(false);

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  // getMapOfPaymentsModeCode(item?.paymentMode)
  const getRowCellDataMap = (PaymentsList: PaymentList[]) => {
    return PaymentsList.map((item: PaymentList) => {
      return {
        paymentId: {
          title: item?.paymentRefCode || '<Not Available>',
          image: null,
          isHyperLink: true,
          navigate: () =>
            // handleNavigate(
            //   item?.id
            //   // item?.paymentRefCode
            // ),
            onOpenDetails(item?.id),
        },
        docType: item?.doctype === 'PYMNT'
        ? 'Payment'
        : item?.doctype === 'CN'
        ? 'Credit Note'
        : '-',
        utr: item?.bankReference ?? '-',
        InstrumentNo:item?.instrumentNumber?? '-',
        referenceTransactionNumber:item?.referenceTransactionNumber??'-',
        paymentDate: moment(item?.paymentDate).format('Do MMM, YYYY'),
        customerName: {
          companyName: item?.customerName ? item.customerName : '-',
          profilePic: '',
          status: '',
          isHyperLink: false,
          onClick: () => {},
          textOverflowLimit: 25,
        },
        typeOfPayment:item?.paymentType ?? '-',
        modeOfPayment:
          Object.fromEntries(Object.entries(PaymentModeMappingEnum))[
            item?.paymentMode
          ] ?? '-',
        amount: getFormattedAmount(Number(item?.amountPaid)),
        status: <PaymentStatusTags paymentStatus={item?.status} />,
        action: (
          <div
            className=""
            style={{
              cursor: 'pointer',
              color: '#34a7e8',
              display: 'flex',
              gap: 10,
              alignItems: 'center',
            }}
            onClick={() => onOpenDetails(item?.id)}
          >
            <span className="seller-font-size-medium primary-font-semibold">
              View
            </span>
            <CustomSvg
              svg={SHARED_SVGS.Right}
              height={14}
              width={14}
              colors={{
                fill: '#32A7E8',
              }}
            />
          </div>
        ),
      };
    });
  };

  const columns = useReactTableCell(
    columnConfig,
    setSortBy,
    sortDirection,
    setSortDirection,
    SHARED_SVGS.SortIcon,
    handleNavigate
  );

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(paymentsList ?? []) ?? []}
      wrapperClassName="fixActionColumn"
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
