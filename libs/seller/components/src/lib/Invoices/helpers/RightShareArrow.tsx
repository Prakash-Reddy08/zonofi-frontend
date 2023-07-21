import { ThemeContext } from '@zonofi/shared';
import * as React from 'react';
import { useContext } from 'react';
import Svg, { Path } from 'react-native-svg';

export const RightShareArrow = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Svg
      xmlns="http://www.w3.org/2000/svg"
      data-name="36 Right_5"
      width={14}
      height={14}
      viewBox="0 0 11.549 11.177"
      {...props}
    >
      <Path
        data-name="Path 1"
        d="M745.429 3450.443l-4.033-3.832a.553.553 0 00-.934.4v1.676c-4.313.621-6.082 4.3-6.409 8.654a.276.276 0 00.526.132c1.066-2.342 2.763-4.463 5.884-4.475v1.676a.553.553 0 00.934.4l4.033-3.832a.553.553 0 00-.001-.799z"
        transform="translate(-734.052 -3446.458)"
        fill={theme.enableEdit ? theme.text.primary : theme.input.border}
      />
    </Svg>
  );
};
