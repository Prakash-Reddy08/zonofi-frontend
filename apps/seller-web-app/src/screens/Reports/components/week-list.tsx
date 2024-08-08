import { ThemeContext } from '@zonofi/shared';
import React, { useContext } from 'react';
import './components.scss'
const WeekList = () => {
  const { theme } = useContext(ThemeContext);
  const weekObj = [
    { id: '1', name: 'Today' },
    { id: '2', name: 'Yesterday' },
    { id: '3', name: 'This Week' },
    { id: '4', name: 'Last Week' },
    { id: '5', name: 'This Month' },
    { id: '6', name: 'Last Month' },
    { id: '7', name: 'Custom Date' },
  ];
  return (
    <>
      {weekObj.map((item) => (
        <div className="option-list-item">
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
    </>
  );
};

export default WeekList;
