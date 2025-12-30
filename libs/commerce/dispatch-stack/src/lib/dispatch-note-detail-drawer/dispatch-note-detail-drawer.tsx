import React, { useState } from 'react';
import { Drawer, Tab, Tabs } from '@mui/material';
import './dispatch-note-detail.scss';
import Header from './components/drawer-header';
import UploadDispatchDocument from './components/section/upload-dipatch-document';
import TransporterVehicleDetails from './components/section/transporter-vehicle';
import DestinationDetails from './components/section/destination';
import TermsAndDelivery from './components/section/terms-of-delivery';
import ReferenceDetails from './components/section/reference';
import { useDispatchNoteDetails } from './hooks/useDispatchDetails';
import { Docs } from '@zonofi/seller-rtk-store';
import { PaymentProof } from '@zonofi/commerce-common';

interface dispatchSelectedInvoice {
  name: string;
  id: string;
}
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
  selectedOrder: { orderId: string; refOrderNumber: string }[];
  selectedInvoice: dispatchSelectedInvoice[];
  docs: Docs | null;
  url: string;
  file: File | null;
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
  url: '',
  file: null,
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
  const [tabs, setTabs] = useState(0);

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
  const handleChange = (_, value) => {
    setTabs(value);
  };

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
          overflowX: 'hidden',
          zIndex: 999999,
        },
      }}
      id="chat-drawer-root"
      disableEscapeKeyDown
    >
      <div className="dispatch-note-detail">
        <Header dispatchNoteDetails={dispatchNoteDetails} onClose={onClose} />
        <Tabs
          value={tabs}
          onChange={handleChange}
          sx={{
            backgroundColor: '#fff',
            px: 2,
            borderBottom: '1px solid #d9d9d9',
            mb: 2,

            '& .MuiTab-root': {
              textTransform: 'none',
              fontWeight: 400,
              color: '#454545', // inactive color
            },
            '& .MuiTab-root.Mui-selected': {
              color: '#32A7E8', // active color
              fontWeight: 600,
            },
            '& .MuiTabs-indicator': {
              backgroundColor: '#32A7E8', // underline
              height: 3,
            },
          }}
        >
          <Tab label="Document" />
          <Tab label="Dispatch Note" />
        </Tabs>
        {tabs === 0 ? (
          <span className="payment-proof-document">
            {!dispatchNoteDetails?.url ? (
              <span className="primary-font-regular dispatch-no-data">
                No data found
              </span>
            ) : (
              <PaymentProof
                formData={dispatchNoteDetails}
                readOnly={true}
                selectedUploadedFileDetails={dispatchNoteDetails?.file}
              />
            )}
          </span>
        ) : (
          <span className="dispatch-note-detail-details-section">
            <UploadDispatchDocument
              getDispatchDocuments={getDispatchDocuments}
              dispatchNoteDetails={dispatchNoteDetails}
            />

            <TransporterVehicleDetails
              dispatchNoteDetails={dispatchNoteDetails}
            />
            <DestinationDetails dispatchNoteDetails={dispatchNoteDetails} />
            <TermsAndDelivery dispatchNoteDetails={dispatchNoteDetails} />
            <ReferenceDetails dispatchNoteDetails={dispatchNoteDetails} />
          </span>
        )}
      </div>
    </Drawer>
  );
};
