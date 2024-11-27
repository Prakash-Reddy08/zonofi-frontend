import React from 'react';
import './patterned-backdrop.scss';

export interface PatternedBackdropProps {
  children: React.ReactNode;
}

export const PatternedBackdrop: React.FC<PatternedBackdropProps> = ({
  children,
}) => {
  return <div id="backdrop">{children}</div>;
};

export default PatternedBackdrop;
