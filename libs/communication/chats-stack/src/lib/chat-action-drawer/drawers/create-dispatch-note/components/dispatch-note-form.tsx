import React, { useContext, useEffect, useState } from 'react';
import DispatchDetails from '../components/form-section/dispatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import Reference from '../components/form-section/reference';
import { DispatchNoteState } from '../create-dispatch-note';
import { Button } from '@mui/material';
import { ThemeContext } from '@zonofi/shared';
import GetString from './getString';
import FileUpload from './file-upload';

import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useCreateDispatchNoteMutation,
  useUploadWorkspaceDocumentsMutation,
} from '@zonofi/seller-rtk-store';

import { DispatchNoteEnum } from '@zonofi/common';

interface DispatchNoteFormProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => any;
  onCloseActionDrawer?: () => void;
  actionStatus:boolean;
  invoiceDetails?:any
  
}

const DispatchNoteForm = (props: DispatchNoteFormProps) => {
  const { dispatchNoteData, onCloseActionDrawer, onChange,} = props;
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  useEffect(() => {
    setButtonDisabled(
      dispatchNoteData?.awbLrDocketNumber?.trim() === '' ||
        dispatchNoteData.dispatchDate === ''
    );
  }, [dispatchNoteData.awbLrDocketNumber, dispatchNoteData.dispatchDate]);

  const [createDispatchNote, createDispatchNoteRes] =
    useCreateDispatchNoteMutation();

  const onCreateDispatchNoteClick = () => {
    createDispatchNote({
      inviteId: currentChannel.customerId || '',
      workspaceId: workspaceId,
      dispatchDocNumber: dispatchNoteData.awbLrDocketNumber,
      dispatchDate: dispatchNoteData.dispatchDate,
      numOfBoxes: dispatchNoteData.totalBox,
      totalWeightINKg: dispatchNoteData.totalWeight,
      transporterName: dispatchNoteData.transporterName,
      vehicleNumber: dispatchNoteData.vehicleNumber,
      driverName: dispatchNoteData.driverName,
      driverPhone:
        dispatchNoteData.driverPhoneNumber.length === 10
          ? dispatchNoteData.driverPhoneNumber
          : '',
      destinationCity: dispatchNoteData.city,
      destinationZipCode: dispatchNoteData.pincode,
      destinationAddress: dispatchNoteData.fullAddress,
      termsOfDelivery: dispatchNoteData.deliveryTerms,
      orderIds: [parseInt(dispatchNoteData.selectedOrder)],
      invoiceIds: dispatchNoteData.selectedInvoice || [],
    });
  };

  const getDispatchNoteEnum = () => {
    switch (dispatchNoteData?.selectedDocType) {
      case 'DeliveryChallan':
        return DispatchNoteEnum.DELIVERY_CHALLAN;
      case 'eWayBill':
        return DispatchNoteEnum.E_WAY_BILL;
    }

    return '';
  };

  useEffect(() => {
    if (createDispatchNoteRes.isSuccess) {
      uploadDocument({
        workspaceId: workspaceId,
        documentType: 'dispatch',
        mimeType: dispatchNoteData.selectedFileType,
        subType: getDispatchNoteEnum(),
        entityId: createDispatchNoteRes?.data[0]?.id,
      })
        .then((res: any) => {
          return res?.data?.presignedUrl;
        })
        .then((url: string) => {
          //To DO
          onCloseActionDrawer();
        });
    }
  }, [createDispatchNoteRes]);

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
      {props.actionStatus && (
        <div className="dispatch-note-from" style={{ marginTop: '16px' }}>
          {GetString({
            text: 'Upload dispatch note document',
            fontStyle: 'semibold',
            marginTop: '0px',
          })}
          <FileUpload {...props} />
        </div>
      )}
      <DispatchDetails {...props} />
      <TransporterVehicleDetails {...props} />
      <Destination {...props} />
      <TermsOfDelivery {...props} />
      {props?.actionStatus && <Reference {...props} />}
      {props?.actionStatus && (
        <Button
          size="medium"
          variant="contained"
          onClick={onCreateDispatchNoteClick}
          disabled={buttonDisabled}
          style={{
            ...theme.fontConfig.semiBold,
            height: '36px',
            fontSize: '14px',
            color: 'white',
            padding: '8px 12px',
            marginBottom: '16px',
            borderRadius: '8px',
            backgroundColor: buttonDisabled ? 'grey' : '#32A7E8',
            boxShadow: 'none',
            textTransform: 'capitalize',
          }}
        >
          Create Dispatch Note
        </Button>
      )}
    </div>
  );
};

export default DispatchNoteForm;
