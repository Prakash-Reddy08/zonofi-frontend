import {
  getChatActionDrawer,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteParsedDataQuery,
} from '@zonofi/seller-rtk-store';
import { v4 as uuidv4 } from 'uuid';
import { getDocumentAsync, getFileSize } from '@zonofi/shared';
import { useEffect, useMemo, useState } from 'react';
import { DispatchNoteState } from '../create-dispatch-note';
import {
  isS3Media,
  MediaAction,
  useHandleMediaDownload,
} from '@zonofi/chats-common';
import { ImageFileExtensions } from '@zonofi/common';

interface UploadFileSetupProps {
  dispatchNoteData: DispatchNoteState;
  onChange: (key: string, val: any) => void;
}

interface ParsedDispatchData {
  dispatch_number?: string;
  date?: string;
  name?: string;
  phone?: string | null;
  vehicle_number?: string | null;
  [key: string]: any;
}

const parse = (text: string): ParsedDispatchData => {
  try {
    // Clean the string by removing markdown formatting
    const cleanedText = text
      .replace(/```json\n/g, '') // Remove opening ```json
      .replace(/```/g, '') // Remove closing ```
      .trim(); // Remove any extra whitespace

    const parsedData = JSON.parse(cleanedText);
    return {
      dispatchDocNo: parsedData.dispatch_number || '',
      deliveryNoteDate: parsedData.date || '',
      customerName: parsedData.name || '',
      phoneNumber: parsedData.phone || '',
      motorVehicleNo: parsedData.vehicle_number || '',
      ...parsedData,
    };
  } catch (error) {
    console.error('Error parsing dispatch note data:', error, text);
    return {};
  }
};

export const useUploadFileSetup = (props: UploadFileSetupProps) => {
  const { onChange } = props;
  const [selectedType, setSelectedType] = useState<string>('');
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileError, setFileError] = useState('');
  const [fetchInvoiceParsedData, invoiceParsedDataResponse] =
    useLazyGetDispatchNoteParsedDataQuery();

  const actionDrawer = useAppSelector(getChatActionDrawer);
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const { generateFileUrlPayload } = actionDrawer;

  const fallbackMimetype = useMemo(() => {
    if (generateFileUrlPayload && isS3Media(generateFileUrlPayload)) {
      const ext = generateFileUrlPayload?.cntType?.toLowerCase() || '';
      if (ImageFileExtensions.includes(ext)) {
        if (['whatsapp-image', 'sendPaymentRequestQR'].includes(ext))
          return ext;
        if (ext === 'svg') return 'image/svg+xml';
        return 'image/' + (ext === 'jpg' ? 'jpeg' : ext);
      }
    }

    return 'application/octet-stream';
  }, [generateFileUrlPayload]);

  const { getMedia } = useHandleMediaDownload({
    onSuccess: async (url: string, action: MediaAction) => {
      if (action === 'download') {
        try {
          const response = await fetch(url);
          const blob = await response.blob();

          const urlParts = url.split('/');
          const filename = 'cached-dispatch-note';

          const mimeType =
            blob.type || fallbackMimetype || 'application/octet-stream';

          const file = new File([blob], filename, { type: mimeType });

          console.log('File created successfully:', {
            name: file.name,
            type: file.type,
            size: file.size,
            uri: file.arrayBuffer(),
          });

          setUploadedFile(file);
          onChange('uri', file.arrayBuffer().toString());
          setIsFileUploaded(true);
          onChange('isFileUploaded', true);
        } catch (error) {
          console.error('Error creating file from URL:', error);
          setFileError('Failed to process downloaded file');
        }
      }
    },
    onError: (error) => {
      console.error('Media download error:', error);
      setFileError('Failed to download file');
    },
  });

  const fileOption = [
    'Courier Receipt',
    'Delivery Challan',
    'eWay Bill',
    'Lorry Receipt',
    'Invoice',
  ];

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result) => {
        const file = result?.output[0]?.file;
        if (file) {
          setUploadedFile(file);
          onChange('uri', result?.output[0]?.uri?.toString());
          setIsFileUploaded(true);
          onChange('isFileUploaded', true);
        }
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const onFileUpload = () => {
    if (uploadedFile) {
      const formData = new FormData();
      const activity = {
        type: 'upload',
        intent: 'invoice',
        conversation: { id: uuidv4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        text: selectedType,
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFile);
      fetchInvoiceParsedData({
        workspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
        body: formData,
      });
      onChange('isFileUploading', true);
    }
  };

  const cancelUpload = () => {
    setUploadedFile(undefined);
    setIsFileUploaded(false);
    setFileError('');

    for (const key in props.dispatchNoteData) {
      if (key === 'selectedInvoice' || key === 'selectedOrder') {
        onChange(key, []);
        continue;
      }
      onChange(key, '');
    }

    onChange('isFileUploaded', false);
  };

  useEffect(() => {
    if (uploadedFile) {
      console.log('uploadedFile: ', uploadedFile);

      // Validate file format
      const validFormats = [
        'image/png',
        'png',
        'image/jpeg',
        'jpeg',
        'application/pdf',
        'pdf',
      ];
      if (!validFormats.includes(uploadedFile.type)) {
        setFileError(
          'Invalid file format. Only PNG, JPEG, and PDF are allowed.'
        );
        return;
      }

      // Get file size
      const fileSize = getFileSize(uploadedFile.size);

      // Check file size (max 5 MB)
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setFileError('File size exceeded. Maximum allowed size is 5 MB.');
      } else {
        props.onChange('selectedFileType', uploadedFile?.type);
        onFileUpload();
        setFileSize(fileSize);
        setFileError(''); // Clear error if file is valid
      }
    }
  }, [uploadedFile]);

  useEffect(() => {
    if (
      !invoiceParsedDataResponse.isFetching &&
      invoiceParsedDataResponse.isSuccess
    ) {
      onChange('isFileUploading', false);
      const parsedData =
        invoiceParsedDataResponse.data.parsedText.response.extracted_data;
      console.log('parsedData: ', parsedData);

      // Only call onChange when the data exists
      if (
        parsedData?.lrNo ||
        parsedData?.dispatchDocNo ||
        parsedData?.dispatch_number ||
        parsedData?.DispatchDocNo ||
        parsedData?.dispatch_number
      ) {
        onChange(
          'awbLrDocketNumber',
          parsedData?.lrNo ||
            parsedData?.dispatchDocNo ||
            parsedData?.dispatch_number ||
            parsedData?.DispatchDocNo ||
            parsedData?.dispatch_number ||
            ''
        );
      }

      if (parsedData?.deliveryNoteDate || parsedData?.date) {
        onChange(
          'dispatchDate',
          parsedData?.deliveryNoteDate ?? parsedData?.date ?? ''
        );
      }

      if (parsedData?.dispatchedThrough || parsedData?.transport_name) {
        onChange(
          'transporterName',
          parsedData?.dispatchedThrough ?? parsedData?.transport_name ?? ''
        );
      }

      if (parsedData?.motorVehicleNo || parsedData?.vehicle_number) {
        console.log(
          'parsedData?.motorVehicleNo: ',
          parsedData?.motorVehicleNo,
          parsedData?.vehicle_number
        );
        onChange(
          'vehicleNumber',
          parsedData?.motorVehicleNo ?? parsedData?.vehicle_number ?? ''
        );
      }

      if (parsedData?.driverPhoneNumber || parsedData?.phone) {
        onChange(
          'driverPhoneNumber',
          parsedData?.driverPhoneNumber ?? parsedData?.phone ?? ''
        );
      }

      if (parsedData?.Pincode) {
        onChange('pincode', parsedData?.Pincode);
      }

      if (parsedData?.destination) {
        onChange('fullAddress', parsedData?.destination);
      }

      if (parsedData?.termsOfDelivery) {
        onChange('deliveryTerms', parsedData?.termsOfDelivery);
      }
      if (parsedData?.city) {
        onChange('city', parsedData?.city);
      }
    }
  }, [invoiceParsedDataResponse]);

  useEffect(() => {
    if (generateFileUrlPayload) getMedia(generateFileUrlPayload, 'download');
  }, [generateFileUrlPayload]);

  return {
    selectedType,
    setSelectedType,
    fileOption,
    isFileUploaded,
    fileSize,
    fileError,
    uploadedFile,
    onFileUpload,
    cancelUpload,
    openFileSelector,
  };
};
