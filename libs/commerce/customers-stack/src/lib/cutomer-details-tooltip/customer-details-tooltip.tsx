import { InfoTooltip } from '@zonofi/shared';
import React from 'react';

export const CustomerDetailsTooltip: React.FC<{ tooltipKey: string }> = ({
  tooltipKey,
}) => {
  return <InfoTooltip path={['customer', 'details']} title={tooltipKey} />;
};
