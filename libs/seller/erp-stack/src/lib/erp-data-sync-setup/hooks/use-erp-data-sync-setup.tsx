import { checkIsValidFile } from '@zonofi/common';
import { Z_PNGS, Z_SVGS } from '@zonofi/seller-design-system';
import {
  ErrorVariants,
  dispatch,
  getWorkspace,
  getWorkspaceId,
  mastersToCode,
  showToast,
  useAppSelector,
  useErpFileUploadMutation,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  Strings,
  getDocumentAsync,
  getFileSize,
} from '@zonofi/shared';
import _ from 'lodash';
import React, { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

export const useERPDataSyncSetup = (goToList: () => void) => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const workspaceCode = useAppSelector(getWorkspace)?.code;

  const [selectedErp, setSelectedErp] = useState<string>('');
  const [selectedType, setSelectedType] = useState<string>('');
  const [selectedMaster, setSelectedMaster] = useState<string>('');
  const [isFileUploaded, setIsFileUploaded] = useState<boolean>(false);
  const [uploadedFile, setUploadedFile] = useState<File>();
  const [uploadedFiles, setUploadedFiles] = useState<Record<string, File>>({});
  const [fileErrors, setFileErrors] = useState<Record<string, string>>({});
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fileError, setFileError] = useState('');
  const [showMasterList, setShowMasterList] = useState<boolean>(false);

  const [uploadFile, uploadFileResponse] = useErpFileUploadMutation();

  const erps: {
    id: string;
    icon: string;
    disable: boolean;
  }[] = [
    {
      id: 'other',
      icon: Z_PNGS.ERPCustom,
      disable: false,
    },
    {
      id: 'tally',
      icon: Z_PNGS.ERP1,
      disable: false,
    },
    {
      id: 'marg',
      icon: Z_PNGS.ERP2Blur,
      disable: true,
    },
    {
      id: 'bizom',
      icon: Z_PNGS.ERP3Blur,
      disable: true,
    },
    {
      id: 'sap',
      icon: Z_PNGS.ERP4Blur,
      disable: true,
    },
    {
      id: 'busy',
      icon: Z_PNGS.ERP5Blur,
      disable: true,
    },
  ];

  const masters = [
    {
      id: 'customer',
      title: 'Customer',
      icon: Z_SVGS.CustomerIcon,
    },
    {
      id: 'product',
      title: 'Product',
      icon: Z_SVGS.ProductIcon,
    },
    {
      id: 'invoice',
      title: 'Invoice',
      icon: Z_SVGS.InvoiceIcon,
    },
    {
      id: 'ledger',
      title: 'Ledger',
      icon: Z_SVGS.LedgerIcon,
    },
    {
      id: 'pricelist',
      title: 'Price List',
      icon: Z_SVGS.PriceListIcon,
    },
    {
      id: 'cart',
      title: 'Cart Upload',
      description:
        'Upload SKU, Customer, and Quantity. Prices will be picked from catalogue and totals will be auto-calculated.',
      icon: Z_SVGS.CartIcon,
      children: [
        {
          id: 'cart',
          title: 'Regular File',
          description: 'Simple rows with SKUs, Customer, and Quantity.',
          image: Z_SVGS.ExcelFile,
        },
        {
          id: 'cart',
          title: 'Pivot File',
          description:
            'Customers in rows, SKUs in columns, quantities in the grid.',
          image: Z_SVGS.PivotFile,
        },
      ],
    },
    {
      id: 'order_inbound',
      title: 'Universal Order Upload',
      description:
        'Upload full order file with SKU, customer, price, tax, and quantity, etc. System uses values from the import directly.',
      icon: Z_SVGS.OrdersIcon,
    },
    { id: 'cfa', title: 'CFA', icon: Z_SVGS.CFAIcon },
    { id: 'division', title: 'Divisions', icon: Z_SVGS.DivisionIcon },
    {
      id: 'customer beat plan',
      title: 'Customer Beat Plan',
      icon: Z_SVGS.CustomerBeatPlanIcon,
    },
    {
      id: 'route beat plan',
      title: 'Route Beat Plan',
      icon: Z_SVGS.OrdersIcon,
    },
    { id: 'trial balance', title: 'Trial Balance', icon: Z_SVGS.OrdersIcon },
    {
      id: 'dispatch',
      title: 'Dispatch Inbound',
      icon: Z_SVGS.OrdersIcon,
    },
  ];

  const openFileSelector = (selectedMaster?: string) => {
    let fileTypesAllowed = {};
    if (selectedErp === 'tally') {
      fileTypesAllowed = {
        type: 'text/xml',
        multiple: false,
      };
    }
    const allowedExtensions = [
      'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
      'application/vnd.ms-excel',
      'text/csv',
      'application/json',
    ];
    if (selectedErp === 'other') {
      fileTypesAllowed = {
        // type: '.xlsx, .csv',
        type: allowedExtensions?.join(','),
        multiple: false,
      };
    }

    getDocumentAsync(fileTypesAllowed)
      .then((result) => {
        if (selectedErp === 'tally') {
          setUploadedFile(result?.output[0]?.file);
          setIsFileUploaded(true);
        } else if (selectedErp === 'other') {
          if (
            allowedExtensions?.includes(result?.output?.[0]?.file?.type || '')
          ) {
            setUploadedFiles((pervState) => {
              return {
                ...pervState,
                [selectedMaster]: result?.output[0]?.file,
              };
            });
          } else {
            dispatch(
              showToast({
                canDisplay: true,
                message: 'Invalid file uploaded',
                responseStatus: 'Upload failed!',
                type: ErrorVariants.DANGER,
              })
            );
          }
        }
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const onFileUpload = () => {
    const formData = new FormData();
    if (selectedErp === 'tally') {
      formData.append('files', uploadedFile);
    } else if (
      selectedErp === 'other' &&
      uploadedFiles &&
      !_.isEmpty(uploadedFiles)
    ) {
      Object.keys(uploadedFiles)?.forEach((key) => {
        let file = uploadedFiles?.[key];
        let newKey = key;
        if (key?.endsWith('beat plan')) {
          const type = key?.split(' ')[0];
          newKey = `beatplan-${type}`;
        }
        formData.append('files', file, `${newKey}-${file?.name}`);
      });
    }

    uploadFile({
      workspaceId,
      params: {
        syncType: 'Manual',
        erpSystemCode: selectedErp === 'tally' ? 'TALLY' : 'CUSTOM',
        companyCode: workspaceCode,
        isBulkUpload: false,
      },
      body: formData,
    });
  };

  const cancelUpload = () => {
    setUploadedFile(undefined);
    setIsFileUploaded(false);
    setFileError('');
  };

  const onSelectAnyMaster = (master: string) => {
    setShowMasterList(false);
    setSelectedMaster(master);
    openFileSelector(master);
  };

  const removeSelectedFile = (master: string) => {
    const temp = { ...uploadedFiles };
    delete temp[master];
    const errors = { ...fileErrors };
    delete errors[master];
    setUploadedFiles({ ...temp });
    setFileErrors({ ...errors });
  };

  useEffect(() => {
    if (uploadedFile) {
      console.log('uploadedFile: ', uploadedFile);
      const fileSize = getFileSize(uploadedFile.size);
      setFileSize(fileSize);
      // if (fileSize.size > 5 && fileSize.unit === 'mb') {
      //   setFileError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      // } else
      if (
        selectedErp === 'tally' &&
        !checkIsValidFile(uploadedFile, ['text/xml'])
      ) {
        setFileError(Strings.INVALID_FILE_FORMAT_ERROR);
      }
      // else {
      //   setFileSize(fileSize);
      //   setFileError('');
      // }
    }
  }, [uploadedFile]);

  useEffect(() => {
    if (uploadFileResponse?.isSuccess) {
      console.log('uploadFileResponse: ', uploadFileResponse?.data);

      if (
        uploadFileResponse?.data?.mastersWithNoColumnMapping &&
        uploadFileResponse?.data?.mastersWithNoColumnMapping?.length !== 0
      ) {
        console.log(
          'uploadFileResponse: ',
          uploadFileResponse?.data?.mastersWithNoColumnMapping
        );
        const params = new URLSearchParams();
        let masters = uploadFileResponse?.data?.mastersWithNoColumnMapping?.map(
          (i) => {
            return mastersToCode?.[i];
          }
        );
        params?.append('masters', masters?.join(','));
        params?.append('erpSyncBatchId', uploadFileResponse?.data?.id);

        console.log('params: ', params);
        console.log('masters: ', masters);

        navigate(
          `${
            ALL_ROUTES.ERP_UPLOAD_BATCH_COLUMN_MAPPING.path
          }?${params?.toString()}`
        );
      } else {
        goToList();
      }
    }
    if (uploadFileResponse?.isError) {
      goToList();
    }
  }, [uploadFileResponse]);

  useEffect(() => {
    setSelectedType('');
    setShowMasterList(false);
  }, [selectedErp]);

  return {
    erps,
    selectedErp,
    setSelectedErp,
    selectedType,
    setSelectedType,
    isFileUploaded,
    uploadedFile,
    openFileSelector,
    fileSize,
    fileError,
    onFileUpload,
    cancelUpload,
    uploadFileResponse,
    showMasterList,
    setShowMasterList,
    onSelectAnyMaster,
    selectedMaster,
    masters,
    uploadedFiles,
    removeSelectedFile,
    fileErrors,
  };
};
