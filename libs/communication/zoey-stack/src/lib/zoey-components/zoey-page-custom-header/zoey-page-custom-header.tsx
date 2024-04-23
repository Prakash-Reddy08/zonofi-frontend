import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
import './zoey-page-custom-header.scss';

interface ZoeyPageCustomHeaderProps {
  heading?: string;
  subheading?: string;
}

export const ZoeyPageCustomHeader: React.FC<ZoeyPageCustomHeaderProps> = ({
  heading,
  subheading,
}) => {
  const theme = useContext(ThemeContext).theme;
  return (
    <div className="zoey-page-custom-header">
      <div className="zoey-page-custom-header-left">
        <span
          className="zoey-page-custom-header-left-heading comms-font-size-regular"
          style={theme.fontConfig.semiBoldRegFW}
        >
          {heading}
        </span>
        <span
          className="zoey-page-custom-header-left-subheading comms-font-size-small"
          style={theme.fontConfig.regular}
        >
          {subheading}
        </span>
      </div>
      <div className="zoey-page-custom-header-right"></div>
    </div>
  );
};
