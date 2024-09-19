import React from 'react';
import DispatchDetails from '../components/form-section/dispatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import Reference from '../components/form-section/reference';
import CreateDispatchNote, { DispatchNoteState } from '../index';
import GetString from './getString';
import FileUpload from './file-upload';




interface DispatchNoteFormProps {
  invoiceDetails?:any;
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  actionStatus:boolean;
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
    {props.actionStatus &&
      <div className="dispatch-note-from" style={{ marginTop: '16px' }}>
        {GetString({
          text: 'Upload dispatch note document',
          fontStyle: 'semibold',
          marginTop: '0px',
        })}
        <FileUpload />
      </div>}
      <DispatchDetails {...props} />
      <TransporterVehicleDetails {...props} />
      <Destination {...props} />
      <TermsOfDelivery {...props} />
      {props.actionStatus? <Reference {...props} />:''}
      {props.actionStatus&&<button className="dispatch-note-create-button">
        Create Dispatch Note
      </button>}
    </div>
  );
};

export default DispatchNoteForm;
