import React from 'react';
import InvoiceDispatchDetails from './invoice-dipatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import { Skeleton } from '@mui/material';
import { View } from '../../../common';

interface DispatchNoteFormProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  invoiceDetails?: any;
  errorInput: string;
}

const InvoiceDipatchNoteForm = (props: DispatchNoteFormProps) => {
  const { dispatchNoteData, onChange, errorInput } = props;

  const getSkeleton = () => {
    return <Skeleton animation="wave" height={'44px'} />;
  };

  return (
    <View className="invoice-form-container-input-dispatch-note-form-container">
      <InvoiceDispatchDetails {...props} />
      {dispatchNoteData.isFileUploading ? (
        getSkeleton()
      ) : (
        <TransporterVehicleDetails {...props} />
      )}
      {dispatchNoteData.isFileUploading ? (
        getSkeleton()
      ) : (
        <Destination {...props} />
      )}
      {dispatchNoteData.isFileUploading ? (
        getSkeleton()
      ) : (
        <TermsOfDelivery {...props} />
      )}
    </View>
  );
};

export default InvoiceDipatchNoteForm;
