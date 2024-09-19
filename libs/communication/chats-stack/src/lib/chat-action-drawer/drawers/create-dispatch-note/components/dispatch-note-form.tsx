import React, { useContext } from 'react';
import DispatchDetails from '../components/form-section/dispatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import Reference from '../components/form-section/reference';
import GetString from './getString';
import FileUpload from './file-upload';
import CreateDispatchNote,{ DispatchNoteState } from '../create-dispatch-note';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';

interface DispatchNoteFormProps {
  invoiceDetails?:any;
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  actionStatus:boolean;
}

const DispatchNoteForm = (props: DispatchNoteFormProps) => {
  
  const { theme } = useContext(ThemeContext);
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
     {props?.actionStatus && <Reference {...props} />}
     {props?.actionStatus && <Button
        size="medium"
        variant="contained"
        style={{
          ...theme.fontConfig.semiBold,
          height: '36px',
          fontSize: '14px',
          color: 'white',
          padding: '8px 12px',
          marginBottom: '16px',
          borderRadius: '8px',
          backgroundColor: '#32A7E8',
          boxShadow: 'none',
          textTransform:'capitalize'
        }}
      >
        Create Dispatch Note
      </Button>}
      {/* <button className="dispatch-note-create-button">
        Create Dispatch Note
      </button> */}
    </div>
  );
};

export default DispatchNoteForm;
