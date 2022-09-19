import _filter from 'lodash/filter';
import { teamMembersAndCustomersAdaptor } from './TeamMembersAndCustomersSlice';
import { store } from '../../../root/ReduxStore';
import { getUser } from '../../User/Selectors';

export const teamMembersAndCustomerSelectors =
  teamMembersAndCustomersAdaptor.getSelectors();

const getTeamMembersAndCustomersState = () =>
  store.getState()?.invitesData?.teamMembersAndCustomers;
const getWorkSpaceId = () => getUser()?.workspaceId || '';
const entitites = (state) => state.entities;

export const getAllTeamMembersAndCustomers = (
  invitesState: any = getTeamMembersAndCustomersState()
) => {
  return teamMembersAndCustomerSelectors.selectAll(invitesState);
};
