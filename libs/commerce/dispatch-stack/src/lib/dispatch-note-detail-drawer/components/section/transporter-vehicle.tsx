import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';
import { SHARED_SVGS } from '@zonofi/shared';

interface TransporterVehicleDetailsProps {
  dispatchNoteDetails: DispatchNoteDetailState;
}
const TransporterVehicleDetails = (props: TransporterVehicleDetailsProps) => {
  const { dispatchNoteDetails } = props;
  return (
    <div className="dispatch-note-detail-box">
      <HeaderWithIcon
        heading={{
          text: 'Transporter & Vehicle details',
          fontColor: '#1D1D22',
          fontSize: '14px',
          fontStyle: 'semibold',
        }}
      />
      <div className="dispatch-note-detail-details-con newCon">
        <div className="flex-coln fullWidth">
          <HeaderWithIcon
            heading={{
              text: 'Transporter Name',
              icon: SHARED_SVGS.TransporterNameIcon,
            }}
            subHead={[
              {
                text: dispatchNoteDetails.transporterName,
              },
            ]}
          />
        </div>
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{
              text: 'Vehicle number',
              icon: SHARED_SVGS.TruckDispatch,
            }}
            subHead={[
              {
                text: dispatchNoteDetails.vehicleNumber,
              },
            ]}
          />
          <HeaderWithIcon
            heading={{ text: 'Driver name', icon: SHARED_SVGS.UserBlackIcon }}
            subHead={[
              {
                text: dispatchNoteDetails.driverName,
              },
            ]}
          />
        </div>
        <div className="flex-coln">
          <HeaderWithIcon
            heading={{
              text: 'Driver Number',
              icon: SHARED_SVGS.PhoneBlackIcon,
            }}
            subHead={[
              {
                text: dispatchNoteDetails.driverPhoneNumber
                  ? `+91 ${dispatchNoteDetails.driverPhoneNumber}`
                  : 'N/A',
              },
            ]}
          />
        </div>
      </div>
    </div>
  );
};

export default TransporterVehicleDetails;
