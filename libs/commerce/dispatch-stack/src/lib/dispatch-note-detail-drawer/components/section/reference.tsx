import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';
import { SHARED_SVGS } from '@zonofi/shared';
import { dispatch, updateChatActionDrawer } from '@zonofi/seller-rtk-store';
import { ChatActionType } from '@zonofi/common';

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

  // const selectedInvoices =
  //   typeof dispatchNoteDetails?.selectedInvoice === 'string'
  //     ? dispatchNoteDetails?.selectedInvoice
  //     : 'NA';

  const invoices = dispatchNoteDetails?.selectedInvoice || [];
  const hasInvoice = invoices.length > 0;

  // const hasInvoice =
  //   typeof dispatchNoteDetails?.selectedInvoice === 'string' &&
  //   dispatchNoteDetails?.selectedInvoice !== '';

  // const selectedInvoices = hasInvoice
  //   ? dispatchNoteDetails.selectedInvoice
  //   : 'NA';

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
      {/* <HeaderWithIcon
        heading={{
          text: 'Invoice(s)',
          icon: SHARED_SVGS.InvoiceNewIcon,
        }}
        subHead={[
          {
            text: selectedInvoices,
          },
        ]}
      /> */}
      {/* <HeaderWithIcon
        heading={{
          text: 'Invoice(s)',
          icon: SHARED_SVGS.InvoiceNewIcon,
        }}
        subHead={[
          {
            text: (
              <span
                style={{
                  color: hasInvoice ? '#32A7E8' : '#262626',
                  borderBottom: hasInvoice ? '1px solid #32A7E8' : 'none',
                  display: 'inline-block',
                }}

              >
                {selectedInvoices !== "NA" && selectedInvoices?.map((each) => <span onClick={() => {
                  dispatch(
                    updateChatActionDrawer({
                      open: true,
                      type: ChatActionType.SEND_INVOICES,
                      entityId: each?.id
                    })
                  );
                }}
                >{each?.name}</span>)}
              </span>
            ) as any,
          },
        ]}
      /> */}
      <HeaderWithIcon
        heading={{
          text: 'Invoice(s)',
          icon: SHARED_SVGS.InvoiceNewIcon,
        }}
        subHead={[
          {
            text: (hasInvoice ? (
              <span style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                {invoices.map((each) => (
                  <span
                    key={each.id}
                    onClick={() => {
                      dispatch(
                        updateChatActionDrawer({
                          open: true,
                          // type: ChatActionType.SEND_INVOICES,
                          type: ChatActionType.VIEW_INVOICE,
                          entityId: each.id,
                        })
                      );
                    }}
                    style={{
                      color: '#32A7E8',
                      borderBottom: '1px solid #32A7E8',
                      cursor: 'pointer',
                      paddingBottom: 2,
                    }}
                  >
                    {each.name}
                  </span>
                ))}
              </span>
            ) : (
              'NA'
            )) as any,
          },
        ]}
      />
    </div>
  );
};

export default ReferenceDetails;
