import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';
import { SHARED_SVGS } from '@zonofi/shared';

interface ReferenceDetailsProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}

const ReferenceDetails = (props: ReferenceDetailsProps) => {
  const { dispatchNoteDetails } = props;
  const selectedOrders =
    dispatchNoteDetails?.selectedOrder?.length > 0
      ? dispatchNoteDetails?.selectedOrder
          ?.map((each) => `${each.refOrderNumber}`)
          .join(', ')
      : 'NA';
  console.log(dispatchNoteDetails, 'return the dispatchNoteDetails');

  const selectedInvoices =
    typeof dispatchNoteDetails?.selectedInvoice === 'string'
      ? dispatchNoteDetails?.selectedInvoice
      : 'NA';
  return (
    <div className="dispatch-note-detail-box">
      <HeaderWithIcon
        heading={{
          text: 'Reference',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />
      {dispatchNoteDetails?.selectedOrder?.length <= 0 &&
        dispatchNoteDetails?.selectedInvoice?.length <= 0 && (
          <HeaderWithIcon
            heading={{
              text: 'No order number or invoice number is linked',
            }}
          />
        )}
      <HeaderWithIcon
        heading={{
          text: 'Order(s)',
          icon: SHARED_SVGS?.OrderNewIcon,
        }}
        subHead={[
          {
            text: selectedOrders,
          },
        ]}
      />
      <HeaderWithIcon
        heading={{
          text: 'Invoice(s)',
          icon: SHARED_SVGS.InvoiceNewIcon,
        }}
        subHead={[
          {
            text: selectedInvoices,
          },
        ]}
      />
    </div>
  );
};

export default ReferenceDetails;
