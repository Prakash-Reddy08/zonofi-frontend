import React, { useState } from 'react';
import { AllInclusiveTable, CustomSvg, SHARED_SVGS } from '@zonofi/shared';
import { useReactTableCell } from '@zonofi/seller-utilities';
import {
  PaymentList,
  ColumnKey,
  ColumnConfig,
  SelectedPaymentsList,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { PaymentStatusTags } from '@zonofi/commerce-common';
import { getFormattedAmount } from '@zonofi/common';
import './payments-list.scss';
import { AvatarSizeVariants, ZoAvatar } from '@zonofi/zo-components';
import { Tooltip } from '@mui/material';

interface PaymentsListProps {
  paymentsList: PaymentList[];
  columnConfig: any;
  setSortBy: (value: string) => void;
  sortDirection: string;
  setSortDirection: (value: string) => void;
  handleNavigate: (id: string) => void;
  onOpenDetails: (id: string, name: string) => void;
  selectedPaymentIds: SelectedPaymentsList[];
  setSelectedPaymentIds: React.Dispatch<
    React.SetStateAction<SelectedPaymentsList[]>
  >;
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
      selectedPaymentIds?.length > 0 &&
      selectedPaymentIds?.length === paymentsList?.length
        ? SHARED_SVGS.CheckBoxBlueSVG
        : selectedPaymentIds?.length > 0
          ? SHARED_SVGS.Neutral
          : SHARED_SVGS.CheckBoxDefault,
    handleCheckboxClick: () => {
      // Map paymentsList into your required object structure
      // Create a Set for fast lookup of selected paymentIds
      const selectedSet = new Set(selectedPaymentIds.map((s) => s.paymentId));

      // Build mapped list + collect paymentIds at same time
      const allList = [];
      const paymentIdsInList = [];

      for (const each of paymentsList) {
        const paymentId = each.paymentRefCode;

        paymentIdsInList.push(paymentId);

        allList.push({
          paymentId,
          paymentDate: each.paymentDate,
          amount: each.amountPaid,
          paymentType: each.paymentType,
          paymentRefCode: each.paymentRefCode,
          invoiceRefCode: each.invoices
            ?.map((x) => x.docNumber)
            .filter(Boolean)
            .join(','),
          status: each.status,
          inviteId: each.inviteId,
        });
      }

      // Check if all paymentsList IDs exist in selectedPaymentIds
      const allSelected = paymentIdsInList.every((id) => selectedSet.has(id));

      if (allSelected) {
        // Remove ONLY matching IDs (partial unselect)
        const toRemove = new Set(paymentIdsInList);

        const filtered = selectedPaymentIds.filter(
          (sel) => !toRemove.has(sel.paymentId)
        );

        setSelectedPaymentIds(filtered);
        return;
      }

      // Add ONLY missing ones
      const updatedList = [
        ...selectedPaymentIds,
        ...allList.filter((item) => !selectedSet.has(item.paymentId)),
      ];

      setSelectedPaymentIds(updatedList);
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
        // paymentId: {
        //   title: (
        //     <span
        //       onClick={() => {
        //         onOpenDetails(item?.id, item?.customerName);
        //       }}
        //       className="payment-screen-title primary-font-regular"
        //     >
        //       {item?.paymentRefCode ? item?.paymentRefCode : '<Not Available>'}
        //     </span>
        //   ),
        //   image: checkBoxEnable ? (
        //     <img
        //       src={
        //         selectedPaymentIds.some(
        //           (obj) => obj?.paymentId === item.paymentRefCode
        //         )
        //           ? SHARED_SVGS.CheckBoxBlueSVG
        //           : SHARED_SVGS.CheckBoxDefault
        //       }
        //       alt="selectedPayment"
        //       width={'15px'}
        //       height={'15px'}
        //       onClick={() => {
        //         selectedPaymentIds?.some(
        //           (obj) => obj.paymentId === item?.paymentRefCode
        //         )
        //           ? setSelectedPaymentIds(
        //               selectedPaymentIds.filter(
        //                 (x) => x.paymentId !== item?.paymentRefCode
        //               )
        //             )
        //           : setSelectedPaymentIds([
        //               ...selectedPaymentIds,
        //               {
        //                 paymentId: item?.paymentRefCode,
        //                 paymentDate: item?.paymentDate,
        //                 amount: item?.amountPaid,
        //                 paymentType: item?.paymentType,
        //                 invoiceRefCode: item?.invoices
        //                   ?.map((x) => x.docNumber)
        //                   .join(','),
        //                 paymentRefCode: item?.paymentRefCode,
        //                 status: item?.status,
        //                 inviteId: item?.inviteId,
        //               } as SelectedPaymentsList,
        //             ]);
        //       }}
        //       style={{
        //         marginLeft: 4,
        //       }}
        //     />
        //   ) : null,
        //   isHyperLink: true,
        //   navigate: () =>
        //     // handleNavigate(
        //     //   item?.id
        //     //   // item?.paymentRefCode
        //     // ),
        //     onOpenDetails(item?.id, item?.customerName),
        // },

        paymentId: (
          <div
            id="generic-table-cell-text"
            className="payment-id-container"
            onClick={() => {
              onOpenDetails(item?.id, item?.customerName);
            }}
          >
            {checkBoxEnable && (
              <div
                className="payment-checkbox"
                onClick={(e) => {
                  e.stopPropagation();

                  selectedPaymentIds.some(
                    (obj) => obj.paymentId === item?.paymentRefCode
                  )
                    ? setSelectedPaymentIds(
                        selectedPaymentIds.filter(
                          (x) => x.paymentId !== item?.paymentRefCode
                        )
                      )
                    : setSelectedPaymentIds([
                        ...selectedPaymentIds,
                        {
                          paymentId: item?.paymentRefCode,
                          paymentDate: item?.paymentDate,
                          amount: item?.amountPaid,
                          paymentType: item?.paymentType,
                          invoiceRefCode: item?.invoices
                            ?.map((x) => x.docNumber)
                            .filter(Boolean)
                            .join(','),
                          paymentRefCode: item?.paymentRefCode,
                          status: item?.status,
                          inviteId: item?.inviteId,
                        },
                      ]);
                }}
              >
                <img
                  src={
                    selectedPaymentIds.some(
                      (obj) => obj.paymentId === item?.paymentRefCode
                    )
                      ? SHARED_SVGS.CheckBoxBlueSVG
                      : SHARED_SVGS.CheckBoxDefault
                  }
                  width={15}
                  height={15}
                />
              </div>
            )}

            <span
              className="payment-id-text primary-font-regular"
              title={item?.paymentRefCode || 'Not Available'}
            >
              {item?.paymentRefCode || '<Not Available>'}
            </span>
          </div>
        ),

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
        customerName: <CustomerNameCell name={item?.customerName} />,

        typeOfPayment: item?.paymentType ?? '-',
        modeOfPayment: item?.paymentMode ?? '-',
        amount: getFormattedAmount(Number(item?.amountPaid), true),
        status: <PaymentStatusTags paymentStatus={item?.status} />,
        action: (
          <div
            className="acttionViewBtn"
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

const CustomerNameCell: React.FC<{ name: string }> = ({ name }) => {
  const nameRef = React.useRef<HTMLSpanElement>(null);
  const [isEllipsed, setIsEllipsed] = React.useState(false);

  React.useEffect(() => {
    const el = nameRef.current;
    if (el) {
      setIsEllipsed(el.scrollWidth > el.clientWidth);
    }
  }, [name]);

  return (
    <div
      style={{ display: 'flex', alignItems: 'center', gap: 8, maxWidth: 220 }}
    >
      <ZoAvatar
        title={name ?? ''}
        shape="round"
        variant={AvatarSizeVariants.LARGE}
      />
      <Tooltip title={name ?? '-'} disableHoverListener={!isEllipsed}>
        <span
          ref={nameRef}
          style={{
            fontSize: '16px',
            color: '#454545',
            whiteSpace: 'nowrap',
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            maxWidth: 180,
          }}
        >
          {name ?? '-'}
        </span>
      </Tooltip>
    </div>
  );
};
