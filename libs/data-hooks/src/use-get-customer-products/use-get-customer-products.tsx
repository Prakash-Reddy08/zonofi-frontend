import * as React from 'react';

interface IuseGetCustomerProductsProps {
  customerId: string;
}

interface IuseGetCustomerProductsReturn {
  //Constants

  //pagination and sort
  pageSize: number;
  pageNo: number;
  sortBy: string;
  sortDirection: string;

  setPageSize: (val: number) => void;
  setPageNo: (val: number) => void;
  setSortBy: (val: string) => void;
  setSortDirection: (val: string) => void;

  //filters

  divisionIds: string[];
  cfaIds: string[];
  statusFilter: string[];
  schemeType: string;
}

export default function useGetCustomerProducts(
  props: IuseGetCustomerProductsProps
): IuseGetCustomerProductsReturn {
  return {
    pageSize,
  };
}
