import React from 'react';

interface ActionCardWrapperProps {
  children: React.ReactNode | React.ReactNode[];
  selected: boolean;
}
export const ActionCardWrapper: React.FC<ActionCardWrapperProps> = ({
  children,
  selected,
}) => {
  return (
    <div className={`card-wrapper ${selected ? 'selected' : ''}`}>
      {children}
    </div>
  );
};
