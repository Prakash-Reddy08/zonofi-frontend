import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';

interface ReferenceDetailsProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}

const ReferenceDetails = (props: ReferenceDetailsProps) => {
  const { dispatchNoteDetails } = props;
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
      <HeaderWithIcon
        heading={{
          text: 'No order number or invoice number is linked',
        }}
      />
    </div>
  );
};

export default ReferenceDetails;
