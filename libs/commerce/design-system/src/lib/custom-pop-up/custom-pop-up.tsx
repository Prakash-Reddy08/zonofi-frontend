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
  arrowColor?: string;
  padding?: string;
  border?: {
    borderWidth?: number;
    borderColor?: string;
    borderRadius?: number;
    borderStyle?: string;
  };
  handlePopupClick?: (id?: string) => void;
  onClose?: () => void;
}

export const CustomPopUp: React.FC<CustomPopUpProps> = ({
  icon,
  event,
  content,
  height,
  width,
  arrow,
  arrowColor,
  color,
  padding,
  border,
  handlePopupClick,
  onClose,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View>
      <Popup
        trigger={<View>{icon}</View>}
        on={[event]}
        onOpen={() => handlePopupClick && handlePopupClick()}
        position={['bottom right', 'top right']}
        closeOnDocumentClick
        contentStyle={{
          zIndex: 1500,
          boxShadow: '0px 3px 10px #00000029',
          // border: '1px solid #000',
        }}
        onClose={onClose}
        arrowStyle={{
          // color: color,
          color: arrowColor,
          // boxShadow: '0px 3px 10px #00000029',
          // border: 'solid #000',
          // width: 0,
          // height: 0,
          // borderLeft: '3px solid transparent',
          // borderRight: '3px solid transparent',
          // borderBottom: '3px solid black',

          // borderLeft: 'transparent',
          // borderRight: 'transparent',
        }}
        arrow={arrow}
      >
        <div
          style={{
            backgroundColor: color,
            borderRadius: border?.borderRadius,
            borderColor: border?.borderColor,
            padding: padding,
            borderWidth: border?.borderWidth,
            justifyContent: 'center',
            alignItems: 'center',
            height: height,
            width: width,
            borderStyle: border?.borderStyle,
          }}
        >
          {content}
        </div>
      </Popup>
    </View>
  );
};

export default CustomPopUp;
