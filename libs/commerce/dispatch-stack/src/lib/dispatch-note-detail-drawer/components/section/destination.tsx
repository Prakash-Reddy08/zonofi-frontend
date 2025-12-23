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
      <div className="dispatch-note-detail-details-con newCon">
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{ text: 'City', icon: SHARED_SVGS.CityIcon }}
            subHead={[
              {
                text: dispatchNoteDetails.city,
              },
            ]}
          />

          <HeaderWithIcon
            heading={{ text: 'Pincode', icon: SHARED_SVGS.Pincode }}
            subHead={[
              {
                text: dispatchNoteDetails.pincode,
              },
            ]}
          />
        </div>
        <div className="flex-coln fullWidth">
          <HeaderWithIcon
            heading={{ text: 'Address', icon: SHARED_SVGS.MapIconNew }}
            subHead={[
              {
                text: dispatchNoteDetails.fullAddress,
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default DestinationDetails;
