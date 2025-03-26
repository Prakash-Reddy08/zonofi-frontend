import {
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazyGetDispatchNoteParsedDataQuery
} from '@zonofi/seller-rtk-store';
import uuid from 'react-native-uuid';
import { getDocumentAsync, getFileSize } from '@zonofi/shared';
import { useEffect, useState } from 'react';
import { DispatchNoteState } from '../create-dispatch-note';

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
      .replace(/```/g, '')       // Remove closing ```
      .trim();                   // Remove any extra whitespace

    const parsedData = JSON.parse(cleanedText);
    return {
      dispatchDocNo: parsedData.dispatch_number || '',
      deliveryNoteDate: parsedData.date || '',
      customerName: parsedData.name || '',
      phoneNumber: parsedData.phone || '',
      motorVehicleNo: parsedData.vehicle_number || '',
      ...parsedData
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
  
  const workspaceId = useAppSelector(getWorkspaceId);
  const currentChannel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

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
        if (file){
          setUploadedFile(file);
          onChange('uri', result?.output[0]?.uri?.toString());
          setIsFileUploaded(true);
          onChange("isFileUploaded", true);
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
        conversation: { id: uuid.v4() },
        channelId: currentChannel?.id,
        inviteId: currentChannel?.customerId,
        workspaceId: workspaceId,
        text: selectedType,
      };
      formData.append('activity', JSON.stringify(activity));
      formData.append('file', uploadedFile);
      fetchInvoiceParsedData({
        workspaceId:
          selectedPrincipal?.principalWorkspaceId || workspaceId,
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
      const validFormats = ['image/png', 'image/jpeg', 'application/pdf'];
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
      const parsedData = invoiceParsedDataResponse.data.parsedText.response.extracted_data;
      console.log('parsedData: ', parsedData);
      // Object.keys(parsedData).map((key)=>(onChange(key,parsedData[key])))

      onChange('awbLrDocketNumber', parsedData?.lrNo ?? parsedData?.dispatchDocNo ?? '');
      onChange('dispatchDate', parsedData?.deliveryNoteDate ?? parsedData?.date ?? '');
      // onChange('totalBox','')
      // onChange('totalWeight','')
      onChange('transporterName', parsedData?.dispatchedThrough ?? parsedData?.transport_name ?? '');
      onChange('vehicleNumber', parsedData?.['vehicle_number'] ?? parsedData?.motorVehicleNo ?? '');
      // onChange('driverName',parsedData)
      onChange('driverPhoneNumber',parsedData?.driverPhoneNumber ?? parsedData?.phone ?? '');
      onChange('city',parsedData?.city ?? parsedData?.destination ?? '');
      onChange('pincode',parsedData?.Pincode ?? parsedData?.pincode ?? '');
      onChange('fullAddress', parsedData?.destination ?? '');
      // onChange('customerMaster',parsedData)
      onChange('deliveryTerms', parsedData?.termsOfDelivery ?? '');
      // onChange('selectedOrder',parsedData)
      // onChange('selectedInvoice',parsedData)
    }
  }, [invoiceParsedDataResponse]);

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
