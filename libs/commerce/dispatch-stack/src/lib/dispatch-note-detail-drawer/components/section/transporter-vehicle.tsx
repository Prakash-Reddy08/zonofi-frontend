import React from 'react';
import HeaderWithIcon from '../header-with-icon';
import { SHARED_SVGS } from '../../../../../../../shared/src/lib/assets';
import { DispatchNoteDetailState } from '../../dispatch-note-detail-drawer';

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
      <HeaderWithIcon
        heading={{
          text: 'Transporter Name',
        }}
        subHead={[
          {
            text: dispatchNoteDetails.transporterName,
            icon: SHARED_SVGS.Truck,
          },
        ]}
      />
      <HeaderWithIcon
        heading={{
          text: 'Vehicle number',
        }}
        subHead={[
          {
            text: dispatchNoteDetails.vehicleNumber,
            icon: SHARED_SVGS.Steering,
          },
        ]}
      />
      <HeaderWithIcon
        heading={{ text: 'Driver name and phone number' }}
        subHead={[
          {
            text: dispatchNoteDetails.driverName,
            icon: SHARED_SVGS.DriverIcon,
          },
          {
            text: `+91 ${dispatchNoteDetails.driverPhoneNumber}`,
            icon: SHARED_SVGS.PhoneIcon,
          },
        ]}
      />
    </div>
  );
};

export default TransporterVehicleDetails;
