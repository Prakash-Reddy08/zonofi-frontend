import React, { useRef, useState, useEffect } from 'react';
import { AllInclusiveTable, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { PaymentList, ColumnKey, ColumnConfig } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount, PaymentStatusCode } from '@zonofi/common';
import './payments-list.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { Tooltip } from '@mui/material';

interface PaymentsListProps {
  paymentsList: PaymentList[];
  columnConfig: Record<ColumnKey, ColumnConfig>;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  onOpenDetails: (id: string, name: string) => void;
  selectedPaymentIds: string[];
  setSelectedPaymentIds: React.Dispatch<React.SetStateAction<string[]>>;
  checkBoxEnable: boolean;
}

export const PaymentsList: React.FC<PaymentsListProps> = ({
  paymentsList,
  columnConfig,
  setSortBy,
  sortDirection,
  setSortDirection,
  handleNavigate,
  onOpenDetails,
  selectedPaymentIds,
  setSelectedPaymentIds,
  checkBoxEnable,
}) => {
  const [toast, setToast] = useState(false);
  const checkboxData = {
    checkboxIcon:
      selectedPaymentIds?.length === PaymentsList?.length
        ? SHARED_SVGS.CheckBoxBlueSVG
        : selectedPaymentIds?.length > 0
          ? SHARED_SVGS.Neutral
          : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      if (selectedPaymentIds?.length > 0) {
        setSelectedPaymentIds([]);
      } else {
        setSelectedPaymentIds(paymentsList?.map(({ id }) => id) || []);
      }
    },
  };

  React.useEffect(() => {
    if (toast) {
      setTimeout(() => setToast(false), 5000);
    }
  }, [toast]);

  // getMapOfPaymentsModeCode(item?.paymentMode)selectedPaymentIds
  const getRowCellDataMap = (PaymentsList: PaymentList[]) => {
    return PaymentsList.map((item: PaymentList) => {
      return {
        paymentId: {
          title: (
            <span
              onClick={() => {
                onOpenDetails(item?.id, item?.customerName);
              }}
              className="payment-screen-title primary-font-regular"
            >
              {item?.paymentRefCode ? item?.paymentRefCode : '<Not Available>'}
            </span>
          ),
          image: checkBoxEnable ? (
            <img
              src={
                selectedPaymentIds.includes(item?.id)
                  ? SHARED_SVGS.CheckBoxBlueSVG
                  : SHARED_SVGS.CheckBoxDefault
              }
              alt="selectedPayment"
              width={'15px'}
              height={'15px'}
              onClick={() => {
                if (selectedPaymentIds.includes(item?.id)) {
                  setSelectedPaymentIds(
                    selectedPaymentIds?.filter((each) => each !== item?.id)
                  );
                } else {
                  setSelectedPaymentIds((prev) => [...prev, item?.id]);
                }
              }}
              style={{
                marginLeft: 4,
              }}
            />
          ) : null,
          isHyperLink: true,
          navigate: () =>
            // handleNavigate(
            //   item?.id
            //   // item?.paymentRefCode
            // ),
            onOpenDetails(item?.id, item?.customerName),
        },
        docType:
          item?.doctype === 'PYMNT'
            ? 'Payment'
            : item?.doctype === 'CN'
              ? 'Credit Note'
              : '-',
        utr: item?.bankReference ?? '-',
        InstrumentNo: item?.instrumentNumber ?? '-',
        referenceTransactionNumber: item?.referenceTransactionNumber ?? '-',
        paymentDate: moment(item?.paymentDate).format('Do MMM, YYYY'),
        // customerName: {
        //   companyName: item?.customerName ? item.customerName : '-',
        //   profilePic: '',
        //   status: '',
        //   isHyperLink: false,
        //   onClick: () => { },
        //   textOverflowLimit: 25,
        // },

        // customerName: (
        //   <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        //     <ZoAvatar
        //       title={item?.customerName ? item.customerName : ''}
        //       shape="round"
        //       variant={AvatarSizeVariants.LARGE}
        //     />
        //     <span
        //       style={{
        //         fontSize: '16px',
        //         color: '#454545',
        //         whiteSpace: 'nowrap',
        //         overflow: 'hidden',
        //         textOverflow: 'ellipsis',
        //         maxWidth: 180,
        //       }}
        //     >
        //       {item?.customerName ?? '-'}
        //     </span>
        //   </div>
        // ),
        customerName: (() => {
          const nameRef = React.createRef<HTMLSpanElement>();
          const [isEllipsed, setIsEllipsed] = React.useState(false);

          React.useEffect(() => {
            const el = nameRef.current;
            if (el) {
              setIsEllipsed(el.scrollWidth > el.clientWidth);
            }
          }, [item?.customerName]);

          return (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 8,
                maxWidth: 220,
              }}
            >
              <ZoAvatar
                title={item?.customerName ?? ''}
                shape="round"
                variant={AvatarSizeVariants.LARGE}
              />

              <Tooltip
                title={item?.customerName ?? '-'}
                disableHoverListener={!isEllipsed}
                componentsProps={{
                  tooltip: {
                    sx: { fontSize: '12px', padding: '5px 10px' },
                  },
                }}
              >
                <span
                  ref={nameRef}
                  style={{
                    fontSize: '16px',
                    color: '#454545',
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    maxWidth: 180,
                    display: 'inline-block',
                  }}
                >
                  {item?.customerName ?? '-'}
                </span>
              </Tooltip>
            </div>
          );
        })(),

        typeOfPayment: item?.paymentType ?? '-',
        modeOfPayment: item?.paymentMode ?? '-',
        amount: getFormattedAmount(Number(item?.amountPaid), true),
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
            onClick={() => onOpenDetails(item?.id, item?.customerName)}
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
    handleNavigate,
    checkBoxEnable ? checkboxData : undefined
  );

  return (
    <AllInclusiveTable
      columns={columns}
      data={getRowCellDataMap(paymentsList ?? []) ?? []}
      wrapperClassName="fixActionColumn payments-data-table"
      minHeight={'76vh'}
      maxHeight={'76vh'}
    />
  );
};
