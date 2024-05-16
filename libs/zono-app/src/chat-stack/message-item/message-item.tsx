import Clipboard from '@react-native-clipboard/clipboard';
import { Media, MessageType } from '@zonofi/seller-rtk-store';
import React from 'react';
import {
  LayoutChangeEvent,
  Pressable,
  Vibration,
  View
} from 'react-native';
import { SVGS } from '../../assets';
import { Avatar } from '../../common';
import { Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { MessageTooltip } from './message-tooltip';
interface Props {
  title?: string;
  children: JSX.Element;
  isOwn: boolean;
  messageType: string;
  media?: Media[];
  data?: any;
  text?: string;
}

const YOffSet = 100;
const XOffSet = 16;
export const MessageItem: React.FC<Props> = ({
  title,
  children,
  isOwn,
  messageType,
  media,
  data,
  text,
}) => {
  const itemRef = React.useRef(null);
  const [showToolTip, setShowToolTip] = React.useState(false);
  const [tooltipPosition, setTooltipPosition] = React.useState({
    y: YOffSet,
    x: XOffSet,
  });

  const onLayoutChange = (e: LayoutChangeEvent) => {
    setTooltipPosition({
      y: e.nativeEvent.layout.y,
      x: e.nativeEvent.layout.x,
    });
  };

  const onShowToolTip = () => setShowToolTip(true);
  const onHideTooltip = () => setShowToolTip(false);
  const onLongPress = () => {
    updateToolTipPosition();
    if (filteredTooltipItems.length) {
      Vibration.vibrate(200);
      onShowToolTip();
    }
  };

  const AllTooltipItems = [
    {
      key: [MessageType.TEXT, Strings.ALL],
      name: Strings.REPLY,
      icon: <SVGS.Reply />,
      onPress: () => {
        onHideTooltip();
      },
    },
    {
      key: [MessageType.TEXT],
      name: Strings.FORWARD,
      icon: <SVGS.Forward />,
      onPress: () => {
        onHideTooltip();
      },
    },
    {
      key: [MessageType.TEXT],
      name: Strings.EDIT,
      icon: <SVGS.EditGrey />,
      onPress: () => {
        onHideTooltip();
      },
    },
    {
      key: [MessageType.TEXT],
      name: Strings.STAR,
      icon: <SVGS.Star />,
      onPress: () => {
        onHideTooltip();
      },
    },
    {
      key: [MessageType.TEXT],
      name: Strings.PIN,
      icon: <SVGS.Pin />,
      onPress: () => {
        onHideTooltip();
      },
    },
    {
      key: [MessageType.TEXT],
      name: Strings.COPY,
      icon: <SVGS.Copy />,
      onPress: () => {
        Clipboard.setString(text);
        onHideTooltip();
      },
    },
    {
      key: [MessageType.TEXT, Strings.ALL],
      name: Strings.DELETE,
      icon: <SVGS.Delete />,
      onPress: () => {},
      color: colors['lightTheme'].red70Opacity,
    },
  ];

  const filteredTooltipItems = AllTooltipItems.filter(
    (item) => item.key.includes(messageType) || item.key.includes(Strings.ALL)
  );

  const updateToolTipPosition = () => {
    if (itemRef.current) {
      itemRef.current.measure((fx, fy, width, height, pageX, pageY) => {
        setTooltipPosition({
          x: pageX,
          y: pageY,
        });
      });
    }
  };
  return (
    <>
      <Pressable
        ref={itemRef}
        onLayout={onLayoutChange}
        onLongPress={onLongPress}
        style={[
          globalStyles.flexRow,
          globalStyles.mV4,
          globalStyles.mH12,
          globalStyles.gap4,
          showToolTip && globalStyles.shadowGrey90Effect,
          showToolTip && {
            backgroundColor: colors['lightTheme'].grey25Opacity,
            borderRadius: 16,
          },
          isOwn
            ? {
                justifyContent: 'flex-end',
              }
            : {
                justifyContent: 'flex-start',
              },
        ]}
      >
        {!isOwn && title && (
          <View
            style={[
              {
                justifyContent: 'flex-end',
              },
            ]}
          >
            <Avatar title={title} size={34} styles={[{ marginLeft: 0 }]} />
          </View>
        )}
        {children}
      </Pressable>
      <MessageTooltip
        showToolTip={showToolTip}
        onClose={onHideTooltip}
        tooltipPosition={tooltipPosition}
        tooltipItems={filteredTooltipItems}
      />
    </>
  );
};
