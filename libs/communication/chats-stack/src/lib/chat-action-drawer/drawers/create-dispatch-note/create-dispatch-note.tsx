import React, { useEffect } from 'react';
import { DrawerWrapperNew } from '@zonofi/zo-components';
import {
  closeChatActionDrawer,
  dispatch,
  Docs,
  getChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import Header from './components/header';
import FormMobilePreviewSection from './components/form-mobile-section';
import { ToastType, TostMsg } from '@zonofi/shared';
import { Toast } from '@zonofi/seller-design-system';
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
  selectedOrder: string[];
  selectedInvoice: string[];
  selectedDocType: string;
  selectedFileType: string;
  uri: string;
  isFileUploading: boolean;
  isDispatchSelected: boolean;
  isFileUploaded: boolean;
}

export const dispatchNoteInitialState: DispatchNoteState = {
  dispatchId: '',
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
  selectedOrder: [],
  selectedInvoice: [],
  selectedDocType: '',
  selectedFileType: '',
  uri: '',
  isFileUploading: false,
  isDispatchSelected: false,
  isFileUploaded: false,
};

const CreateDispatchNote = () => {
  const [dispatchNoteData, setDispatchNoteData] =
    React.useState<DispatchNoteState>(dispatchNoteInitialState);
  const [toastMsg, setToastMsg] = React.useState<TostMsg>({
    toast: false,
    toastType: ToastType.WARNING,
    title: '',
    msg: '',
  });
  const actionDrawer = useAppSelector(getChatActionDrawer);
  const onCloseActionDrawer = () => {
    setDispatchNoteData(dispatchNoteInitialState);
    dispatch(closeChatActionDrawer());
  };

  const onChange = (key: string, val: any) => {
    console.log('key: this is test ', key, val);
    setDispatchNoteData((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };
  // console.log('dispatchNoteData',dispatchNoteData)
  useEffect(() => {
    if (toastMsg.toast) {
      setTimeout(
        () => setToastMsg({ ...toastMsg, title: '', msg: '', toast: false }),
        3000
      );
    }
  }, [toastMsg.toast]);
  return (
    <>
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
            setToastMsg={setToastMsg}
            onChange={onChange}
            onCloseActionDrawer={onCloseActionDrawer}
          />
        </div>
      </DrawerWrapperNew>
      <Toast
        open={toastMsg.toast}
        setToast={() =>
          setToastMsg({ ...toastMsg, title: '', msg: '', toast: false })
        }
        title={toastMsg.title}
        description={toastMsg.msg}
        toastType={toastMsg.toastType}
      />
    </>
  );
};

export default CreateDispatchNote;
