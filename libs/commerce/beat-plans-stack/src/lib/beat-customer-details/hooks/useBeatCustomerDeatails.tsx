import React from 'react';

export const useBeatCustomersDetails = ({ setBeatRouteList }) => {
  c;

  React.useEffect(() => {
    setBeatRouteList((prev: any) => {
      return { ...prev, beatCustomerDetailsList: customerList };
    });
  }, [customerLists]);

  return {};
};
