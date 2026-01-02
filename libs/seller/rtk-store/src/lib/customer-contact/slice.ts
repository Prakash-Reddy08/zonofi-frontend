import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { RootState } from '../root/root-types';

export const CUSTOMER_CONTACT = 'customercontact';

/* =======================
   Types
======================= */

export interface CustomerContactDetailsProps {
  id: string;
  mobile: string;
  email: string;
  displayName: string;
  profileName: string;
  communicationPreferences: string[];
  isPlatForm?: boolean;
  new?: boolean;
}

interface customerContactState {
  customerContactDetails: CustomerContactDetailsProps[];
  activeCustomerContactDetails: CustomerContactDetailsProps;
}

const initialState: customerContactState = {
  customerContactDetails: [],
  activeCustomerContactDetails: {
    id: '',
    mobile: '',
    email: '',
    displayName: '',
    profileName: '',
    communicationPreferences: [],
    isPlatForm: false,
  },
};

export const customerContactSlice = createSlice({
  name: CUSTOMER_CONTACT,
  initialState,
  reducers: {
    addCustomersContact(
      state,
      action: PayloadAction<CustomerContactDetailsProps>
    ) {
      state.customerContactDetails = [
        ...state?.customerContactDetails,
        action.payload,
      ];
    },
    editCustomersContact(
      state,
      action: PayloadAction<CustomerContactDetailsProps>
    ) {
      state.customerContactDetails = state.customerContactDetails.map(
        (each) => {
          return each?.id === action?.payload?.id ? action?.payload : each;
        }
      );
    },
    addAllCustomerContacts(
      state,
      action: PayloadAction<CustomerContactDetailsProps[]>
    ) {
      state.customerContactDetails = action.payload;
    },
    clearActiveCustomerContact(state) {
      state.activeCustomerContactDetails = {
        id: '',
        mobile: '',
        email: '',
        displayName: '',
        profileName: '',
        communicationPreferences: [],
        isPlatForm: false,
      };
    },
    updateEditCustomersContact(
      state,
      action: PayloadAction<CustomerContactDetailsProps>
    ) {
      state.activeCustomerContactDetails = action.payload;
    },
    clearCustomerContacts(state) {
      state.customerContactDetails = [];
    },
    removeCustomerContacts(state, action: PayloadAction<string>) {
      state.customerContactDetails = state.customerContactDetails.filter(
        (contact) => contact.id !== action.payload
      );

      // Optional: clear active contact if it was deleted
      if (state.activeCustomerContactDetails.id === action.payload) {
        state.activeCustomerContactDetails =
          initialState.activeCustomerContactDetails;
      }
    },
  },
});

/* =======================
   Actions
======================= */

export const {
  editCustomersContact,
  addCustomersContact,
  updateEditCustomersContact,
  clearActiveCustomerContact,
  clearCustomerContacts,
  addAllCustomerContacts,
  removeCustomerContacts,
} = customerContactSlice.actions;

/* =======================
   Selectors
======================= */

export const getCustomerContactSliceState = (
  rootState: RootState
): customerContactState => rootState[CUSTOMER_CONTACT];

export const getCustomerContactData = createSelector(
  getCustomerContactSliceState,
  (state) => state.customerContactDetails
);

export const getActiveCustomerContactDetails = createSelector(
  getCustomerContactSliceState,
  (state) => state.activeCustomerContactDetails
);

/* =======================
   Reducer Export
======================= */

export default customerContactSlice.reducer;
