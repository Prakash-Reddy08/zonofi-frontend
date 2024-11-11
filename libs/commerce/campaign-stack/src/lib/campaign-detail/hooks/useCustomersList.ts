import { useReactTableCell } from '@zonofi/seller-utilities';
import { customersList } from '../configs/customers';
import {
  getPaginationKey,
  getSearchKey,
  getWorkspace,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useCallback, useEffect, useState } from 'react';
import { debounce } from 'lodash';

export const useCustomersList = () => {
  const workspace = useAppSelector(getWorkspace);
  const pagination = useAppSelector(getPaginationKey);
  const searchKey = useAppSelector(getSearchKey);
  const [pageSize, setPageSize] = useState(pagination);
  const [pageNo, setPageNo] = useState(1);

  const columns = useReactTableCell(
    customersList,
    () => {},
    '',
    () => {},
    '',
    () => {}
  );

  const getCustomerList = () => {};

  const debounceSearch = useCallback(
    debounce((searchKey) => {
      //TODO
    }, 1000),
    [searchKey]
  );

  useEffect(() => {
    getCustomerList();
  }, [pageNo, pageSize]);

  useEffect(() => {
    if (searchKey !== '') {
      debounceSearch(searchKey);
    }

    if (searchKey?.length === 0) {
      getCustomerList();
    }

    return () => {
      debounceSearch.cancel();
    };
  }, [searchKey]);

  return {
    columns,
    pageNo,
    pageSize,
    setPageNo,
    setPageSize,
  };
};
