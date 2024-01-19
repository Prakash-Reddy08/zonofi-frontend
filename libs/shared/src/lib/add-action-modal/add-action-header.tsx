import React, { useContext } from 'react';
import {
  CustomSvg,
  SHARED_SVGS,
  ThemeContext,
  globalStyles
} from '@zonofi/shared';

interface AddActionHeaderProps {
  onClose: () => void;
  headerText?: string;
  subHeaderText?: string;
}

export const AddActionHeader: React.FC<AddActionHeaderProps> = ({
  onClose,
  headerText,
  subHeaderText,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div
      style={{
        ...globalStyles.displayFlex,
        ...globalStyles.flexColumn,
        ...globalStyles.mB12,
      }}
    >
      <div
        style={{
          ...globalStyles.flex1,
          ...globalStyles.displayFlex,
          ...globalStyles.flexRowAlCenterJcSpaceBetn,
        }}
      >
        <div>
          <div
            style={{
              ...theme.fontConfig.bold,
              fontSize: 20,
              color: theme.text.primary,
            }}
          >
            {headerText}
          </div>
        </div>

        <div style={{ cursor: 'pointer' }} onClick={onClose}>
          <CustomSvg
            svg={SHARED_SVGS.CloseIcon}
            colors={{ fill: theme.closeIcon }}
          />
        </div>
      </div>
      <div
        style={{
          ...globalStyles.flex1,
          ...theme.fontConfig.regular,
          fontSize: 14,
          color: theme.text.tertiary,
        }}
      >
        {subHeaderText}
      </div>
    </div>
  );
};
