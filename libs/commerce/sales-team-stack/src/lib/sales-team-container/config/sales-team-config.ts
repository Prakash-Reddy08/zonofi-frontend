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
    name: 'Planned Meetings',
    alignment: 'flex-end',
  },
  achievedMeeting: {
    name: 'Achieved Meetings',
    alignment: 'flex-end',
  },
  totalSales: {
    name: 'Total Sales',
    alignment: 'flex-end',
  },
  beatPlan: {
    name: 'BeatPlan',
    alignment: 'flex-end',
  },
  lastUpdated: {
    name: 'Last Updated at',
    alignment: 'flex-start',
  },
  action: {
    name: 'Actions',
    isComponent: true,
    alignment: 'flex-end',
  },
};
