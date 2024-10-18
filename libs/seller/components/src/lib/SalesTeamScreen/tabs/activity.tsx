import React from 'react';
import MapView from '../views/map-view';
import { ActivityView } from '../views/activity-view';
import { useActivityTab } from '../hooks/useActivityTab';
import { useGoogleMap } from '../hooks/useGoogleMap';

  const ActivityTab: React.FC = () => {
  const activityData = useActivityTab();
  const mapData = useGoogleMap();

  return (
    <div className="sales-detail-screen-activity-tab">
      <MapView activityData={activityData} mapData={mapData} />
      <ActivityView activityData={activityData} mapData={mapData} />
    </div>
  );
};

export default React.memo(ActivityTab);
