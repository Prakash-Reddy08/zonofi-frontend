import React from 'react';
import {
  ReportHeader,
  ReportType,
  ReportsBaseLayout,
} from '@zonofi/commerce-reports-stack';
import {
  ActivityView,
  MapView,
  useActivityTab,
  useGoogleMap,
} from '@zonofi/seller-components';

export const SalesMemberDetailsFromReportScreen:React.FC = () => {
  const activityData = useActivityTab();
  const mapData = useGoogleMap();
  console.log('coming here')

  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={''}
        reportType={ReportType.SALES_LEADERBOARD_REPORT}
        reportHeadingLabel={'Sales Team Activity'}
        isSalesMemberDetails={true}
      />
      <div
        className="sales-detail-screen-activity-tab"
        style={{ background: 'white', padding: '16px 12px', borderRadius: 6 }}
      >
        <MapView activityData={activityData} mapData={mapData} />
        <ActivityView activityData={activityData} mapData={mapData} />
      </div>
    </ReportsBaseLayout>
  );
};
