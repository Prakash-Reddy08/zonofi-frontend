import {
  ReportHeader,
  ReportType,
  ReportsBaseLayout,
} from '@zonofi/commerce-reports-stack';
import React, { useContext } from 'react';
import {
  ActivityView,
  MapView,
  useActivityTab,
  useGoogleMap,
} from '@zonofi/seller-components';
import { useSalesLeaderboardReport } from '../sales-leaderboard-report-screen/hooks/useSalesLeaderboardReport';
export const SalesMemberDetailsFromReportScreen = () => {
  const activityData = useActivityTab();
  const mapData = useGoogleMap();
  const { lastUpdatedAt } = useSalesLeaderboardReport();
  return (
    <ReportsBaseLayout>
      <ReportHeader
        lastUpdateAt={lastUpdatedAt}
        reportType={ReportType.CUSTOMER_PERFORMANCE_REPORT}
        reportHeadingLabel={'Customer Analysis Report'}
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
