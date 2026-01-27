import React, { useEffect, useState, useContext } from 'react';

import {
  ColumnConfig,
  getWorkspace,
  useAppSelector,
  useCampaignCustomerUploadMutation,
  useLazyGetCampaignCustomersQuery,
  CampaignCustomer,
  updateActionToastData,
  dispatch,
  MultiToastType,
  CampaignDataProps,
} from '@zonofi/seller-rtk-store';
import {
  Strings,
  ThemeContext,
  getDocumentAsync,
  getFileSize,
} from '@zonofi/shared';
import { checkIsValidFile } from '@zonofi/common';
import { useReactTableCell } from '@zonofi/seller-utilities';
import _ from 'lodash';
import { useLocation, useSearchParams } from 'react-router-dom';

interface CustomersUploadHookProps {
  campaignData: CampaignDataProps;
  onClose: () => void;
  draftCampaignId?: string;
}

export interface fileData {
  uri: string;
  type: string;
  data: any;
  fileName?: string;
}

export const useCustomersUpload = (props: CustomersUploadHookProps) => {
  const { onClose, campaignData, draftCampaignId } = props;
  const [uploadCustomer, uploadCustomerResponse] =
    useCampaignCustomerUploadMutation();
  const [mapCustomer, mapCustomerResponse] =
    useCampaignCustomerUploadMutation();
  const [uploadedFileDetails, setUploadedFileDetails] = useState<File>();
  const [fileUploaded, setFileUploaded] = useState(false);
  const [error, setError] = useState('');
  const [fileSize, setFileSize] = useState({ size: 0, unit: 'bytes' });
  const [params] = useSearchParams();
  const journeyId = params?.get('journeyId');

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

  const location = useLocation();
  const campaignId = location?.pathname?.split('/')?.at(-1) || '';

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
      formData?.append('customerFile', uploadedFileDetails);
      //@ts-ignore
      formData.append('sendNow', false);
      formData?.append('selectedExcelColumn', selectedColumn?.fileCoumn);
      formData?.append('mappedToField', selectedColumn?.dbColumn);

      if (
        (campaignData?.selectedCampaignId &&
          !_.isEmpty(campaignData?.selectedCampaignId)) ||
        campaignId
      ) {
        formData?.append(
          'campaign[id]',
          draftCampaignId ||
            campaignData?.selectedCampaignId ||
            journeyId ||
            campaignId
        );
      }

      mapCustomer({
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
    if (uploadCustomerResponse?.data && uploadCustomerResponse?.isSuccess) {
      setIsFileParsed(true);
      const fileCoumn =
        uploadCustomerResponse?.data?.excelColumns?.map((x) => ({
          field: x,
          label: x,
        })) ?? [];

      const fileConfig = uploadCustomerResponse?.data?.excelColumns
        ? uploadCustomerResponse?.data?.excelColumns.reduce(
            (acc, item) => {
              acc[item] = { name: item };
              return acc;
            },
            {} as Record<string, { name: string }>
          )
        : {};

      setColumnData({
        fileCoumn: fileCoumn,
        dbColumn: uploadCustomerResponse?.data?.dbFields,
        previewData: uploadCustomerResponse?.data?.previewData,
        fileConfig,
      });
    }
  }, [uploadCustomerResponse]);

  useEffect(() => {
    if (mapCustomerResponse?.isSuccess && mapCustomerResponse?.data) {
      setIsFileParsed(false);
      setFileUploaded(false);
      onClose();
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'SUCCESS',
          description: `${
            mapCustomerResponse?.data?.stats?.addedToCampaign ?? 0
          } customers added to campaign successfully`,
          type: MultiToastType.SUCCESS,
        })
      );
    } else if (mapCustomerResponse?.isError) {
      dispatch(
        updateActionToastData({
          visibility: true,
          title: 'ERROR',
          description: 'something went wrong',
          type: MultiToastType.ERROR,
        })
      );
    }
  }, [mapCustomerResponse]);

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
    isMappingLoading: mapCustomerResponse?.isLoading,
    isFileParsed,
    warningModal,
    setWarningModal,
    onChange,
    selectedColumn,
    mapCustomers,
  };
};
