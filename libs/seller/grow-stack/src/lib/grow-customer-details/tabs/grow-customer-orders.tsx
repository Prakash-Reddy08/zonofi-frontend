import React from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerOrders: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');
  return (
    <div>
      <div></div>
    </div>
  );
};
