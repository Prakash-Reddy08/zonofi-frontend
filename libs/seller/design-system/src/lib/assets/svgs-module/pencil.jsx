import React, { useContext } from 'react';
import Svg, { G, Circle } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export function PencilIcon(props) {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width={props?.width ?? 12}
      height={props?.height ?? 12}
      viewBox="0 0 12 12"
      {...props}
    >
      <path
        id="icons8-edit"
        d="M14.793,5.01a2.2,2.2,0,0,0-1.563.645L6.238,12.646a1.105,1.105,0,0,0-.281.479l-.937,3.282a.474.474,0,0,0,.585.585l3.282-.937h0a1.107,1.107,0,0,0,.478-.281l6.991-6.992A2.208,2.208,0,0,0,14.793,5.01Zm0,.942a1.258,1.258,0,0,1,.893.373h0a1.256,1.256,0,0,1,0,1.787l-.613.613L13.287,6.937l.613-.613A1.259,1.259,0,0,1,14.793,5.952ZM12.617,7.607,14.4,9.394,8.695,15.1a.16.16,0,0,1-.068.04l-2.462.7.7-2.462h0a.155.155,0,0,1,.04-.068Z"
        transform="translate(-5.001 -5.01)"
        fill={props?.color ??  "#000"}
      />
    </Svg>
  );
}

export default PencilIcon;
