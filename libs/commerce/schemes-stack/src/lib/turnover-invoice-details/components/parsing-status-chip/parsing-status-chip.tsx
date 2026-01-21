import React, { useMemo } from 'react';
import './parsing-status-chip.scss';

interface ParsingStatusChipProps {
  status: 'MAPPED' | 'UNMAPPED';
}

export const ParsingStatusChip: React.FC<ParsingStatusChipProps> = ({
  status,
}) => {
  const chip = useMemo(() => {
    switch (status) {
      case 'MAPPED':
        return { text: 'Mapped', class: 'mapped' };
      case 'UNMAPPED':
        return { text: 'Unmapped', class: 'unmapped' };
      default:
        return { text: 'Unmapped', class: 'unmapped' };
    }
  }, [status]);

  return (
    <div className={`parsing-status-chip primary-font-regular ${chip.class}`}>
      {chip.text}
    </div>
  );
};
