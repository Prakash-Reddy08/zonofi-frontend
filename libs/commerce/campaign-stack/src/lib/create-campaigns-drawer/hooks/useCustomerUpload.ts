import React, { useEffect, useState, useContext } from 'react';

import {
  ColumnConfig,
  getWorkspace,
  useAppSelector,
  useCampaignCustomerUploadMutation,
  useLazyGetCampaignCustomersQuery,
  CampaignCustomer,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  ThemeContext,
  getDocumentAsync,
  getFileSize,
} from '@zonofi/shared';
import { checkIsValidFile } from '@zonofi/common';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { CampaignDataProps } from '../CreateCampaignsDrawer';
import _ from 'lodash';

interface CustomersUploadHookProps {
  campaignData: CampaignDataProps;
  setParsedCustomerData: React.Dispatch<
    React.SetStateAction<CampaignCustomer[]>
  >;
  onChangeCampaign: (key: string, val: any) => void;
  onClose: () => void;
}

export interface fileData {
  uri: string;
  type: string;
  data: any;
  fileName: string;
}

export const useCustomersUpload = (props: CustomersUploadHookProps) => {
  const [uploadCustomer, uploadCustomerResponse] =
    useCampaignCustomerUploadMutation();
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [fetchCampaignCustomer, campaignCustomersResponse] =
    useLazyGetCampaignCustomersQuery();

  const [fileData, setFileData] = useState<fileData>({
    uri: '',
    type: '',
    data: '',
    fileName: '',
  });
  const [selectedColumn, setSelectedColumn] = useState({
    fileCoumn: '',
    dbColumn: '',
  });
  const [warningModal, setWarningModal] = useState(false);
  const [isFileParsed, setIsFileParsed] = useState(false);
  const { theme } = useContext(ThemeContext);

  const [columnData, setColumnData] = useState<{
    fileCoumn: {
      field: string;
      label: string;
    }[];
    dbColumn: {
      field: string;
      label: string;
    }[];
    previewData: any[];
    fileConfig: Record<any, ColumnConfig>;
  }>({
    fileCoumn: [],
    dbColumn: [],
    previewData: [],
    fileConfig: {},
  });
  const workspace = useAppSelector(getWorkspace);

  const onChange = (key: string, val: any) => {
    setSelectedColumn((prevState) => {
      return {
        ...prevState,
        [key]: val,
      };
    });
  };

  const ALLOWED_MIME_TYPES = [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
    'text/csv',
  ];

  React.useEffect(() => {
    if (uploadedFileDetails) {
      const fileSize = getFileSize(uploadedFileDetails.size);
      if (fileSize.size > 5 && fileSize.unit === 'mb') {
        setFileUploaded(true);
        setError(Strings.FILE_SIZE_EXCEEDED_ERROR);
      } else if (!checkIsValidFile(uploadedFileDetails, ALLOWED_MIME_TYPES)) {
        setFileUploaded(true);
        setError(Strings.INVALID_FILE_FORMAT_ERROR);
      } else {
        setFileUploaded(true);
        setFileSize(fileSize);
        setError('');
      }
    }
  }, [uploadedFileDetails]);

  const uploadCustomers = () => {
    if (uploadedFileDetails) {
      const formData = new FormData();
      formData?.append('customerFile', uploadedFileDetails);
      uploadCustomer({
        workspaceId: workspace.id,
        sellerWorkspaceId: workspace.id,
        body: formData,
      });
    }
  };

  const mapCustomers = () => {
    if (uploadedFileDetails) {
      const formData = new FormData();
      const campaignData = props?.campaignData;

      formData.append('campaign[name]', campaignData?.campaignName);

      formData.append('campaign[type]', campaignData?.campaignType);
      formData.append(
        'campaign[template]',
        JSON.stringify(campaignData?.template)
      );
      formData.append('campaign[imagePreview]', campaignData?.productView);
      formData?.append('customerFile', uploadedFileDetails);
      //@ts-ignore
      formData.append('sendNow', false);

      const newProductIds = campaignData.productsIds?.filter(
        (id) => !campaignData.assignedProductIds?.includes(id)
      );

      if (newProductIds && !_.isEmpty(newProductIds)) {
        newProductIds.forEach((id) => {
          formData.append('campaign[productVariants][]', id);
        });
      }

      if (campaignData?.whatsAddEnabled) {
        formData.append('adId', campaignData?.AddId || '');
        formData.append('postId', campaignData?.postId || '');
      }

      formData?.append('selectedExcelColumn', selectedColumn?.fileCoumn);
      formData?.append('mappedToField', selectedColumn?.dbColumn);

      uploadCustomer({
        workspaceId: workspace.id,
        sellerWorkspaceId: workspace.id,
        body: formData,
      });
    }
  };

  const isUploadDisabled = _.isEmpty(fileData?.uri) || !_.isEmpty(error);

  const cancelUpload = () => {
    setFileData({
      uri: '',
      type: '',
      data: '',
      fileName: '',
    });
    setFileUploaded(false);
    setIsFileParsed(false);
  };

  useEffect(() => {
    if (
      campaignCustomersResponse?.data &&
      campaignCustomersResponse?.isSuccess
    ) {
      props?.setParsedCustomerData((prevData) => [
        ...prevData,
        ...(campaignCustomersResponse?.data?.data?.customers ?? []),
      ]);
      setIsFileParsed(false);
      props?.onClose();
    }
  }, [campaignCustomersResponse]);

  useEffect(() => {
    if (uploadCustomerResponse?.data && uploadCustomerResponse?.isSuccess) {
      if (uploadCustomerResponse?.data?.campaign) {
        props?.onChangeCampaign(
          'selectedCampaignId',
          uploadCustomerResponse?.data?.campaign?.id
        );
        fetchCampaignCustomer({
          id: uploadCustomerResponse?.data?.campaign?.id,
          workspaceId: workspace.id,
          sellerWorkspaceId: workspace.id,
          pageNo: 1,
          pageSize: 100,
        });
      } else {
        setIsFileParsed(true);
        const fileCoumn =
          uploadCustomerResponse?.data?.excelColumns?.map((x) => ({
            field: x,
            label: x,
          })) ?? [];

        const fileConfig = uploadCustomerResponse?.data?.excelColumns
          ? uploadCustomerResponse?.data?.excelColumns.reduce((acc, item) => {
              acc[item] = { name: item };
              return acc;
            }, {} as Record<string, { name: string }>)
          : {};

        setColumnData({
          fileCoumn: fileCoumn,
          dbColumn: uploadCustomerResponse?.data?.dbFields,
          previewData: uploadCustomerResponse?.data?.previewData,
          fileConfig,
        });
      }
    }
  }, [uploadCustomerResponse]);

  const openFileSelector = () => {
    getDocumentAsync({})
      .then((result: any) => {
        const file = result?.output[0].file;
        const uri = result?.output[0].uri;
        const fileName =
          file?.name ||
          uri?.substring(uri.lastIndexOf('/') + 1) ||
          'unknown_file';
        setFileData({
          uri: result?.output[0].uri as string,
          type: result?.output[0].file.type,
          data: result?.output[0].data,
          fileName: fileName,
        });
        setUploadedFileDetails(file);
      })
      .catch((err) => {
        console.log('err: ', err);
      });
  };

  const parsedColumns = useReactTableCell(
    columnData?.fileConfig,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  return {
    parsedColumns,
    openFileSelector,
    fileUploaded,
    error,
    fileSize,
    fileData,
    isUploadDisabled,
    cancelUpload,
    uploadCustomers,
    columnData,
    theme,
    isParseLoading: uploadCustomerResponse?.isLoading,
    isFileParsed,
    warningModal,
    setWarningModal,
    onChange,
    selectedColumn,
    mapCustomers,
  };
};
