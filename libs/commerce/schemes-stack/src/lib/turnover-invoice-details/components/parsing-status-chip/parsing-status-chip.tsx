import React, { useMemo } from 'react';
import './parsing-status-chip.scss';

interface ParsingStatusChipProps {
  status: 'Existing Product' | 'Failed' | 'New Product';
}

export const ParsingStatusChip: React.FC<ParsingStatusChipProps> = ({
  status,
}) => {
  const chip = useMemo(() => {
    switch (status) {
      case 'Failed':
        return { text: 'Failed', class: 'failed-product' };
      case 'Existing Product':
        return { text: 'Existing Product', class: 'existing-product' };
      default:
        return { text: 'Failed Product', class: 'failed-product' };
    }
  }, [status]);

  return (
    <div className={`parsing-status-chip primary-font-regular ${chip.class}`}>
      {chip.text}
    </div>
  );
};
