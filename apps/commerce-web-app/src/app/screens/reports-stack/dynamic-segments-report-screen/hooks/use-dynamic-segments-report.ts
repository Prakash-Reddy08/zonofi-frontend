import {
  getConfigByTableKey,
  getWorkspaceId,
  useAppSelector,
  useListDynamicSegmentsMutation,
} from '@zonofi/seller-rtk-store';
import {
  PRINCIPAL_COMMERCE_APP_ROUTES,
  useReactTableCell,
} from '@zonofi/shared';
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

  const onSegmentNameClick = (id: string) => {
    console.log('test: segmentId: ', id);
    navigate(
      `${PRINCIPAL_COMMERCE_APP_ROUTES.DYNAMIC_SEGMENTS_REPORTS_DETAILS}?id=${id}&pageNo=${pagination.pageNo}&pageSize=${pagination.pageSize}`
    );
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

  return {
    columns,
    data: listDynamicSegmentsRes?.data?.segments,
    onSegmentNameClick,
    onSelectpage,
    pagination,
    setPageNo,
  };
};
