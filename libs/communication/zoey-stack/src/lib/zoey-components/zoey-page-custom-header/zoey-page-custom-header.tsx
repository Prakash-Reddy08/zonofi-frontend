import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import './zoey-page-custom-header.scss';
import { Skeleton } from '@mui/material';

interface ZoeyPageCustomHeaderProps {
  heading?: string;
  subheading?: string;
  isLoading?: boolean;
}

export const ZoeyPageCustomHeader: React.FC<ZoeyPageCustomHeaderProps> = ({
  heading,
  subheading,
  isLoading,
}) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="zoey-page-custom-header">
      <div className="zoey-page-custom-header-left">
        <span
          className="zoey-page-custom-header-left-heading comms-font-size-regular"
          style={theme.fontConfig.semiBoldRegFW}
        >
          {isLoading ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: '1rem' }}
              width={50}
            />
          ) : (
            heading
          )}
        </span>
        <span
          className="zoey-page-custom-header-left-subheading comms-font-size-small"
          style={theme.fontConfig.regular}
        >
          {isLoading ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: '1rem' }}
              width={100}
            />
          ) : (
            subheading
          )}
        </span>
      </div>
      <div className="zoey-page-custom-header-right"></div>
    </div>
  );
};
