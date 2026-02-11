import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  FileUploadOutput,
  getExtraDetails,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
  useLazyGetInvoiceParsedDataQuery,
  useListOrdersMutation,
} from '@zonofi/zono-money-store';
import './upload-invoice-screen.scss';
import {
  CommonButton,
  HeaderCard,
  ListSkeleton,
  UploadMediaView,
} from '@zonofi/seller-hub/components';
import {
  DestinationDetails,
  DispatchInfoDetails,
  invoiceDetails,
  InvoiceInfoToggleSection,
  OrderStatusEnum,
  PaymentModalGroup,
  SortDirection,
  TermsDeliveryDetails,
  TransporterVehicleDetails,
  UploadInvoiceForm,
  useMediaHandlers,
} from '@zonofi/seller-hub';
import { useParams } from 'react-router-dom';
import moment from 'moment';
import { isEmpty, isNil } from 'lodash';

export const UploadInvoiceScreen: React.FC = () => {
  const { customerId = '' } = useParams();
  const customerDetails = useAppSelector(getExtraDetails);
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const [formData, setFormData] = useState<Record<string, string | string[]>>(
    {}
  );
  const [uploadedMedia, setUploadedMedia] = useState<FileUploadOutput[]>([]);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [isUpdateCustomer, setIsUpdateCustomer] = useState<boolean>(false);
  const [fetchOrdersApi, ordersApiResponse] = useListOrdersMutation();
  const [channelDetailsApi, channelDetailsResponse] =
    useLazyGetChannelDetailsQuery();
  const [channelId, setChannelId] = useState<string>('');
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();

  const {
    selectedMedia,
    activeModal,
    imageParseState,
    onMediaPress,
    onThreeDotPress,
    mediaActions,
    uploadMediaActions,
    setActiveModal,
  } = useMediaHandlers({
    setUploadedMedia,
  });

  const handleChange = (key: string, value: string) => {
    setFormData((prev) => ({
      ...prev,
      [key]: value,
    }));
  };

  const handleToggle = (key: string) => {
    setOpenSections((prev) => ({
      ...prev,
      [key]: !prev[key],
    }));
  };

  const INVOICE_SECTIONS = [
    {
      key: 'dispatch',
      title: 'Dispatch Details',
      component: (
        <DispatchInfoDetails formData={formData} onChange={handleChange} />
      ),
    },
    {
      key: 'transporter',
      title: 'Transporter Vehicle Details',
      component: (
        <TransporterVehicleDetails
          formData={formData}
          onChange={handleChange}
        />
      ),
    },
    {
      key: 'destination',
      title: 'Destination',
      component: (
        <DestinationDetails
          formData={formData}
          onChange={handleChange}
          isEnabled={isUpdateCustomer}
          onCheckBoxPress={() => setIsUpdateCustomer((prev) => !prev)}
        />
      ),
    },
    {
      key: 'terms',
      title: 'Terms of Delivery',
      component: (
        <TermsDeliveryDetails formData={formData} onChange={handleChange} />
      ),
    },
  ];

  useEffect(() => {
    fetchOrdersApi({
      params: {
        workspaceId: sellerWorkspaceId,
        customerId: customerId,
      },
      body: {
        workspaceId: sellerWorkspaceId,
        customerId: customerId,
        skip: 1,
        sortBy: 'orderPlacedAt',
        sortDirection: SortDirection.DESCENDING,
        includeInvoice: true,
        startDate: moment()
          .subtract(1, 'year')
          .startOf('year')
          .format()
          .toString(),
        endDate: moment().endOf('day').format().toString(),
        pageNo: 1,
        pageSize: 50,
        filterModel: {
          headDivisionIds: [],
          divisionIds: [],
          cfaIds: [],
          status: [
            OrderStatusEnum.APPROVED,
            OrderStatusEnum.CONFIRMED,
            OrderStatusEnum.WAITING_FOR_CONFIRMATION,
          ],
          customerIds: [customerId],
        },
      },
    });
  }, []);

  useEffect(() => {
    const payload = {
      workspaceId: sellerWorkspaceId,
      sellerWorkspaceId: sellerWorkspaceId,
      customerId: customerId,
      channelType: 'C',
    };
    channelDetailsApi(payload);
  }, []);

  useEffect(() => {
    if (channelDetailsResponse.isSuccess && channelDetailsResponse.data?.id) {
      setChannelId(channelDetailsResponse.data?.id);
    }
  }, [channelDetailsResponse]);

  const orderDropdownOptions = React.useMemo(() => {
    if (!ordersApiResponse?.data?.order) return [];

    return ordersApiResponse.data.order
      .filter((order) => order?.orderMetaData?.refOrderNumber)
      .map((order) => ({
        label: order.orderMetaData.refOrderNumber,
        value: String(order.id),
      }));
  }, [ordersApiResponse]);

  const isFormValid = React.useMemo(() => {
    const areRequiredFieldsFilled = invoiceDetails
      .filter((field) => field.required)
      .every((field) => {
        const value = formData[field.key];

        if (Array.isArray(value)) {
          return !isEmpty(value);
        }
        return !isNil(value) && !isEmpty(value);
      });

    return areRequiredFieldsFilled && uploadedMedia.length > 0;
  }, [formData, uploadedMedia]);

  useEffect(() => {
    if (
      !isEmpty(selectedMedia) &&
      channelId &&
      imageParseState?.shouldParseImage
    ) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        channelId,
        inviteId: customerId,
        workspaceId: sellerWorkspaceId,
        text: 'Upload Invoice',
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', selectedMedia!.file);
      fetchInvoiceParsedData({
        sellerWorkspaceId: sellerWorkspaceId,
        body: formData,
      });
    }
  }, [selectedMedia, channelId, imageParseState?.shouldParseImage]);

  const onUploadInvoice = () => {};

  return (
    <>
      <ScreenWrapper
        headerProps={{
          title: 'Upload Invoice',
          subtitle: customerDetails?.customerName || '',
        }}
        disableScroll
      >
        <div className="upload-invoice-view">
          {/* ================= DOCUMENT UPLOAD ================= */}
          <div>
            <HeaderCard
              title="INVOICE DOCUMENT*"
              subtitle="Upload your invoice receipts. We accept JPG, PDF, PNG upto 5MB."
            />
            <UploadMediaView
              uploadedMedia={uploadedMedia}
              selectedMedia={selectedMedia}
              onUploadPress={() => setActiveModal('MEDIA_UPLOAD')}
              onMediaPress={onMediaPress}
              onThreeDotPress={onThreeDotPress}
              imageIdToParse={imageParseState?.imageIdToParse}
            />
          </div>

          {/* ================= INVOICE DETAILS ================= */}
          <div>
            <HeaderCard
              title="INVOICE DETAILS"
              subtitle="The information below is pre-populated from the uploaded image."
            />
            <div className="upload-invoice-form-view">
              {invoiceParsedDataResponse?.isLoading ||
              invoiceParsedDataResponse?.isFetching ? (
                <ListSkeleton
                  length={6}
                  height={50}
                  className="list-skeleton-view"
                />
              ) : (
                <UploadInvoiceForm
                  formData={formData}
                  handleChange={handleChange}
                  orderDropdownOptions={orderDropdownOptions}
                />
              )}
            </div>
          </div>

          {INVOICE_SECTIONS.map((section) => (
            <InvoiceInfoToggleSection
              key={section.key}
              title={section.title}
              checked={!!openSections[section.key]}
              onToggle={() => handleToggle(section.key)}
            >
              {section.component}
            </InvoiceInfoToggleSection>
          ))}
        </div>
      </ScreenWrapper>
      <div className="upload-invoice-button-view">
        <CommonButton
          text={'Upload Invoice'}
          onPress={onUploadInvoice}
          spinnerColor={'white'}
          disabled={!isFormValid}
          loading={false}
          spinnerSize={20}
        />
      </div>
      {/* ================= MEDIA MODALS ================= */}
      <PaymentModalGroup
        activeModal={activeModal}
        selectedMediaItem={selectedMedia ?? undefined}
        onClose={() => setActiveModal('NONE')}
        mediaActions={mediaActions}
        uploadMediaActions={uploadMediaActions}
      />
    </>
  );
};
