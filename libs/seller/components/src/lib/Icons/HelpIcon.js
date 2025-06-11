import React, { useContext } from 'react';
import Svg, { Path } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';
function HelpIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
    >
      <g transform="translate(-1019 -20)">
        <rect
          width="32"
          height="32"
          transform="translate(1019 20)"
          fill="#fff"
          opacity="0"
        />
        <path
          d="M16,4A12,12,0,1,0,28,16,12.014,12.014,0,0,0,16,4Zm0,1.8A10.2,10.2,0,1,1,5.8,16,10.186,10.186,0,0,1,16,5.8Zm0,3.6A3.614,3.614,0,0,0,12.4,13v.3a.9.9,0,1,0,1.8,0V13a1.8,1.8,0,1,1,3.6,0,1.979,1.979,0,0,1-1.005,2.084,5.137,5.137,0,0,0-1.1,1.03,3.339,3.339,0,0,0-.6,1.986.9.9,0,1,0,1.8,0,1.346,1.346,0,0,1,.247-.921,4.209,4.209,0,0,1,.758-.68A4.243,4.243,0,0,0,19.6,13,3.614,3.614,0,0,0,16,9.4Zm0,11.4A1.2,1.2,0,1,0,17.2,22,1.2,1.2,0,0,0,16,20.8Z"
          transform="translate(1019 20)"
          fill={props?.activeColor ? props?.activeColor : '#808285'}
        />
      </g>
    </svg>
  );
}

export default HelpIcon;
