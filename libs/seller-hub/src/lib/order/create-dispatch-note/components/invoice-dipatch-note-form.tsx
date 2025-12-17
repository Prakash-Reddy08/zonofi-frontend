import InvoiceDispatchDetails from './invoice-dipatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import { DispatchNoteState } from '@zonofi/zono-money-store';
import { Skeleton } from '@mui/material';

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
    <div className="invoice-form-container-input-dispatch-note-form-container">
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
    </div>
  );
};

export default InvoiceDipatchNoteForm;
