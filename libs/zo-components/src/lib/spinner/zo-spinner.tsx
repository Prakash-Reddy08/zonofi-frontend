import React, { useMemo } from 'react';
import './zo-spinner.scss';
import { SHARED_SVGS } from '@zonofi/shared';

type ZoSpinnerSize = 'small' | 'medium' | 'large';

interface ZoSpinnerProps {
  size?: ZoSpinnerSize;
  className?: string;
}

const ZoSpinner: React.FC<ZoSpinnerProps> = ({
  size = 'medium',
  className = '',
}) => {
  const dimensions = useMemo(() => {
    switch (size) {
      case 'small':
        return { width: 20, height: 20 };
      case 'large':
        return { width: 56, height: 56 };
      case 'medium':
      default:
        return { width: 36, height: 36 };
    }
  }, [size]);

  return (
    <img
      src={SHARED_SVGS.Spinner}
      alt="Loading..."
      className={`zo-spinner-svg ${className}`}
      style={{
        width: `${dimensions.width}px`,
        height: `${dimensions.height}px`,
      }}
    />
  );
};

export default ZoSpinner;
