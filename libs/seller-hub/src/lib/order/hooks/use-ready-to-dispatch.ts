import { dispatch } from '@zonofi/seller-rtk-store';
import {
  dispatchNoteInitialState,
  DispatchNoteState,
  InvoiceLine,
} from '@zonofi/zono-money-store';
import { useEffect, useState } from 'react';
import { getDocumentAsync, getFileSize } from '../../helper';
import { FileUploadOutput } from '@zonofi/common';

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
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [uploadedFiles, setUploadedFiles] = useState<FileUploadOutput[]>([]);
  const [dispatchNoteData, setDispatchNoteData] = useState<DispatchNoteState>(
    dispatchNoteInitialState
  );
  const [invoiceDetails, setInvoiceDetails] = useState<InvoiceDetailsProps>(
    threadUploadInvoiceintitalState
  );

  const checkIfValidFile = (file: File) => {
    if (!ALLOWED_FILE_TYPES.includes(file.type)) {
      return false;
    }
    const fileNameParts = file.name.split('.');
    if (fileNameParts.length >= 2) return true;
    const regex = /^(?=.*[0-9\s/-])[a-zA-Z0-9\s/-]+$/;
    const valid = regex.test(fileNameParts[fileNameParts.length - 2]);
    return valid;
  };

  const onUpload = async () => {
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
    const result = await getDocumentAsync({
      type: '*',
      multiple: true,
    });
    if (result) {
      const success = result.type === 'success';
      if (success && result?.output) {
        const files = result?.output;
        console.log('files: ', files);
        setUploadedFileDetails(result?.output[0].file);
        let areFilesValid = true;

        files?.forEach((file) => {
          const fileSize = getFileSize(file.size);
          if (fileSize.size > 5 && fileSize.unit === 'mb') {
            setUploadError('Max FIle Size Exceeded');
            areFilesValid = false;
          } else if (!checkIfValidFile(file?.file)) {
            setUploadError('Not a valid format');
            areFilesValid = false;
          } else {
            setUploadError('');
          }
        });
        if (areFilesValid) {
          setUploadedFiles(files?.slice(0, 5));
        }
      }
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
    onUpload,
    invoiceDetails,
    setInvoiceDetails,
    uploadedFiles,
    setUploadedFiles,
  };
};
