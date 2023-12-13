//@ts-nocheck
import { View } from 'react-native';
import Popup from 'reactjs-popup';
import React from 'react';
import { EventType, PopupPosition } from 'reactjs-popup/dist/types';
import { colors } from '../colors/colors';

/* eslint-disable-next-line */
export interface CustomPopUpProps {
  icon: JSX.Element;
  iconStyles?: object;
  event: EventType | EventType[];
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
  onOpen?: (event?: React.SyntheticEvent<Element, Event> | undefined) => void;
  onClose?: () => void;
  popupRef?: any;
  position?: PopupPosition | PopupPosition[];
  open?: boolean;
  boxShadow?: boolean;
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
  boxShadow = true,
}) => {
  return (
    <View>
      <Popup
        ref={popupRef}
        trigger={<View style={iconStyles}>{icon}</View>}
        on={event}
        position={position ?? ['bottom center', 'bottom right', 'bottom left']}
        closeOnDocumentClick
        contentStyle={{
          zIndex: 99999,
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
            },
            boxShadow && {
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
