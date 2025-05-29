import React from 'react';
import { useDynamicSegmentsReportDetails } from './hooks/use-dynamic-segments-report-details';

export const DynamicSegmentsReportDetails: React.FC = () => {
  const { segmentId, pageNo, pageSize } = useDynamicSegmentsReportDetails();
  return (
    <div className="dynamic-segments-report-details">
      <h1>Dynamic Segments report details</h1>
      <p>{segmentId}</p>
      <p>{pageNo}</p>
      <p>{pageSize}</p>
    </div>
  );
};
