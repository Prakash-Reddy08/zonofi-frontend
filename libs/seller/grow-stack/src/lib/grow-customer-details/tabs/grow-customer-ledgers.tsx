import React from 'react';
import { useSearchParams } from 'react-router-dom';

export const GrowCustomerLedgers: React.FC = () => {
  const [params] = useSearchParams();
  const customerId = params?.get('id');
  return (
    <div>
      <div></div>
    </div>
  );
};
