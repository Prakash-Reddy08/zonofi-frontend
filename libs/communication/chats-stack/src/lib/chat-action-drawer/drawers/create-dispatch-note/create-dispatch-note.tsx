import React from 'react';
import { DrawerWrapperNew } from '@zonofi/ui-components';
import {
  closeChatActionDrawer,
  dispatch,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Header from './components/header';
import FormMobilePreviewSection from './components/form-mobile-section';
import './create-dispatch-note.scss';

export interface DispatchNoteState {
  dispatchId: string;
  awbLrDocketNumber: string;
  dispatchDate: string;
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
  selectedOrder: string;
  selectedInvoice: string[];
  selectedDocType: string;
  selectedFileType: string;
  uri: string;
  isFileUploading: boolean;
}

export const dispatchNoteInitialState: DispatchNoteState = {
  dispatchId:'',
  awbLrDocketNumber: '',
  dispatchDate: '',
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
  selectedOrder: '',
  selectedInvoice: [],
  selectedDocType: '',
  selectedFileType: '',
  uri: '',
  isFileUploading: false,
};

const CreateDispatchNote = () => {
  const [dispatchNoteData, setDispatchNoteData] =
    React.useState<DispatchNoteState>(dispatchNoteInitialState);
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const onCloseActionDrawer = () => {
    setDispatchNoteData(dispatchNoteInitialState);
    dispatch(closeChatActionDrawer());
  };

  const onChange = (key: string, val: any) => {
    setDispatchNoteData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };
  // console.log('dispatchNoteData',dispatchNoteData)
  return (
    <DrawerWrapperNew
      width="700px"
      open={actionDrawer?.open}
      onClose={() => onCloseActionDrawer()}
      variant="default"
    >
      <div className="dispatch-note">
        <Header
          dispatchNoteData={dispatchNoteData}
          onChange={onChange}
          onCloseActionDrawer={onCloseActionDrawer}
        />
        <FormMobilePreviewSection
          dispatchNoteData={dispatchNoteData}
          onChange={onChange}
          onCloseActionDrawer={onCloseActionDrawer}
        />
      </div>
    </DrawerWrapperNew>
  );
};

export default CreateDispatchNote;
