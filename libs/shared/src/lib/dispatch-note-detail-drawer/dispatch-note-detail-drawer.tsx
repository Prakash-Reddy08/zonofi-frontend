import React, { useState } from 'react';
import { Drawer } from '@mui/material';
import './dispatch-note-detail.scss';
import Header from './components/drawer-header';
import UploadDispatchDocument from './components/section/upload-dipatch-document';
import TransporterVehicleDetails from './components/section/transporter-vehicle';
import DestinationDetails from './components/section/destination';
import TermsAndDelivery from './components/section/terms-of-delivery';
import ReferenceDetails from './components/section/reference';
import { useDispatchNoteDetails } from './hooks/useDispatchDetails';
import { Docs } from '@zonofi/seller-rtk-store';

export interface DispatchNoteDetailState {
  dispatchId: string;
  status: string;
  awbLrDocketNumber: string;
  dispatchDate: string;
  deliveryDate: string;
  totalBox: string;
  totalWeight: string;
  transporterName: string;
  vehicleNumber: string;
  driverName: string;
  driverPhoneNumber: string;
  city: string;
  pincode: string;
  fullAddress: string;
  customerMaster: boolean;
  deliveryTerms: string;
  selectedOrder: string[];
  selectedInvoice: string[];
  docs: Docs | null;
}

export const dispatchNoteInitialState: DispatchNoteDetailState = {
  dispatchId: '',
  status: '',
  awbLrDocketNumber: '',
  dispatchDate: '',
  deliveryDate: '',
  totalBox: '',
  totalWeight: '',
  transporterName: '',
  vehicleNumber: '',
  driverName: '',
  driverPhoneNumber: '',
  city: '',
  pincode: '',
  fullAddress: '',
  customerMaster: false,
  deliveryTerms: '',
  selectedOrder: [],
  selectedInvoice: [],
  docs: null,
};

interface DispatchNoteDetailDrawerProps {
  dispatchId: string;
  open: boolean;
  onClose: () => void;
}

export const DispatchNoteDetailDrawer = (
  props: DispatchNoteDetailDrawerProps
) => {
  const { dispatchId, open, onClose } = props;
  const [dispatchNoteDetails, setDispatchNoteDetails] =
    useState<DispatchNoteDetailState>(dispatchNoteInitialState);

  const onChange = (key: string, val: any) => {
    setDispatchNoteDetails((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };
  const { getDispatchDocuments } = useDispatchNoteDetails({
    open,
    dispatchId,
    onChange,
  });
  return (
    <Drawer
      open={open}
      onClose={() => {
        onClose();
        setDispatchNoteDetails(dispatchNoteInitialState);
      }}
      anchor="right"
      PaperProps={{
        sx: {
          width: '428px',
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      id="chat-drawer-root"
      disableEscapeKeyDown
    >
      <div className="dispatch-note-detail">
        <Header dispatchNoteDetails={dispatchNoteDetails} onClose={onClose} />
        <UploadDispatchDocument
          getDispatchDocuments={getDispatchDocuments}
          dispatchNoteDetails={dispatchNoteDetails}
        />
        <TransporterVehicleDetails dispatchNoteDetails={dispatchNoteDetails} />
        <DestinationDetails dispatchNoteDetails={dispatchNoteDetails} />
        <TermsAndDelivery dispatchNoteDetails={dispatchNoteDetails} />
        <ReferenceDetails dispatchNoteDetails={dispatchNoteDetails} />
      </div>
    </Drawer>
  );
};
