import { InfoTooltip } from '@zonofi/shared';
import React from 'react';

export const ProductInfoTooltip: React.FC<{ tooltipKey: string }> = ({
  tooltipKey,
}) => {
  return (
    <InfoTooltip namespace="product" path={['details']} title={tooltipKey} />
  );
};
