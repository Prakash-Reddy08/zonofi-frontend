import { contactsAdapter } from './ContactsSlice';
import { store } from '../../root/ReduxStore';

export const contactsSelectors = contactsAdapter.getSelectors(
  //@ts-ignore
  (state) => state.contacts
);

export const contactsNativeSelectors = contactsAdapter.getSelectors();

export const getAllContacts = (contacts) => {
  if (!contacts) {
    contacts = store.getState().contactsData.contacts;
  }
  return contactsNativeSelectors.selectAll(contacts);
};
export const getAllContactIds = (contacts) => {
  return contactsNativeSelectors.selectIds(contacts);
};
export const getContactById = (id, contacts) => {
  if (!contacts) {
    contacts = store.getState().contactsData.contacts;
  }
  return contactsNativeSelectors.selectById(contacts, id);
};
export const getContactsCount = (contacts) => {
  if (!contacts) {
    contacts = store.getState().contactsData.contacts;
  }
  return contactsNativeSelectors.selectTotal(contacts);
};
