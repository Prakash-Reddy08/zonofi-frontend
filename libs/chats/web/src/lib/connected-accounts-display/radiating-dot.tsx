import React from 'react';
import './radiating-dot.scss';

interface RadiatingDotProps {
  isActive?: boolean;
  size?: 'small' | 'medium' | 'large';
}

const RadiatingDot: React.FC<RadiatingDotProps> = ({ 
  isActive = true, 
  size = 'small' 
}) => {
  return (
    <div className={`radiating-dot ${size} ${isActive ? 'active' : ''}`}>
      <div className="dot"></div>
    </div>
  );
};

export default RadiatingDot;