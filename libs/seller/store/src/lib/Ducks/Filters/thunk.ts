import { createAsyncThunk } from '@reduxjs/toolkit';
import { Api } from '@zonofi/seller-helpers';
import { Customers } from './model';

export const customersList = createAsyncThunk(
  'customers/all',
  async (workspaceId: string) => {
    const response = await Api.get(`customers/${workspaceId}`);
    return response.data.records as Customers[];
  }
);
