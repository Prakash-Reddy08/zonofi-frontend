import React from 'react';
import './dock.scss';
import { DockProps } from './interface';

export const Dock: React.FC<DockProps> = ({}) => {
  return (
    <div className="dock-root">
      <div className="dock-left-container"></div>
      <div className="dock-right-container"></div>
    </div>
  );
};
