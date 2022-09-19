import { inviteAdapter } from './OnboardingSlice';
import { store } from '../../root/ReduxStore';

export const inviteSelectors = inviteAdapter.getSelectors(
  //@ts-ignore
  (state) => state.invites
);

export const inviteNativeSelectors = inviteAdapter.getSelectors();

const getInvitesStore = () => store.getState().onBoardingData.invites;

export const getAllinvites = (invites = getInvitesStore()) => {
  return inviteNativeSelectors.selectAll(invites);
};
export const getAllinviteIds = (invites) => {
  return inviteNativeSelectors.selectIds(invites);
};
export const getinviteById = (id, invite = getInvitesStore()) => {
  console.log(
    'getinviteById after',
    id,
    invite,
    inviteNativeSelectors.selectById(invite, id)
  );
  return inviteNativeSelectors.selectById(invite, id);
};
export const getinviteCount = (invite) => {
  if (!invite) {
    invite = store.getState().invitesData.invite;
  }
  return inviteNativeSelectors.selectTotal(invite);
};
