import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import './empty-report-screen.scss';

export const EmptyReportScreen: React.FC = () => {
  const { theme } = useContext(ThemeContext);
  return (
    <div className="empty-report-screen">
      <span style={theme.fontConfig.regular}>No Records Found</span>
      <span
        style={theme.fontConfig.regular}
        className="empty-report-screen-subtext"
      >
        Try changing the date range
      </span>
    </div>
  );
};
