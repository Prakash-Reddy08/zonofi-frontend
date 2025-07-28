import {
  dispatchNoteInitialState,
  DispatchNoteState,
  InvoiceLine,
} from '@zonofi/zono-money-store';
import { useEffect, useState } from 'react';
import { getDocumentAsync, getFileSize } from '../../helper';
import { FileUploadOutput } from '@zonofi/common/types/interface';

export interface InvoiceDetailsProps {
  orderNumbers: string[];
  invoiceNumber: string;
  invoiceAmount: string;
  invoiceDate: any;
  dueDate: any;
  disableAmount: boolean;
  note: string;
  SenderPhoneNumber: string;
  ShipToPhoneNumber: string;
  SenderGstin: string;
  buyersOrderNo: string;
  deliveryNote: string;
  deliveryNoteDate: string;
  destination: string;
  dispatchDocNo: string;
  dispatchedThrough: string;
  eWayBillNumber: string;
  irn: string;
  motorVehicleNo: string;
  otherReferences: string;
  paymentStatus: string;
  termsOfDelivery: string;
  totalAmount: string;
}

export const useReadyToDispatch = (
  orderId: string = '',
  orderNo: string = '',
  customerFirmName: string = ''
) => {
  const ALLOWED_FILE_TYPES = ['application/pdf', 'image/jpeg', 'image/png'];
  const threadUploadInvoiceintitalState = {
    orderNumbers: [orderNo],
    invoiceNumber: '',
    invoiceAmount: '',
    invoiceDate: new Date()?.toISOString(),
    dueDate: '',
    disableAmount: false,
    note: '',
    SenderPhoneNumber: '',
    ShipToPhoneNumber: '',
    SenderGstin: '',
    buyersOrderNo: '',
    deliveryNote: '',
    deliveryNoteDate: '',
    destination: '',
    dispatchDocNo: '',
    dispatchedThrough: '',
    eWayBillNumber: '',
    irn: '',
    motorVehicleNo: '',
    otherReferences: '',
    paymentStatus: '',
    termsOfDelivery: '',
    totalAmount: '',
  };
  const [files, setFiles] = useState<File[]>([]);
  const [activeSelectOption, setActiveSelectionOption] = useState('invoice');
  const [errorInput, setErrorInput] = useState('');
  const [uploadError, setUploadError] = useState('');
  const [listOptions, setListOptions] = useState<InvoiceLine[]>([]);
  const [uploadedFileDetails, setUploadedFileDetails] =
    useState<FileUploadOutput>();
  const [uploadedFiles, setUploadedFiles] = useState<FileUploadOutput[]>([]);
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchNoteState>(
    dispatchNoteInitialState
  );
  const [invoiceDetails, setInvoiceDetails] = useState<InvoiceDetailsProps>(
    threadUploadInvoiceintitalState
  );
  const [showUploadInvoiceDrawer, setShowUploadInvoiceDrawer] =
    useState<boolean>(false);

  const checkIfValidFile = (file: FileUploadOutput) => {
    console.log('filetype : ', file?.file?.type);
    if (!ALLOWED_FILE_TYPES.includes(file.file.type!)) {
      return false;
    }
    const fileNameParts = file.name.split('.');
    if (fileNameParts.length >= 2) return true;
    const regex = /^(?=.*[0-9\s/-])[a-zA-Z0-9\s/-]+$/;
    const valid = regex.test(fileNameParts[fileNameParts.length - 2]);
    return valid;
  };

  const handleFileUpload = async (options: any = { type: '*' }) => {
    setDispatchNoteData(dispatchNoteInitialState);
    setInvoiceDetails({
      ...invoiceDetails,
      invoiceNumber: '',
      invoiceAmount: '',
      invoiceDate: new Date()?.toISOString(),
      dueDate: '',
      disableAmount: false,
      note: '',
    });
    setErrorInput('');

    try {
      if (options.useDocumentAsync) {
        try {
          const result = await getDocumentAsync({
            multiple: true,
          });
          console.log('result : ', result);
          if (result && result.type === 'success' && result?.output) {
            processFiles(result?.output);
          }
        } catch (e) {
          console.error('Error during file upload:', e);
        }
      } else {
        // New camera/gallery logic
        console.log('options: ', options);
        const input = document.createElement('input');
        input.type = 'file';
        input.accept = options.type === 'camera' ? 'image/*' : 'image/*';
        if (options.type === 'camera') {
          input.capture = 'environment'; // Use 'user' for front camera
        }

        return new Promise((resolve: any) => {
          input.onchange = (e: any) => {
            const files = e?.target?.files;
            if (files && files.length > 0) {
              processFiles(Array.from(files));
            }
            resolve();
          };
          input.click();
        });
      }
    } catch (e) {
      console.error('Error during file upload:', e);
      setUploadError('Failed to upload files');
    }
  };

  const processFiles = (files: FileUploadOutput[]) => {
    console.log('files: ', files);
    setUploadedFileDetails(files?.[0]);

    let areFilesValid = true;
    files.forEach((file) => {
      const fileSize = getFileSize(Number(file?.size));
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setUploadError('Max File Size Exceeded');
        areFilesValid = false;
      } else if (!checkIfValidFile(file)) {
        setUploadError('Not a valid format');
        areFilesValid = false;
      } else {
        setUploadError('');
      }
    });

    if (areFilesValid) {
      setUploadedFiles(files?.slice(0, 5));
      setShowUploadInvoiceDrawer(false);
    } else {
      console.log('Not a valid format');
    }
  };

  useEffect(() => {
    console.log(
      'uploaded Files : ',
      uploadedFiles,
      ' uploadedFileDetails : ',
      uploadedFileDetails
    );
  }, [uploadedFiles, uploadedFileDetails]);

  useEffect(() => {
    setInvoiceDetails((prevState) => {
      return { ...prevState, orderNumbers: [orderNo] };
    });
  }, [orderNo]);

  return {
    files,
    setFiles,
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
    onUpload: handleFileUpload,
    invoiceDetails,
    setInvoiceDetails,
    uploadedFiles,
    setUploadedFiles,
    showUploadInvoiceDrawer,
    setShowUploadInvoiceDrawer,
  };
};
