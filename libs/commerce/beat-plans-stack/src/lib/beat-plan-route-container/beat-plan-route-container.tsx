import React, { useState, useCallback } from 'react';
import { BeatPlanRouteHeaders } from './Components/beat-plan-route-headers';
import '../../lib/commerce-beat-plans-styles.scss';
import { BeatRoutePlanning } from './Components/beat-route-planning/BeatRoutePlanning';

import { BeatRouteDetails } from './Components/beat-route-details/beat-route-details';
import {
  BeatCustomerDetails,
  BeatPlanRouteList,
} from './Components/beat-plans-interface';

export const BeatPlanRouteContainer: React.FC = () => {
  const [BeatRouteList, setBeatRouteList] = useState<BeatPlanRouteList>({
    teamMember: {
      id: '',
      name: '',
    },
    date: '',
    frequency: '',
    beatDetailsList: [
      {
        date: '12/05/2025',
        day: 'Monday',
        eachBeatPlanList: [
          {
            customers: {
              id: '',
              name: '',
            },
            type: {
              id: '',
              name: '',
            },
          },
        ],
      },
      {
        date: '13/05/2025',
        day: 'TueDay',
        eachBeatPlanList: [
          {
            customers: {
              id: '',
              name: '',
            },
            type: {
              id: '',
              name: '',
            },
          },
        ],
      },
      {
        date: '12/05/2025',
        day: 'Wed',
        eachBeatPlanList: [
          {
            customers: {
              id: '',
              name: '',
            },
            type: {
              id: '',
              name: '',
            },
          },
        ],
      },
    ],
    miscellaneousList: [
      {
        date: '12/05/2025',
        day: 'Monday',
        eachBeatPlanList: [
          {
            customers: {
              id: '',
              name: '',
            },
            type: {
              id: '',
              name: '',
            },
          },
        ],
      },
    ],
  });
  const routeChange = useCallback((key: string, value: string) => {
    setBeatRouteList({ ...BeatRouteList, [key]: value });
  }, []);
  const [activePerodic, setActivePerodic] = useState<boolean>(true);

  const beatChangesList = useCallback(
    (index: number, updatedKey: string, updateValue: any, childKey: number) => {
      setBeatRouteList((prevBeatRouteList: BeatPlanRouteList) => {
        // Step 1: Clone the beatDetailsList
        const updatedBeatDetailsList: BeatCustomerDetails[] = [
          ...(prevBeatRouteList?.beatDetailsList || []),
        ];

        // Step 2: Get the specific BeatCustomerDetails by index
        const selectedBeat = { ...updatedBeatDetailsList[index] };

        // Step 3: Clone and update eachBeatPlanList
        const updatedEachBeatPlanList = [...selectedBeat.eachBeatPlanList];
        updatedEachBeatPlanList[childKey] = {
          ...updatedEachBeatPlanList[childKey],
          [updatedKey]: updateValue,
        };

        // Step 4: Update the selected beat object with the modified list
        selectedBeat.eachBeatPlanList = updatedEachBeatPlanList;

        // Step 5: Update the array with the modified beat object
        updatedBeatDetailsList[index] = selectedBeat;

        // Step 6: Return the updated state
        return {
          ...prevBeatRouteList,
          beatDetailsList: updatedBeatDetailsList,
        };
      });
    },
    []
  );
  const AddDeleteRow = (index: number, action: string, childKey: number) => {
    setBeatRouteList((prevBeatRouteList: any) => {
      const updatedCustomerDetailsList = [
        ...(prevBeatRouteList?.beatDetailsList || []),
      ];
      const target = { ...updatedCustomerDetailsList[index] };
      const eachBeatPlanList = [...target.eachBeatPlanList];
      if (action === 'Add') {
        eachBeatPlanList.push({
          customers: { id: '', name: '' },
          type: { id: '', name: '' },
        });
      } else {
        eachBeatPlanList.splice(childKey, 1);
      }
      target.eachBeatPlanList = eachBeatPlanList;
      updatedCustomerDetailsList[index] = target;

      return {
        ...prevBeatRouteList,
        beatDetailsList: updatedCustomerDetailsList,
      };
    });
  };

  return (
    <div className="beat-plan-route-container">
      <BeatPlanRouteHeaders />
      <BeatRoutePlanning
        BeatRouteList={BeatRouteList}
        onChange={routeChange}
        setActivePerodic={setActivePerodic}
        activePerodic={activePerodic}
      />
      <BeatRouteDetails
        beatRouteListEachDetails={BeatRouteList?.beatDetailsList}
        miscellaneousList={BeatRouteList?.miscellaneousList}
        beatChangesList={beatChangesList}
        AddDeleteRow={AddDeleteRow}
        activePerodic={activePerodic}
      />
    </div>
  );
};
