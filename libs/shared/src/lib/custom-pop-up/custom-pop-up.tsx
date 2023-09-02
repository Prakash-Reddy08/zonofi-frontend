import { View } from 'react-native';
import Popup from 'reactjs-popup';
import React from 'react';
import { PopupPosition } from 'reactjs-popup/dist/types';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface CustomPopUpProps {
  icon: JSX.Element;
  iconStyles?: object;
  event: 'click' | 'hover' | 'focus' | 'right-click';
  content?: JSX.Element;
  height?: number;
  width?: number;
  arrow?: boolean;
  color?: string;
  padding?: string | number;
  border?: {
    borderWidth?: number;
    borderColor?: string;
    borderRadius?: number;
    borderStyle?: 'dashed' | 'dotted' | 'solid';
  };
  onOpen?: () => void;
  onClose?: () => void;
  popupRef?: any;
  position?: PopupPosition | PopupPosition[];
  open?: boolean;
  boxShadow?: string;
}

export const CustomPopUp: React.FC<CustomPopUpProps> = ({
  icon,
  iconStyles,
  event,
  content,
  height,
  width,
  arrow,
  color,
  padding,
  border,
  onOpen,
  onClose,
  popupRef,
  position,
  open,
  boxShadow,
}) => {
  return (
    <View>
      <Popup
        ref={popupRef}
        trigger={<View style={iconStyles}>{icon}</View>}
        on={[event]}
        position={position ?? ['bottom center', 'bottom right', 'bottom left']}
        closeOnDocumentClick
        contentStyle={{
          zIndex: 99999,
          boxShadow: boxShadow ?? '0px 2px 4px #00000014',
        }}
        arrowStyle={{
          color: color,
        }}
        arrow={arrow}
        open={open}
        onOpen={onOpen}
        onClose={() => {
          onClose && onClose();
          popupRef?.current?.close();
        }}
      >
        <View
          style={[
            border,
            {
              backgroundColor: color,
              padding: padding,
              justifyContent: 'center',
              alignItems: 'center',
              height: height,
              width: width,
              shadowColor: colors.black.color,
              shadowOpacity: 0.08,
              shadowRadius: 12,
              shadowOffset: { height: 4, width: 0 },
            },
          ]}
        >
          {content}
        </View>
      </Popup>
    </View>
  );
};

export default CustomPopUp;
