import React, { useContext } from 'react';
import Svg, { Path, G } from 'react-native-svg';
import { ThemeContext } from '@zonofi/shared';

export const FileIcon = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      width="16.025"
      height="21.367"
      viewBox="0 0 16.025 21.367"
    >
      <path
        id="Path_329172"
        data-name="Path 329172"
        d="M223.452,760.025a.891.891,0,0,1,.89-.89h5.342a.89.89,0,1,1,0,1.781h-5.342A.891.891,0,0,1,223.452,760.025Zm0-3.561a.891.891,0,0,1,.89-.89h2.671a.89.89,0,1,1,0,1.781h-2.671A.891.891,0,0,1,223.452,756.464ZM219,746.671A2.671,2.671,0,0,1,221.671,744H227.9a.888.888,0,0,1,.629.261l6.232,6.232a.888.888,0,0,1,.261.629V762.7a2.671,2.671,0,0,1-2.671,2.671H221.671A2.671,2.671,0,0,1,219,762.7Zm9.793.369,3.193,3.193h-2.3a.891.891,0,0,1-.89-.89Zm-7.122-1.259a.891.891,0,0,0-.89.89V762.7a.891.891,0,0,0,.89.89h10.684a.891.891,0,0,0,.89-.89V752.013h-3.561a2.671,2.671,0,0,1-2.671-2.671v-3.561Z"
        transform="translate(-219 -744)"
        fill={props.color ?? theme.text.primary}
        fill-rule="evenodd"
      />
    </Svg>
  );
};

export default FileIcon;
