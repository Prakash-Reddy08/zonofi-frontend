import { InfoTooltip } from '@zonofi/shared';
import React from 'react';

export const CustomerDetailsTooltip: React.FC<{ tooltipKey: string }> = ({
  tooltipKey,
}) => {
  return (
    <InfoTooltip namespace="customer" path={['details']} title={tooltipKey} />
  );
};
