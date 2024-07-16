/* eslint-disable-next-line */
import React from 'react';
import { SearchCard } from '@zonofi/seller-design-system';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';

export interface CustomerSearchCardProps {
  workspacename?: string;
  enableDivider?: boolean;
}

export const WorkSpaceSearchCard: React.FC<CustomerSearchCardProps> = ({
  workspacename,
  enableDivider,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <SearchCard
      left={
        <span style={{ ...theme.fontConfig.semiBold }}>{workspacename}</span>
      }
      enableDivider={enableDivider}
    />
  );
};

export default WorkSpaceSearchCard;
