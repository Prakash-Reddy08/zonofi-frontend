import React, { useEffect } from 'react';
import {
  BulkImportStatus,
  getWorkspace,
  ListErpUploadsStatus,
  useAppSelector,
  useErpUploadBatchDetailsMutation,
  useErpUploadBatchUpdateMutation,
  useLazyGetBulkImportDataQuery,
  useLazyGetuploadedFileDataQuery,
} from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { useContext, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useReactTableCell } from '@zonofi/seller-utilities';
import { orderUploadBatchDetailsConfig } from '../order-upload-batch-details-table-config';
import { MasterEnum } from '../../ERPDataSyncPreview/model';
import { View } from 'react-native';
import { Text } from 'react-native-paper';
import { getFormattedAmount } from '@zonofi/common';
import moment from 'moment';

export const useErpOrderUploadBatchDetails = () => {
  const navigate = useNavigate();
  const workspaceDetails = useAppSelector(getWorkspace);
  const companyCode = workspaceDetails?.code;
  const [getUploadedFileData] = useLazyGetuploadedFileDataQuery();
  const [updateRecordAPI, updateRecordAPIResponse] =
    useErpUploadBatchUpdateMutation();
  const [params] = useSearchParams();
  const batchId = params.get('batchId');
  const status = params.get('status') as BulkImportStatus;
  const fileName = params.get('fileName');
  const [pageNo, setPageNo] = useState(1);
  const [pageSize, setPageSize] = useState(20);
  const [fetchRecordsAPI, fetchRecordsAPIResponse] =
    useLazyGetBulkImportDataQuery();
  const columns = useReactTableCell(orderUploadBatchDetailsConfig);
  const onSetPageNo = (pageNumber: number) => {
    setPageNo(pageNumber);
  };
  const onSetPageSize = (pageSize: number) => {
    setPageSize(pageSize);
    setPageNo(1);
  };
  const getTaskTag = (status: BulkImportStatus) => {
    switch (status) {
      case BulkImportStatus.ANALYSED:
      case BulkImportStatus.CONFIRMED:
      case BulkImportStatus.PROCESSING:
      case BulkImportStatus.SENT_TO_QUEUE:
      case BulkImportStatus.EXTRACTED:
      case BulkImportStatus.TRANSFORMED:
        return (
          <View
            style={{
              backgroundColor: '#5100C61A',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#5100C6', fontSize: 10, fontWeight: 'bold' }}
            >
              {status}
            </Text>
          </View>
        );
      case BulkImportStatus.FAILED:
        return (
          <View
            style={{
              backgroundColor: '#C936311A',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#C93631', fontSize: 10, fontWeight: 'bold' }}
            >
              FAILED
            </Text>
          </View>
        );
      case BulkImportStatus.SUCCESSFUL:
        return (
          <View
            style={{
              backgroundColor: '#4F9E521A',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#4F9E52', fontSize: 10, fontWeight: 'bold' }}
            >
              SUCCESSFUL
            </Text>
          </View>
        );
      case BulkImportStatus.SKIPPED:
        return (
          <View
            style={{
              backgroundColor: '#FFF3DC',
              borderRadius: 4,
              padding: 4,
            }}
          >
            <Text
              style={{ color: '#B27800', fontSize: 10, fontWeight: 'bold' }}
            >
              SKIPPED
            </Text>
          </View>
        );
      default:
        return (
          <View style={{}}>
            <span>{status}</span>
          </View>
        );
    }
  };
  const onClickBack = () => {
    navigate(-1);
  };
  const onDownload = () => {
    getUploadedFileData({
      uploadBatchId: batchId,
      companyCode,
    });
  };

  const createBulkOrder = () => {
    updateRecordAPI({
      uploadBatchId: batchId,
      body: [],
      params: {
        isConfirmed: true,
      },
    });
  };
  useEffect(() => {
    if (batchId) {
      fetchRecordsAPI({
        uploadBatchId: batchId,
        params: {
          entity: MasterEnum.CART_INBOUND,
          pageNo,
          pageSize: pageSize,
        },
      });
    }
  }, [pageNo, batchId, pageSize]);

  useEffect(() => {
    if (updateRecordAPIResponse?.isSuccess) {
      navigate('/admin/orders', {
        state: {
          selectedTab: 3,
        },
      });
    }
  }, [updateRecordAPIResponse]);

  const getColumnData = () => {
    return fetchRecordsAPIResponse?.data?.records?.map((item, index) => {
      const sNo = fetchRecordsAPIResponse?.data?.startRecord + index;
      let skuCount = 0;
      try {
        skuCount = JSON.parse(item?.itemList)?.length;
      } catch (error) {
        console.log(error);
      }
      return {
        sNo: sNo,
        orderedDate: item?.order_date
          ? moment(item?.order_date).format('DD-MM-YYYY')
          : '-',
        orderNo: {
          title: item?.refOrderNumber || '<Not Available>',
          isHyperLink: false,
          navigate: () => {},
        },
        customerName: {
          companyName: item?.CompanyName || item?.customerName || '-',
          profilePic: '',
          name: item?.customerName || '-',
          status: '',
          onClick: () => {},
          textOverflowLimit: 25,
        },
        skuCount: skuCount,
        netOrderValue: item?.totalOrderValue
          ? getFormattedAmount(item?.totalOrderValue / 100)
          : '-',
        tags: item?.tag
          ? item?.tag === 'AM' || item?.tag?.toLocaleLowerCase() === 'morning'
            ? 'Morning'
            : item?.tag === 'PM' || item?.tag?.toLocaleLowerCase() === 'evening'
            ? 'Evening'
            : item?.tag
          : '-',
      };
    });
  };
  return {
    onClickBack,
    getTaskTag,
    pageNo,
    pageSize,
    onSetPageNo,
    onSetPageSize,
    columns,
    getColumnData,
    fetchRecordsAPIResponse,
    status,
    fileName,
    onDownload,
    createBulkOrder,
    updateRecordAPIResponse,
  };
};
