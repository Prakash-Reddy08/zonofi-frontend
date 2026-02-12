import React, { useEffect, useState } from 'react';
import { ScreenWrapper } from '../../layout';
import {
  FileUploadOutput,
  getExtraDetails,
  useAppSelector,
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
  InvoiceInfoToggleSection,
  PaymentModalGroup,
  TermsDeliveryDetails,
  TransporterVehicleDetails,
  UploadInvoiceForm,
  useMediaHandlers,
  useParseInvoice,
  useUploadDispatch,
} from '@zonofi/seller-hub';

export const UploadInvoiceScreen: React.FC = () => {
  const customerDetails = useAppSelector(getExtraDetails);

  const [uploadedMedia, setUploadedMedia] = useState<FileUploadOutput[]>([]);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({});
  const [isUpdateCustomer, setIsUpdateCustomer] = useState<boolean>(false);
  const [formData, setFormData] = useState<Record<string, string | string[]>>(
    {}
  );

  useEffect(() => {
    setFormData({});
    setOpenSections({});
  }, [uploadedMedia]);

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
    onAfterDelete: (media, deletedParseId) => {
      if (media.lastModified === deletedParseId) {
        setFormData({});
        setOpenSections({});
      }
    },
    maxFiles: 1,
  });

  const { channelId, isLoading } = useParseInvoice({
    selectedMedia,
    imageParseState,
    setFormData,
    setOpenSections,
  });

  const {
    orderDropdownOptions,
    isFormValid,
    onUploadInvoice,
    handleChange,
    handleToggle,
  } = useUploadDispatch({
    uploadedMedia,
    formData,
    channelId,
    setFormData,
    setOpenSections,
    isUpdateCustomer,
  });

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
              {isLoading ? (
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

          {!isLoading &&
            INVOICE_SECTIONS.map((section) => (
              <InvoiceInfoToggleSection
                key={section.key}
                title={section.title}
                checked={Boolean(openSections[section.key])}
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
          disabled={!isFormValid || isLoading}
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
