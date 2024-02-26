import React, { useContext } from 'react';
import Svg, { Path, G } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export const UserAccessIcon = (props) => {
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
        id="Group_339793"
        data-name="Group 339793"
        transform="translate(21004 2549)"
      >
        <rect
          id="Rectangle_112667"
          data-name="Rectangle 112667"
          width="24"
          height="24"
          transform="translate(-21004 -2549)"
          fill={theme.text.primary}
          opacity="0"
        />
        <path
          id="icons8-admin_settings_male"
          d="M5.333,2A3.6,3.6,0,0,0,1.778,5.636,3.6,3.6,0,0,0,5.333,9.273,3.6,3.6,0,0,0,8.889,5.636,3.6,3.6,0,0,0,5.333,2ZM7.822,14A4.764,4.764,0,0,1,9.1,10.74c-.038,0-.076-.013-.115-.013H1.323A1.391,1.391,0,0,0,0,12.174v.553a3.391,3.391,0,0,0,1.7,2.919,6.567,6.567,0,0,0,3.457.9A6.964,6.964,0,0,0,8.2,15.877,4.8,4.8,0,0,1,7.822,14ZM5.156,15.455a6.744,6.744,0,0,1-.872-.059l.774-2.64-.5-.938H6.109l-.5.939.759,2.587A6.738,6.738,0,0,1,5.156,15.455Zm10.526-2.5L16,12.639a4.059,4.059,0,0,0-.607-1.141l-.428.129a1.419,1.419,0,0,1-1.786-1.054l-.123-.521a3.61,3.61,0,0,0-1.225,0l-.123.521a1.419,1.419,0,0,1-1.786,1.054L9.5,11.5a4.063,4.063,0,0,0-.607,1.141l.318.313a1.478,1.478,0,0,1,0,2.1l-.318.313A4.059,4.059,0,0,0,9.5,16.5l.428-.129a1.419,1.419,0,0,1,1.786,1.054l.123.521a3.61,3.61,0,0,0,1.225,0l.123-.521a1.419,1.419,0,0,1,1.786-1.054l.428.129A4.063,4.063,0,0,0,16,15.361l-.318-.313A1.477,1.477,0,0,1,15.682,12.952Zm-3.237,2.139A1.091,1.091,0,1,1,13.511,14,1.079,1.079,0,0,1,12.444,15.091Z"
          transform="translate(-21000 -2547)"
          fill={props.color ?? '#1d1d22'}
        />
      </g>
    </Svg>
  );
};

export default UserAccessIcon;
