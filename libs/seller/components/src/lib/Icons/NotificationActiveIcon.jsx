import React, { useContext } from 'react';
import Svg, { Path } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';
function NotificationActiveIcon(props) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="32"
      height="32"
      viewBox="0 0 32 32"
    >
      <g transform="translate(-1062 -20)">
        <rect
          width="32"
          height="32"
          transform="translate(1062 20)"
          fill="#fff"
          opacity="0"
        />
        <g transform="translate(-54.999 -21)">
          <path
            d="M16.573,4.011a9.365,9.365,0,0,0-8.732,9.454v4.472L6.22,21.219l-.008.018a2.181,2.181,0,0,0,1.936,3.071h5.2a3.67,3.67,0,1,0,7.339,0h5.2a2.181,2.181,0,0,0,1.938-3.071l-.008-.018-1.621-3.281V13.231A9.216,9.216,0,0,0,16.573,4.011Zm.086,1.844a7.344,7.344,0,0,1,7.7,7.376v4.923a.928.928,0,0,0,.1.411l1.708,3.459a.286.286,0,0,1-.277.438H8.148a.285.285,0,0,1-.276-.438h0L9.58,18.565a.928.928,0,0,0,.1-.411V13.466A7.517,7.517,0,0,1,16.659,5.855ZM15.18,24.308h3.67a1.835,1.835,0,1,1-3.67,0Z"
            transform="translate(1115.984 41)"
            fill={props?.activeColor ? props?.activeColor : '#808285'}
          />
          <g
            transform="translate(1133 44)"
            fill="#ea0500"
            stroke="#fff"
            stroke-width="2"
          >
            <circle cx="4" cy="4" r="4" stroke="none" />
            <circle cx="4" cy="4" r="5" fill="none" />
          </g>
        </g>
      </g>
    </svg>
  );
}

export default NotificationActiveIcon;
