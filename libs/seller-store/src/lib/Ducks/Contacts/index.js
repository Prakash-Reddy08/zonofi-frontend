import { default as contactsData } from './ContactsSlice';
import { combineReducers } from '@reduxjs/toolkit';
// export * as contactsOperations from './Operations';

export const contactsReducer = combineReducers({
  contacts: contactsData,
});
