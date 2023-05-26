import { View } from 'react-native';
import Popup from 'reactjs-popup';
import React, { useContext } from 'react';
import { ThemeContext } from '@zonofi/shared';
/* eslint-disable-next-line */
export interface CustomPopUpProps {
  icon: JSX.Element;
  event: 'click' | 'hover' | 'focus' | 'right-click';
  content?: JSX.Element;
  height?: number;
  width?: number;
  arrow?: boolean;
  color?: string;
  padding?: string;
  border: {
    borderWidth?: number;
    borderColor?: string;
    borderRadius?: number;
    borderStyle?: string;
  };
}

export const CustomPopUp: React.FC<CustomPopUpProps> = ({
  icon,
  event,
  content,
  height,
  width,
  arrow,
  color,
  padding,
  border,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <View>
      <Popup
        trigger={<View>{icon}</View>}
        on={[event]}
        position={['bottom right', 'top right']}
        closeOnDocumentClick
        contentStyle={{
          zIndex: 1500,
          boxShadow: '0px 2px 4px #00000014',
          // border: '1px solid #000',
        }}
        arrowStyle={{
          color: color,
          // border: '1px solid #000',
        }}
        arrow={arrow}
      >
        <div
          style={{
            backgroundColor: color,
            borderRadius: border.borderRadius,
            borderColor: border.borderColor,
            padding: padding,
            borderWidth: border?.borderWidth,
            justifyContent: 'center',
            alignItems: 'center',
            height: height,
            width: width,
            borderStyle: border.borderStyle,
          }}
        >
          {content}
        </div>
      </Popup>
    </View>
  );
};

export default CustomPopUp;
