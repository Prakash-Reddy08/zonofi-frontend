import React from 'react';
import DispatchDetails from '../components/form-section/dispatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import Reference from '../components/form-section/reference';
import { DispatchNoteState } from '../index';

interface DispatchNoteFormProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
}

const DispatchNoteForm = (props: DispatchNoteFormProps) => {
  return (
    <div
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
        overflowY: 'scroll',
        margin: '-20px 0px',
      }}
    >
      <DispatchDetails {...props} />
      <TransporterVehicleDetails {...props} />
      <Destination {...props} />
      <TermsOfDelivery {...props} />
      <Reference {...props} />
      <button className="dispatch-note-create-button">
        Create Dispatch Note
      </button>
    </div>
  );
};

export default DispatchNoteForm;
