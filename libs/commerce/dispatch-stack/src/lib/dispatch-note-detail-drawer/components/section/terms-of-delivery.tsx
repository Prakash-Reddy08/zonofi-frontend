import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';

interface TermsAndDeliveryProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}
const TermsAndDelivery = (props: TermsAndDeliveryProps) => {
  const { dispatchNoteDetails } = props;
  return (
    <div className="dispatch-note-detail-box">
      <HeaderWithIcon
        heading={{
          text: 'Terms of delivery',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />
      <HeaderWithIcon
        heading={{
          text: dispatchNoteDetails.deliveryTerms,
        }}
      />
    </div>
  );
};

export default TermsAndDelivery;
