import React, { useEffect } from 'react';
import './ready-to-dispatch-screen.scss';
import { BaseLayout } from '../../../layout';
import {
  CommonModal,
  InvoiceForm,
  SVGS,
  UploadInvoice,
  UploadInvoiceActions,
  useReadyToDispatch,
  View,
} from '@zonofi/seller-hub';
import { useNavigate, useParams, useSearchParams } from 'react-router-dom';
import {
  getSellerWorkspaceId,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
} from '@zonofi/zono-money-store';

export const ReadyToDispatchScreen: React.FC = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { orderId } = useParams();
  const orderNumber = searchParams.get('orderNo') ?? '';
  const orderNumId = searchParams.get('orderNumId') ?? '';
  const refOrderNo = searchParams.get('refOrderNo') ?? '';
  const customerId = searchParams.get('customerId') ?? '';
  const customerFirmName = searchParams.get('customerName') ?? '';

  const workspaceId = useAppSelector(getSellerWorkspaceId);

  const [channelDetailsApi, channelDetailsResponse] =
    useLazyGetChannelDetailsQuery();

  const {
    uploadedFiles,
    setUploadedFiles,
    activeSelectOption,
    setActiveSelectionOption,
    errorInput,
    setErrorInput,
    uploadError,
    setUploadError,
    listOptions,
    setListOptions,
    uploadedFileDetails,
    setUploadedFileDetails,
    dispatchNoteData,
    setDispatchNoteData,
    invoiceDetails,
    setInvoiceDetails,
    onUpload,
    showUploadInvoiceDrawer,
    setShowUploadInvoiceDrawer,
  } = useReadyToDispatch(orderId, orderNumber, customerFirmName);
  console.log(
    'orderNumber',
    orderNumber,
    'customerFirmName',
    customerFirmName,
    'refOrderNo',
    refOrderNo,
    'customerId',
    customerId
  );

  useEffect(() => {
    const payload = {
      workspaceId: workspaceId,
      sellerWorkspaceId: workspaceId,
      customerId: customerId,
      channelType: 'C',
    };
    channelDetailsApi(payload);
  }, []);

  return (
    <>
      <BaseLayout
        headerProps={{
          title: 'Ready To Dispatch',
          subtitle: `${customerFirmName} • #${orderNumber}`,
          leftIcon: SVGS.BackArrow,
          onLeftPress: () => {
            navigate(-1);
          },
        }}
        screenProps={{}}
      >
        <View className="ready-to-dispatch-container">
          <UploadInvoice
            files={uploadedFiles}
            setShowUploadInvoiceDrawer={setShowUploadInvoiceDrawer}
          />
          <InvoiceForm
            orderId={orderId!}
            orderNumId={orderNumId}
            orderNo={orderNumber}
            refOrderNo={refOrderNo}
            customerId={customerId}
            uploadedFiles={uploadedFiles}
            setUploadedFiles={setUploadedFiles}
            activeSelectOption={activeSelectOption}
            setActiveSelectionOption={setActiveSelectionOption}
            errorInput={errorInput}
            setErrorInput={setErrorInput}
            uploadError={uploadError}
            setUploadError={setUploadError}
            listOptions={listOptions}
            setListOptions={setListOptions}
            uploadedFileDetails={uploadedFileDetails}
            setUploadedFileDetails={setUploadedFileDetails}
            dispatchNoteData={dispatchNoteData}
            setDispatchNoteData={setDispatchNoteData}
            invoiceDetails={invoiceDetails}
            setInvoiceDetails={setInvoiceDetails}
            channelDetailsApiResponse={channelDetailsResponse?.data}
          />
        </View>
      </BaseLayout>
      {showUploadInvoiceDrawer && (
        <CommonModal
          title={'Upload Invoice'}
          leftText={'Close'}
          isVisible={showUploadInvoiceDrawer}
          onLeftAction={() => setShowUploadInvoiceDrawer(false)}
          children={<UploadInvoiceActions onUpload={onUpload} />}
        />
      )}
    </>
  );
};
