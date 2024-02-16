import React, { useContext } from 'react';
import Svg, { Path, G } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export const DivisionsIcon = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
    >
      <g
        id="Group_331875"
        data-name="Group 331875"
        transform="translate(-7766 10829)"
      >
        <rect
          id="Rectangle_111806"
          data-name="Rectangle 111806"
          width="24"
          height="24"
          transform="translate(7766 -10829)"
          fill={theme.text.primary}
          opacity="0"
        />
        <path
          id="icons8-more_details"
          d="M5.8,8A1.809,1.809,0,0,0,4,9.8V19a1.809,1.809,0,0,0,1.8,1.8H18.2A1.809,1.809,0,0,0,20,19V9.8A1.809,1.809,0,0,0,18.2,8Zm0,1.2H18.2a.591.591,0,0,1,.6.6V19a.591.591,0,0,1-.6.6H5.8a.591.591,0,0,1-.6-.6V9.8A.591.591,0,0,1,5.8,9.2Zm.8,2.4a.6.6,0,1,0,.6.6A.6.6,0,0,0,6.6,11.6Zm2,0a.6.6,0,1,0,0,1.2h2a.6.6,0,1,0,0-1.2Zm4.8,0a.6.6,0,1,0,.6.6A.6.6,0,0,0,13.4,11.6Zm2,0a.6.6,0,1,0,0,1.2h2a.6.6,0,1,0,0-1.2ZM6.6,14a.6.6,0,1,0,.6.6A.6.6,0,0,0,6.6,14Zm2,0a.6.6,0,1,0,0,1.2h2a.6.6,0,1,0,0-1.2Zm4.8,0a.6.6,0,1,0,.6.6A.6.6,0,0,0,13.4,14Zm2,0a.6.6,0,1,0,0,1.2h2a.6.6,0,1,0,0-1.2ZM6.6,16.4a.6.6,0,1,0,.6.6A.6.6,0,0,0,6.6,16.4Zm2,0a.6.6,0,1,0,0,1.2h2a.6.6,0,1,0,0-1.2Zm4.8,0a.6.6,0,1,0,.6.6A.6.6,0,0,0,13.4,16.4Zm2,0a.6.6,0,1,0,0,1.2h2a.6.6,0,1,0,0-1.2Z"
          transform="translate(7766 -10831)"
          fill={props.color ?? theme.text.primary}
        />
      </g>
    </Svg>
  );
};

export default DivisionsIcon;
