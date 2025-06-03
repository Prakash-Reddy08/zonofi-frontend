import {
  EpochScreenType,
  getConfigByTableKey,
  getEpochRangeWithScreen,
  getWorkspaceId,
  useAppSelector,
  useDownloadDynamicSegmentsDetailsMutation,
  useListDynamicSegmentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  PRINCIPAL_COMMERCE_APP_ROUTES,
  useReactTableCell,
} from '@zonofi/shared';
import moment from 'moment';
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Download Functionality Pending
 */

export const useDynamicSegmentsReport = () => {
  const navigate = useNavigate();
  const workspaceId = useAppSelector(getWorkspaceId);
  const reportColumnConfig = useAppSelector(
    getConfigByTableKey('dynamicSegmentsReportConfig')
  );
  const { startDate, endDate } = useAppSelector(
    getEpochRangeWithScreen(EpochScreenType.REPORT)
  );
  const columns = useReactTableCell(reportColumnConfig);
  const [pagination, setPagination] = useState<{
    startRecord: number;
    endRecord: number;
    totalRecords: number;
    pageNo: number;
    pageSize: number;
  }>({
    startRecord: 0,
    endRecord: 0,
    totalRecords: 0,
    pageNo: 1,
    pageSize: 20,
  });
  const [listDynamicSegmentsReq, listDynamicSegmentsRes] =
    useListDynamicSegmentsMutation();
  const [
    dynamicSegmentsReportDetailsDownloadReq,
    dynamicSegmentsReportDetailsDownloadRes,
  ] = useDownloadDynamicSegmentsDetailsMutation();

  const setPageNo = (val: number) => {
    setPagination((prev) => ({
      ...prev,
      pageNo: val,
    }));
  };

  const onSelectpage = (pageSize: number) => {
    setPagination((prev) => ({
      ...prev,
      pageSize: pageSize,
      pageNo: 1,
    }));
  };

  const downloadXLSX = (data: any, name: string) => {
    const url = window.URL.createObjectURL(new Blob([data]));
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute(
      'download',
      `${name}_from_${moment(startDate).format('DD-MM-YYYY')}_to_${moment(
        endDate
      ).format('DD-MM-YYYY')}.xlsx`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const onSegmentNameClick = (id: string, name: string) => {
    console.log('test: segmentId: ', id);
    navigate(
      `${PRINCIPAL_COMMERCE_APP_ROUTES.DYNAMIC_SEGMENTS_REPORTS_DETAILS}?id=${id}&name=${name}`
    );
  };

  const downloadSegmentClick = (id: string) => {
    dynamicSegmentsReportDetailsDownloadReq({
      segmentId: id,
      startDate: moment(startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(endDate).format('YYYY-MM-DD').toString(),
      sellerWorkspaceId: workspaceId,
      format: 'xlsx',
    });
  };

  useEffect(() => {
    console.log('pagination: ', pagination);
  }, [pagination]);

  useEffect(() => {
    listDynamicSegmentsReq({
      params: {
        sellerWorkspaceId: workspaceId,
      },
      body: {
        sellerWorkspaceId: workspaceId,
        pageNo: pagination.pageNo,
        pageSize: pagination.pageSize,
      },
    });
  }, [pagination.pageNo, pagination.pageSize]);

  useEffect(() => {
    if (listDynamicSegmentsRes?.isSuccess && listDynamicSegmentsRes?.data) {
      const data = listDynamicSegmentsRes?.data;
      const pagination = {
        startRecord: data?.startRecord,
        endRecord: data?.endRecord,
        pageNo: data?.pageNo,
        pageSize: data?.pageSize,
        totalRecords: data?.totalRecords,
      };

      setPagination(pagination);
    }
  }, [listDynamicSegmentsRes]);

  useEffect(() => {
    if (
      dynamicSegmentsReportDetailsDownloadRes?.isSuccess &&
      dynamicSegmentsReportDetailsDownloadRes?.data
    ) {
      downloadXLSX(
        dynamicSegmentsReportDetailsDownloadRes?.data,
        'dynamic_segments_report_details'
      );
    }
  }, [dynamicSegmentsReportDetailsDownloadRes]);

  return {
    columns,
    data: listDynamicSegmentsRes?.data?.segments || [],
    downloadSegmentClick,
    isDownloading: dynamicSegmentsReportDetailsDownloadRes?.isLoading,
    isLoading: listDynamicSegmentsRes?.isLoading,
    onSegmentNameClick,
    onSelectpage,
    pagination,
    setPageNo,
  };
};
