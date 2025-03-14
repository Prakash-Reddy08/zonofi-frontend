import React, { useContext } from 'react';
import Svg, { Path, G } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export const PeopleGreen = (props) => {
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
        id="Group_333487"
        data-name="Group 333487"
        transform="translate(-10 -153)"
      >
        <rect
          id="Rectangle_111825"
          data-name="Rectangle 111825"
          width="24"
          height="24"
          transform="translate(10 153)"
          fill={theme.text.primary}
          opacity="0"
        />
        <path
          id="icons8-conference"
          d="M7.375,9.857a2.286,2.286,0,1,1,2.25-2.286A2.27,2.27,0,0,1,7.375,9.857Zm4.125,3.81a2.286,2.286,0,1,1,2.25-2.286A2.27,2.27,0,0,1,11.5,13.667Zm0-6.857a1.9,1.9,0,1,1,1.875-1.9A1.892,1.892,0,0,1,11.5,6.81Zm4.125,3.048a2.286,2.286,0,1,1,2.25-2.286A2.27,2.27,0,0,1,15.625,9.857ZM11.5,19c-1.893,0-3.375-1-3.375-2.286v-.952a1.324,1.324,0,0,1,1.312-1.333h4.125a1.324,1.324,0,0,1,1.313,1.333v.952C14.875,18,13.393,19,11.5,19ZM7.454,15.19h0a2.07,2.07,0,0,1,1.983-1.524h.086A3.048,3.048,0,0,1,8.6,10.619H5.313A1.324,1.324,0,0,0,4,11.952V12.9c0,1.28,1.481,2.286,3.375,2.286Zm8.092,0h0a2.07,2.07,0,0,0-1.983-1.524h-.086a3.048,3.048,0,0,0,.925-3.048h3.286A1.324,1.324,0,0,1,19,11.952V12.9c0,1.28-1.481,2.286-3.375,2.286Z"
          transform="translate(10.5 154)"
        />
      </g>
    </Svg>
  );
};

export default PeopleGreen;
