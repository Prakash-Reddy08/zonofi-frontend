import React, { useContext, useEffect, useState } from 'react';
import DispatchDetails from '../components/form-section/dispatch-details';
import TransporterVehicleDetails from '../components/form-section/transporter-vehicle-details';
import Destination from '../components/form-section/destination';
import TermsOfDelivery from '../components/form-section/terms-of-delivery';
import Reference from '../components/form-section/reference';
import { DispatchNoteState } from '../create-dispatch-note';
import { Button, Skeleton } from '@mui/material';
import { ThemeContext, ToastType, TostMsg } from '@zonofi/shared';
import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useCreateDispatchNoteMutation,
  useUploadWorkspaceDocumentsMutation,
  DispatchNoteEnum,
  getSelectedCustomerDetails,
} from '@zonofi/seller-rtk-store';
import { UploadToS3 } from '@zonofi/common';

interface DispatchNoteFormProps {
  dispatchNoteData: DispatchNoteState;
  setToastMsg: React.Dispatch<React.SetStateAction<TostMsg>>;
  onChange: (key: string, val: any) => any;
  onCloseActionDrawer?: any;
}

const DispatchNoteForm = (props: DispatchNoteFormProps) => {
  const { dispatchNoteData, onCloseActionDrawer, setToastMsg } = props;
  const { theme } = useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const workspaceId = useAppSelector(getWorkspaceId);
  const selectedCustomer = useAppSelector(getSelectedCustomerDetails);
  const [buttonDisabled, setButtonDisabled] = useState(false);
  const [uploadDocument] = useUploadWorkspaceDocumentsMutation();

  const getSkeleton = () => {
    return <Skeleton animation="wave" height={'44px'} />;
  };

  const totalBoxWeightButton =
    dispatchNoteData?.totalBox === '' && dispatchNoteData?.totalWeight === '';

  useEffect(() => {
    setButtonDisabled(
      !dispatchNoteData?.awbLrDocketNumber?.trim() ||
        !dispatchNoteData?.dispatchDate ||
        dispatchNoteData?.isFileUploaded === false ||
        totalBoxWeightButton
    );
  }, [
    dispatchNoteData?.awbLrDocketNumber,
    dispatchNoteData?.dispatchDate,
    dispatchNoteData?.isFileUploaded,
    dispatchNoteData?.totalBox,
    dispatchNoteData?.totalWeight,
  ]);

  const [createDispatchNote, createDispatchNoteRes] =
    useCreateDispatchNoteMutation();

  const getDispatchNoteEnum = () => {
    switch (dispatchNoteData?.selectedDocType) {
      case 'CourierReceipt':
        return DispatchNoteEnum.COURIER_RECEIPT;
      case 'LorryReceipt':
        return DispatchNoteEnum.LORRY_RECEIPT;
      case 'Invoice':
        return DispatchNoteEnum.INVOICE;
      case 'DeliveryChallan':
        return DispatchNoteEnum.DELIVERY_CHALLAN;
      case 'eWayBill':
        return DispatchNoteEnum.E_WAY_BILL;
    }

    return '';
  };

  const onCreateDispatchNoteClick = () => {
    createDispatchNote({
      inviteId: selectedCustomer?.id || currentChannel?.customerId || '',
      workspaceId: workspaceId,
      dispatchDocNumber: dispatchNoteData.awbLrDocketNumber,
      dispatchDate: dispatchNoteData?.dispatchDate?.slice(0, 10) || '',
      numOfBoxes: dispatchNoteData.totalBox,
      totalWeightINKg: dispatchNoteData.totalWeight,
      transporterName: dispatchNoteData.transporterName,
      vehicleNumber: dispatchNoteData.vehicleNumber,
      driverName: dispatchNoteData.driverName,
      type: getDispatchNoteEnum(),
      driverPhone:
        dispatchNoteData.driverPhoneNumber.length === 10
          ? dispatchNoteData.driverPhoneNumber
          : '',
      channelId: currentChannel?.id,
      destinationCity: dispatchNoteData.city,
      destinationZipCode: dispatchNoteData.pincode,
      destinationAddress: dispatchNoteData.fullAddress,
      termsOfDelivery: dispatchNoteData.deliveryTerms,
      orderIds: dispatchNoteData.selectedOrder.map((item) => Number(item)),
      invoiceIds: dispatchNoteData.selectedInvoice || [],
    });
  };

  useEffect(() => {
    if (createDispatchNoteRes.isSuccess) {
      if (dispatchNoteData.selectedFileType && dispatchNoteData.uri) {
        uploadDocument({
          workspaceId: workspaceId,
          documentType: 'dispatch',
          mimeType: dispatchNoteData.selectedFileType,
          subType: getDispatchNoteEnum(),
          entityId: createDispatchNoteRes?.data?.id,
        })
          .then((res: any) => {
            try {
              UploadToS3(res?.data?.presignedUrl, {
                uri: dispatchNoteData.uri?.toString(),
                type: dispatchNoteData?.selectedFileType,
              });
              return res?.data?.presignedUrl;
            } catch (e) {
              console.log('error', e);
            }
          })
          .then((presignedUrl) => {
            createDispatchNote({
              id: createDispatchNoteRes?.data?.id,
              channelId: currentChannel?.id || '',
              inviteId:
                selectedCustomer?.id || currentChannel?.customerId || '',
              workspaceId: workspaceId,
              dispatchDocNumber: createDispatchNoteRes?.data.dispatchDocNumber,
              dispatchDate: dispatchNoteData.dispatchDate?.slice(0, 10),
              type: getDispatchNoteEnum(),
              docs: {
                [getDispatchNoteEnum()]: presignedUrl,
              },
            });
          })
          .finally(() => {
            console.log('Finally Called');
            onCloseActionDrawer();
            setToastMsg({
              toast: true,
              toastType: ToastType.SUCCESS,
              msg: 'Dispatch Note Created Sucessfully',
              title: 'Success',
            });
          })
          .catch((error) => {
            setToastMsg({
              toast: true,
              toastType: ToastType.ERROR,
              msg: 'Something went wrong. Please try again.',
              title: 'Error',
            });
            console.log(error);
          });
      } else {
        onCloseActionDrawer();
        setToastMsg({
          toast: true,
          toastType: ToastType.SUCCESS,
          msg: 'Dispatch Note Created Sucessfully',
          title: 'Success',
        });
      }
    }
  }, [createDispatchNoteRes.isSuccess]);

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
      {dispatchNoteData.isFileUploading ? (
        getSkeleton()
      ) : (
        <Reference {...props} />
      )}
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
    </div>
  );
};

export default DispatchNoteForm;
