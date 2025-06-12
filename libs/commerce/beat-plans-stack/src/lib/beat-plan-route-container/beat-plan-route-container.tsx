import React, { useState } from 'react';
import { BeatPlanRouteHeaders } from './Components/beat-plan-route-headers';
import '../../lib/commerce-beat-plans-styles.scss';
import { BeatRoutePlanning } from './Components/beat-route-planning/BeatRoutePlanning';

import { BeatRouteDetails } from './Components/beat-route-details/beat-route-details';
import { BeatCustomersDetails } from './Components/beat-customers-details/beat-customers-details';

export interface BeatPlanRouteList {
  teamMember: string;
  date: string;
  frequency: string;
  beatCustomerDetailsList: any[];
}

export const BeatPlanRouteContainer: React.FC = () => {
  const [BeatRouteList, setBeatRouteList] = useState<BeatPlanRouteList>({
    teamMember: '',
    date: '',
    frequency: '',
    beatCustomerDetailsList: [],
  });
  const routeChange = (key: string, value: string) => {
    setBeatRouteList({ ...BeatRouteList, [key]: value });
  };

  return (
    <div className="beat-plan-route-container">
      <BeatPlanRouteHeaders />
      <BeatRoutePlanning BeatRouteList={BeatRouteList} onChange={routeChange} />
      {/* <BeatRouteDetails /> */}
      <BeatCustomersDetails
        BeatRouteList={BeatRouteList}
        setBeatRouteList={setBeatRouteList}
      />
    </div>
  );
};
