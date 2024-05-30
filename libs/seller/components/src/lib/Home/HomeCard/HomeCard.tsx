import React, { ReactElement, ReactNode, useContext } from 'react';
import './HomeCard.scss';
import { ThemeContext } from '@zonofi/shared';
import { DateRangePicker } from 'react-date-range';
import 'react-date-range/dist/styles.css'; // main css file
import 'react-date-range/dist/theme/default.css'; // theme css file

export const HomeCard: React.FC<{
  children: ReactNode | ReactElement;
  title: string;
  showDateSelection?: boolean;
}> = ({ children, title, showDateSelection = false }) => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="home-card">
      <div className="home-card-header">
        <span
          className="home-card-title"
          style={{ ...theme.fontConfig.semiBold }}
        >
          {title}
        </span>
        {showDateSelection ? (
          <div>
            {/* <DateRangePicker
              onChange={(item) => console.log(item)}
              showMonthAndYearPickers={false}
              ranges={[
                {
                  startDate: new Date(),
                  endDate: new Date(),
                  key: 'selection',
                },
              ]}
              direction="horizontal"
            /> */}
          </div>
        ) : null}
      </div>
      {children}
    </div>
  );
};
