import React from 'react';
import { useDynamicSegmentsReport } from './hooks/use-dynamic-segments-report';
import {
  AllInclusiveTable,
  EmptyViewNew,
  SHARED_PNGS,
  SHARED_SVGS,
  TableSkeleton,
} from '@zonofi/shared';
import './dynamic-segments-report-screen.scss';
import { CustomHeader } from '@zonofi/seller-design-system';
import { DynamicSegments } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { ZoButton, ZoTooltip } from '@zonofi/zo-components';

export const DynamicSegmentsReportScreen: React.FC = () => {
  const {
    columns,
    countdown,
    data,
    downloadSegmentClick,
    getRulePreview,
    isDownloading,
    isLoading,
    lastUpdatedAt,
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
        rule: (
          <ZoTooltip title={item?.rule}>
            <span>{getRulePreview(item?.rule)}</span>
          </ZoTooltip>
        ),
        description: item?.segmentDescription || '-',
        totalCustomers: item?.totalCustomers || 0,
        actions: (
          <ZoButton
            onClick={() => {
              downloadSegmentClick(item?.segmentId);
            }}
            label={''}
            startIcon={<SHARED_SVGS.DownloadComponent width={20} height={20} />}
            isLoading={isDownloading}
            className="dynamic-segments-report-body-table-download"
          />
        ),
      };
    });
  };

  return (
    <div className="dynamic-segments-report primary-font-regular">
      <div className="dynamic-segments-report-header">
        <div className="dynamic-segments-report-header-left">
          <span className="dynamic-segments-report-header-left-heading primary-font-semibold">
            Dynamic Segments Reports
          </span>
          {!isEmpty(lastUpdatedAt) && (
            <span className="dynamic-segments-report-header-left-subheading primary-font-regular">
              The next refresh is scheduled in{' '}
              {countdown.hours > 0
                ? `${countdown.hours} hour${
                    countdown.hours !== 1 ? 's' : ''
                  } and `
                : ''}
              {countdown.minutes} minute{countdown.minutes !== 1 ? 's' : ''}
            </span>
          )}
        </div>
      </div>
      {isEmpty(data) ? (
        <div className="dynamic-segments-report-body">
          {isLoading ? (
            <TableSkeleton columnCount={5} />
          ) : (
            <EmptyViewNew
              imageUrl={SHARED_PNGS.NoReportsImage}
              heading={'No Reports Available'}
              text={'No data available for the selected date range'}
              textContainerStyles={{
                width: '570px',
              }}
            />
          )}
        </div>
      ) : (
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
              overrideCellWidth={true}
              wrapperClassName="dynamic-segments-table"
            />
          </div>
        </div>
      )}
    </div>
  );
};
