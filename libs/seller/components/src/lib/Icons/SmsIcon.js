import React, { useContext } from 'react';
import Svg, { Path } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';
function SendReminder(props) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width="14.344"
      height="11.111"
      viewBox="0 0 14.344 11.111"
      {...props}
    >
      <path
        id="Path_855"
        data-name="Path 855"
        d="M600,796.793A1.793,1.793,0,0,1,601.793,795h10.758a1.793,1.793,0,0,1,1.793,1.793v5.977a1.793,1.793,0,0,1-1.793,1.793h-9.315l-1.2,1.2a1.2,1.2,0,0,1-2.04-.845Zm1.793-.6a.6.6,0,0,0-.6.6v8.12l1.37-1.37a.6.6,0,0,1,.423-.175h9.563a.6.6,0,0,0,.6-.6v-5.977a.6.6,0,0,0-.6-.6Z"
        transform="translate(-600 -795)"
        fill={theme.text.primary}
        fill-rule="evenodd"
      />
    </Svg>
  );
}

export default SendReminder;
