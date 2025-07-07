import React, { useState } from 'react';
import { salesTeamConfig } from '../config/sales-team-config';
import { useReactTableCell } from '@zonofi/seller-utilities';

export const useSalesTeamContainer = () => {
  const [openMemberDrawer, setOpenMemberDrawer] = useState(false);
  const columns = useReactTableCell(
    salesTeamConfig,
    () => {},
    '',
    () => {},
    ''
  );
  const dummySalesTeamData = [
    {
      sno: 1,
      teamMember: {
        name: 'Saiteja',
        mobile: '95424252521',
        code: '3433',
      },
      role: 'Admin',
      plannedMeeting: 10,
      beatPlanning: 0,

      acheivedMeeting: 43,
      TotalSales: 34323,
    },
    {
      sno: 2,
      teamMember: {
        name: 'Anjali',
        mobile: '9876543210',
        code: '2231',
      },
      role: 'Sales Executive',
      plannedMeeting: 15,
      acheivedMeeting: 12,
      beatPlanning: 1,
      TotalSales: 19876,
    },
    {
      sno: 3,
      teamMember: {
        name: 'Ravi',
        mobile: '9123456789',
        code: '8765',
      },
      role: 'Manager',
      plannedMeeting: 20,
      acheivedMeeting: 25,
      TotalSales: 45600,
    },
    {
      sno: 4,
      teamMember: {
        name: 'Meera',
        mobile: '9000012345',
        code: '1122',
      },
      role: 'Support',
      plannedMeeting: 8,
      acheivedMeeting: 9,
      TotalSales: 12000,
    },
  ];

  return {
    columns,
    dummySalesTeamData,
    openMemberDrawer,
    setOpenMemberDrawer,
  };
};
