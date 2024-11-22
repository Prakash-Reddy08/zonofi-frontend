import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { SHARED_SVGS } from '../../../../../../../shared/src/lib/assets';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';

interface DestinationDetailsProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}

const DestinationDetails = (props: DestinationDetailsProps) => {
  const { dispatchNoteDetails } = props;
  return (
    <div className="dispatch-note-detail-box">
      <HeaderWithIcon
        heading={{
          text: 'Destination',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />

      <HeaderWithIcon
        heading={{ text: 'Delivery destination of the customer' }}
        subHead={[
          { text: dispatchNoteDetails.city, icon: SHARED_SVGS.CityIcon },
          {
            text: dispatchNoteDetails.pincode,
            icon: SHARED_SVGS.Pincode,
          },
          {
            text: dispatchNoteDetails.fullAddress,
            icon: SHARED_SVGS.Location,
          },
        ]}
      />
    </div>
  );
};

export default DestinationDetails;
