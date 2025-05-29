import React from 'react';
import { useDynamicSegmentsReport } from './hooks/use-dynamic-segments-report';
import { AllInclusiveTable } from '@zonofi/shared';
import './dynamic-segments-report-screen.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { DynamicSegments } from '@zonofi/seller-rtk-store';

export const DynamicSegmentsReportScreen: React.FC = () => {
  const {
    columns,
    data,
    onSegmentNameClick,
    onSelectpage,
    pagination,
    setPageNo,
  } = useDynamicSegmentsReport();

  const getData = (data: DynamicSegments[]) => {
    return data?.map((item, index) => {
      return {
        sNo: pagination.startRecord + index,
        segmentsName: (
          <span
            className="table-segment-name primary-font-regular"
            onClick={() => {
              onSegmentNameClick(item?.segmentId, item?.segmentName);
            }}
          >
            {item?.segmentName || '-'}
          </span>
        ),
        description: '',
        totalCustomers: item?.totalCustomers || 0,
      };
    });
  };

  return (
    <div className="dynamic-segments-report primary-font-regular">
      <div className="dynamic-segments-report-header">
        <span className="dynamic-segments-report-header-text primary-font-semibold">
          Dynamic Segments Reports
        </span>
      </div>
      <div className="dynamic-segments-report-body">
        <div className="dynamic-segments-report-body-header">
          <CustomHeader
            left={[]}
            right={['pagination']}
            pagination={{
              startRecord: pagination.startRecord,
              endRecord: pagination.endRecord,
              totalRecords: pagination.totalRecords,
              setPageNo: setPageNo,
              pageNo: pagination.pageNo,
              lastPage: Math.ceil(
                pagination.totalRecords / pagination.pageSize
              ),
              pageSize: pagination.pageSize,
              setPageSize: onSelectpage,
            }}
          />
        </div>
        <div className="dynamic-segments-report-body-table">
          <AllInclusiveTable
            data={getData(data) || []}
            columns={columns}
            wrapperClassName="dynamic-segments-table"
          />
        </div>
      </div>
    </div>
  );
};
