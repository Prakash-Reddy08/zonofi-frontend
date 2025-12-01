import _ from 'lodash';
import React from 'react';

export const usePagination = () => {
  const [config, setConfig] = React.useState({
    noMoreData: false,
    paginatedLoading: false,
    loading: false,
  });
  const [page, setPage] = React.useState(1);

  const paginate = <
    T extends {
      isLoading: boolean;
      isSuccess: boolean;
      isUninitialized: boolean;
      isError: boolean;
      isFetching?: boolean;
    },
  >(
    response: T,
    data: any,
    parseData: () => void
  ) => {
    if (response) {
      if (response.isUninitialized) {
        setConfig({ ...config, loading: true });
      } else if (response.isLoading) {
        if (page === 1) {
          setConfig({ ...config, loading: true });
        } else {
          setConfig({ ...config, paginatedLoading: true });
        }
      } else if (response.isFetching) {
        if (page === 1) {
          setConfig({ ...config, loading: true });
        } else {
          setConfig({ ...config, paginatedLoading: true });
        }
      } else if (response.isSuccess) {
        setConfig({ ...config, loading: false, paginatedLoading: false });
        if (!_.isEmpty(data)) {
          parseData();
        } else {
          const updated = {
            loading: false,
            paginatedLoading: false,
            noMoreData: true,
          };
          setConfig(updated);
        }
      } else if (response.isError) {
        setConfig({ ...config, loading: false, paginatedLoading: false });
      }
    }
  };

  const nextPage = () => {
    setPage(page + 1);
  };

  const stopPagination = () => {
    const updated = {
      ...config,
      paginatedLoading: false,
    };
    setConfig(updated);
  };

  const resetPageNo = () => {
    setPage(1);
  };

  return {
    paginate,
    config: config,
    pageNo: page,
    nextPage,
    stopPagination,
    resetPageNo,
  };
};
