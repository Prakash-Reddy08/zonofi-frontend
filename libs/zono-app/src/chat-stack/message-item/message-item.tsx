import {
  FlatList,
  LayoutChangeEvent,
  Modal,
  Pressable,
  Text,
  View,
} from 'react-native';
import { Avatar } from '../../common';
import { colors, globalStyles } from '../../styles';
import React from 'react';
import { SVGS } from '../../assets';
import { TouchableOpacity } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { Vibration } from 'react-native';
import { Media, MessageType } from '@zonofi/seller-rtk-store';
import Clipboard from '@react-native-clipboard/clipboard';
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
const TOOL_ITEM_HEIGHT = 45;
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
      <Modal
        transparent={true}
        visible={showToolTip}
        onRequestClose={onHideTooltip}
      >
        <TooltipContent
          position={{
            x: tooltipPosition.x,
            y: tooltipPosition.y,
          }}
          onHideTooltip={onHideTooltip}
          tooltipItems={filteredTooltipItems}
        />
      </Modal>
    </>
  );
};

interface TooltipContentProps {
  position: {
    x: number;
    y: number;
  };
  onHideTooltip: () => void;
  tooltipItems: {
    name: string;
    icon: JSX.Element;
    color?: string;
    onPress: () => void;
  }[];
}
const TooltipContent: React.FC<TooltipContentProps> = ({
  position,
  onHideTooltip,
  tooltipItems,
}) => {
  // max height of each item is 45
  const itemListHeight = TOOL_ITEM_HEIGHT * tooltipItems.length;

  const calCaculateTopPosition = () => {
    let positionY = position.y;

    // suppose height of top header + statusbar is  100
    if (position.y < YOffSet) {
      positionY = YOffSet;
    }

    if (position.y + itemListHeight + YOffSet > ACTUAL_HEIGHT) {
      positionY = ACTUAL_HEIGHT - (itemListHeight + YOffSet);
    }
    return positionY;
  };

  const renderItem = ({ item }) => {
    const onLayout = (e: LayoutChangeEvent) => {};

    return (
      <TouchableOpacity
        onPress={item.onPress}
        onLayout={onLayout}
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.pV8,
          globalStyles.gap4,
        ]}
      >
        {item.icon}
        <Text
          style={[
            globalStyles.ttHovesMedium16,
            { color: item?.color || colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {' '}
          {item.name}
        </Text>
      </TouchableOpacity>
    );
  };
  return (
    <Pressable style={[{ height: ACTUAL_HEIGHT }]} onPressOut={onHideTooltip}>
      <View
        style={[
          globalStyles.borderRd16,
          globalStyles.pV4,
          globalStyles.shadowGrey90Effect,
          {
            backgroundColor: colors['lightTheme'].white,
            top: calCaculateTopPosition(),
            left: position.x,
            maxWidth: ACTUAL_WIDTH * 0.5,
          },
        ]}
      >
        <FlatList
          contentContainerStyle={{
            paddingLeft: 16,
            paddingRight: 20,
            borderRadius: 16,
          }}
          directionalLockEnabled={true}
          data={tooltipItems}
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          scrollEnabled={false}
        />
      </View>
    </Pressable>
  );
};
