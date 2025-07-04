import { ColumnConfig } from '@zonofi/seller-rtk-store';

export const salesTeamConfig: Record<any, ColumnConfig> = {
  sNo: {
    name: 'S.No',
  },
  teamMember: {
    name: 'Team Member',
    isComponent: true,
  },
  role: {
    name: 'Role',
    isComponent: true,
  },
  plannedMeeting: {
    name: 'Planned plannedMeeting',
    alignment: 'flex-end',
  },
  achievedMeeting: {
    name: 'Achieve Meeting',
    alignment: 'flex-end',
  },
  totalSales: {
    name: 'Total Sales',
    alignment: 'center',
  },
  beatPlan: {
    name: 'BeatPlan',
    alignment: 'flex-end',
  },
  action: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
