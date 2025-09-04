import { createSlice } from '@reduxjs/toolkit';

export const simpleSlice = createSlice({
  name: 'simple',
  initialState: { test: 'working' },
  reducers: {},
});
