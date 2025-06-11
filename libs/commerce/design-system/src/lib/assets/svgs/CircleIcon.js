import React, { useContext } from 'react';
import Svg, { G, Circle } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export function CircleIcon(props) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={24}
      height={24}
      viewBox="0 0 22 22"
      {...props}
    >
      <G
        data-name="circle icon"
        fill={theme.enableEdit ? 'rgba(15,15,18,0.28)' : '#D5DBE8'}
        stroke={theme.enableEdit ? '#21222b' : '#D5DBE8'}
        strokeWidth={1}
      >
        <Circle cx={11} cy={11} r={11} stroke="none" />
        <Circle cx={11} cy={11} r={10.5} fill="none" />
      </G>
    </Svg>
  );
}

export default CircleIcon;
