import {
  createSlice,
  createEntityAdapter,
  PayloadAction,
} from '@reduxjs/toolkit';

export const teamMembersAndCustomersAdaptor = createEntityAdapter({
  selectId: (member: any) => member.id,
});

interface State {
  isLoading: boolean;
}

const initialState: State = {
  isLoading: false,
};

const slice = createSlice({
  name: 'teamMembersAndCustomers',
  initialState: teamMembersAndCustomersAdaptor.getInitialState(initialState),
  reducers: {
    addMember: teamMembersAndCustomersAdaptor.upsertMany,
    updateMember: teamMembersAndCustomersAdaptor.upsertOne,
    removeMember: teamMembersAndCustomersAdaptor.removeOne,
    getTeamMembersAndAllCustomersSuccess(state, action: PayloadAction<any>) {
      const { customer, teamMembers } = action.payload;
      teamMembersAndCustomersAdaptor.setAll(state, [
        ...customer,
        ...teamMembers,
      ]);
      console.log(
        'state in get team members and customers success',
        action.payload
      );
      return state;
    },
    getTeamMembersAndAllCustomersFailed(state, action: PayloadAction<string>) {
      console.log('in get team members and customers failure ', state, action);
    },
  },
});

export const {
  getTeamMembersAndAllCustomersFailed,
  getTeamMembersAndAllCustomersSuccess,
  addMember,
  updateMember,
  removeMember,
} = slice.actions;
export default slice.reducer;
