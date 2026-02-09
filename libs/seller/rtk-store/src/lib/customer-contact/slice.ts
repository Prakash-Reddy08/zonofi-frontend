import { createSlice, PayloadAction, createSelector } from '@reduxjs/toolkit';
import { RootState } from '../root/root-types';

export const CUSTOMER_CONTACT = 'customercontact';

/* =======================
   Types
======================= */

export interface CustomerContactDetailsProps {
  id?: string;
  mobile?: string;
  email?: string;
  name?: string;
  displayName?: string;
  profileName?: string;
  communicationPreferences?: string[];
  isPlatForm?: boolean;
  new?: boolean;
  customerId?: string;
  customerName?: string;
  companyName?: string;
  mobileNo?: string;
}

export interface CustomerContactState {
  customerContactDetails: CustomerContactDetailsProps[];
  activeCustomerContactDetails: CustomerContactDetailsProps;
  triggerSave: { shouldSave: boolean; timestamp: number };
}

/* =======================
   Constants & helpers
======================= */

const EMPTY_ACTIVE_CONTACT: CustomerContactDetailsProps = {
  id: '',
  mobile: '',
  email: '',
  name: '',
  communicationPreferences: [],
  isPlatForm: false,
  customerId: '',
  customerName: '',
  companyName: '',
  mobileNo: '',
};

const getContactKey = (c: CustomerContactDetailsProps): string =>
  (c?.id && `id:${c.id}`) || (c?.mobile && `mobile:${c.mobile}`) || '';

const isSameContact = (
  a: CustomerContactDetailsProps,
  b: CustomerContactDetailsProps
): boolean => {
  const keyA = getContactKey(a);
  const keyB = getContactKey(b);
  return !!keyA && keyA === keyB;
};

const uniqueByKey = (
  contacts: CustomerContactDetailsProps[]
): CustomerContactDetailsProps[] => {
  const seen = new Set<string>();
  let fallback = 0;
  return contacts.filter((c) => {
    const key = getContactKey(c) || `_${fallback++}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

/* =======================
   Initial state
======================= */

const initialState: CustomerContactState = {
  customerContactDetails: [],
  activeCustomerContactDetails: EMPTY_ACTIVE_CONTACT,
  triggerSave: { shouldSave: false, timestamp: 0 },
};

/* =======================
   Slice
======================= */

export const customerContactSlice = createSlice({
  name: CUSTOMER_CONTACT,
  initialState,
  reducers: {
    addCustomerContact(
      state,
      { payload }: PayloadAction<CustomerContactDetailsProps>
    ) {
      if (state.customerContactDetails.some((c) => isSameContact(c, payload)))
        return;
      state.customerContactDetails.push(payload);
    },
    editCustomerContact(
      state,
      { payload }: PayloadAction<CustomerContactDetailsProps>
    ) {
      state.customerContactDetails = state.customerContactDetails.map((c) =>
        isSameContact(c, payload) ? payload : c
      );
    },
    addAllCustomerContacts(
      state,
      { payload }: PayloadAction<CustomerContactDetailsProps[]>
    ) {
      state.customerContactDetails = uniqueByKey(payload);
    },
    clearActiveCustomerContact(state) {
      state.activeCustomerContactDetails = EMPTY_ACTIVE_CONTACT;
    },
    setActiveCustomerContact(
      state,
      { payload }: PayloadAction<CustomerContactDetailsProps>
    ) {
      state.activeCustomerContactDetails = payload;
    },
    triggerCustomerSave(state) {
      state.triggerSave = { shouldSave: true, timestamp: Date.now() };
    },
    resetSaveTrigger(state) {
      state.triggerSave = { shouldSave: false, timestamp: 0 };
    },
    clearCustomerContacts(state) {
      state.customerContactDetails = [];
    },
    removeCustomerContact(state, { payload: key }: PayloadAction<string>) {
      state.customerContactDetails = state.customerContactDetails.filter(
        (c) => c.id !== key && c.mobile !== key
      );
      if (
        state.activeCustomerContactDetails.id === key ||
        state.activeCustomerContactDetails.mobile === key
      ) {
        state.activeCustomerContactDetails = EMPTY_ACTIVE_CONTACT;
      }
    },
  },
});

export const {
  addCustomerContact,
  editCustomerContact,
  addAllCustomerContacts,
  clearActiveCustomerContact,
  setActiveCustomerContact,
  triggerCustomerSave,
  resetSaveTrigger,
  clearCustomerContacts,
  removeCustomerContact,
} = customerContactSlice.actions;

/* =======================
   Selectors
======================= */

const selectSlice = (root: RootState): CustomerContactState =>
  root[CUSTOMER_CONTACT];

export const getCustomerContactSliceState = selectSlice;

export const getCustomerContactData = createSelector(
  selectSlice,
  (s) => s.customerContactDetails
);

export const getActiveCustomerContactDetails = createSelector(
  selectSlice,
  (s) => s.activeCustomerContactDetails
);

export const getSaveTrigger = createSelector(selectSlice, (s) => s.triggerSave);

export default customerContactSlice.reducer;
