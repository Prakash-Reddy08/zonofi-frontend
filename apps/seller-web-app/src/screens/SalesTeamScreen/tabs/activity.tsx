import React from 'react';
import MapView from '../views/map-view';
import { ActivityView } from '../views/activity-view';

export const ActivityTab = () => {
  return (
    <div className="sales-detail-screen-activity-tab">
      <MapView />
      <ActivityView />
    </div>
  );
};
