import { useEffect, useState } from 'react';
import {
  FileUploadOutput,
  getWorkspaceId,
  useAppSelector,
  useLazyGetChannelDetailsQuery,
  useLazyGetInvoiceParsedDataQuery,
} from '@zonofi/zono-money-store';
import { isEmpty, isNil } from 'lodash';
import moment from 'moment';
import { useParams } from 'react-router-dom';

const SECTION_FIELD_KEYS: Record<string, string[]> = {
  dispatch: ['dispatchDocNo', 'dispatchDate', 'totalBox', 'totalWeight'],
  transporter: [
    'transporterName',
    'vehicleNumber',
    'driverName',
    'driverPhone',
  ],
  destination: ['cityName', 'Pincode', 'address'],
  terms: ['termsOfDelivery'],
};

interface useParseInvoiceProps {
  selectedMedia: FileUploadOutput | undefined;
  imageParseState: {
    shouldParseImage: boolean;
    imageIdToParse?: number | undefined;
  };
  setFormData: React.Dispatch<
    React.SetStateAction<Record<string, string | string[]>>
  >;
  setOpenSections: React.Dispatch<
    React.SetStateAction<Record<string, boolean>>
  >;
}

export const useParseInvoice = ({
  selectedMedia,
  imageParseState,
  setFormData,
  setOpenSections,
}: useParseInvoiceProps) => {
  const { customerId = '' } = useParams();
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [channelId, setChannelId] = useState<string>('');

  const [channelDetailsApi, channelDetailsResponse] =
    useLazyGetChannelDetailsQuery();
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetInvoiceParsedDataQuery();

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

  useEffect(() => {
    if (
      !isEmpty(selectedMedia) &&
      channelId &&
      imageParseState?.shouldParseImage
    ) {
      setFormData({});
      setOpenSections({});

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

  useEffect(() => {
    if (invoiceParsedDataResponse.isSuccess && invoiceParsedDataResponse.data) {
      const parsed = invoiceParsedDataResponse.data;

      // map parsed → formData
      const updatedFormData: Record<string, string> = {
        invoiceNumber: parsed.invoiceNumber || '',
        invoiceAmount: parsed.invoiceAmount || '',
        invoiceDate: parsed.invoiceDate
          ? moment(parsed.invoiceDate).format('DD/MM/YYYY')
          : '',
        dueDate: parsed.dueDate
          ? moment(parsed.dueDate).format('DD/MM/YYYY')
          : '',
        note: parsed.otherReferences || '',
        address: parsed.destination || '',
        Pincode: parsed.Pincode || '',
        dispatchDocNo: parsed.dispatchDocNo || '',
        dispatchDate: parsed.deliveryNoteDate
          ? moment(parsed.deliveryNoteDate).format('DD/MM/YYYY')
          : '',
        termsOfDelivery: parsed.termsOfDelivery || '',
      };
      setFormData((prev) => ({
        ...prev,
        ...updatedFormData,
      }));

      const newOpenSections: Record<string, boolean> = {};
      Object.entries(SECTION_FIELD_KEYS).forEach(([sectionKey, fieldKeys]) => {
        const hasAnyValue = fieldKeys.some((fieldKey) => {
          const value = updatedFormData[fieldKey];
          return !isNil(value) && !isEmpty(value);
        });

        if (hasAnyValue) {
          newOpenSections[sectionKey] = true;
        }
      });
      setOpenSections(newOpenSections);
    }
  }, [invoiceParsedDataResponse]);

  return {
    isLoading:
      invoiceParsedDataResponse?.isLoading ||
      invoiceParsedDataResponse?.isFetching,
    channelId,
  };
};
