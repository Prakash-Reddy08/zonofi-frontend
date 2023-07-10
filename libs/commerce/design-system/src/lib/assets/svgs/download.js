import React, { useContext } from 'react';
import Svg, { G, Circle } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export function DownloadIcon(props) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 21 21"
      {...props}
    >
      <path
        id="icons8-downloading_updates"
        d="M15.987,5.978a.833.833,0,0,0-.82.845v11.87l-1.911-1.91a.833.833,0,1,0-1.178,1.178l3.333,3.331a.834.834,0,0,0,1.178,0l3.333-3.331a.833.833,0,1,0-1.179-1.178l-1.911,1.91V6.823a.833.833,0,0,0-.846-.845ZM6.82,19.859A.833.833,0,0,0,6,20.7v2.221a3.067,3.067,0,0,0,3.056,3.054H22.944A3.067,3.067,0,0,0,26,22.925V20.7a.833.833,0,0,0-1.667,0v2.221a1.376,1.376,0,0,1-1.389,1.388H9.055a1.376,1.376,0,0,1-1.389-1.388V20.7a.833.833,0,0,0-.846-.845Z"
        transform="translate(-5.5 -5.478)"
        fill={props?.color ? props?.color : theme.input.placeHolder}
        stroke={props?.color ? props?.color : theme.input.placeHolder}
        stroke-width="1"
        opacity="0.5"
      />
    </Svg>
  );
}

export default DownloadIcon;
