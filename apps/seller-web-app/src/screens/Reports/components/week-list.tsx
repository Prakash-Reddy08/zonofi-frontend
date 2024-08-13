import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import './components.scss';
const WeekList = () => {
  const { theme } = useContext(ThemeContext);
  const weekObj = [
    { id: '1', name: 'Today' },
    { id: '2', name: 'This Week' },
    { id: '3', name: 'Last Week' },
    { id: '4', name: 'Last Month' },
    { id: '5', name: 'Custom Date' },
  ];
  return (
    <div className="option">
      {weekObj.map((item) => (
        <div className="option-item">
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '14px',
              color: '#414854',
            }}
          >
            {item.name}
          </span>
        </div>
      ))}
    </div>
  );
};

export default WeekList;
