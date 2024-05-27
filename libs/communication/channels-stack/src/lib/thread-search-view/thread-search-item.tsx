import { ThemeContext, colors } from '@zonofi/shared';
import * as React from 'react';
import { ReactJSXElement } from '@emotion/react/types/jsx-namespace';
import { CustomEllipsis } from '@zonofi/seller-design-system';

export interface ThreadSearchItemProps {
  icon: ReactJSXElement;
  firstDesc: string;
  secondDesc?: string;
  thirdDesc?: string;
  firstDescColor?: string;
  secondDescColor?: string;
  thridDescColor?: string;
  onClick?: ()=>void;
}

export const ThreadSearchItem = (props: ThreadSearchItemProps) => {
  const {
    firstDesc,
    secondDesc,
    thirdDesc,
    firstDescColor = colors.raisinBlack.secondary,
    secondDescColor = colors.grey.primary,
    thridDescColor = colors.grey.primary,
    onClick,
  } = props;
  const { theme } = React.useContext(ThemeContext);
  return (
    <div className="thread-item-main-container" onClick={()=> onClick && onClick()}>
      {props?.icon}
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
        }}
      >
        <CustomEllipsis
          customTextStyle={{
            ...theme.fontConfig.regular,
            fontSize: '14px',
            color: firstDescColor,
          }}
          content={firstDesc}
          maxLength={25}
        />
        {secondDesc && (
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '10px',
              color: secondDescColor,
            }}
          >
            {secondDesc}
          </span>
        )}
        {thirdDesc && (
          <span
            style={{
              ...theme.fontConfig.regular,
              fontSize: '10px',
              color: thridDescColor,
            }}
          >
            {thirdDesc}
          </span>
        )}
      </div>
    </div>
  );
};
