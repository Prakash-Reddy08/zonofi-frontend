import { FlatList, Pressable, View } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { MessageActionInterface } from '@zonofi/pubnub-common';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export interface TooltTipItem {
  icon: JSX.Element;
  color?: string;
  onPress: () => void;
}

interface TooltipContentProps {
  position: {
    x: number;
    y: number;
  };
  onClose: () => void;
  tooltipItems: MessageActionInterface[];
}

const YOffSetTop = 100;
const YOffSetBottom = 60;
const TOOL_ITEM_HEIGHT = 45;
const MESSAGE_INPUT_HEIGHT = 80;

export const TooltipContent: React.FC<TooltipContentProps> = ({
  position,
  onClose,
  tooltipItems,
}) => {
  const insets = useSafeAreaInsets();
  const VIEW_HEIGHT = ACTUAL_HEIGHT - insets.bottom - insets.top;
  const filterToolTipItems = tooltipItems.filter((item) => item.condition);
  // max height of each item is 45
  const itemListHeight = TOOL_ITEM_HEIGHT * filterToolTipItems.length;
  const calCaculateTopPosition = () => {
    let positionY = position.y;
    if (position.y < YOffSetTop) {
      positionY = YOffSetTop;
    }

    if (
      position.y + itemListHeight + YOffSetBottom >
      VIEW_HEIGHT - MESSAGE_INPUT_HEIGHT
    ) {
      positionY =
        VIEW_HEIGHT - (itemListHeight + MESSAGE_INPUT_HEIGHT + YOffSetBottom);
    }
    return positionY;
  };

  return (
    <Pressable style={[{ height: ACTUAL_HEIGHT }]} onPressOut={onClose}>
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
          renderItem={({ item }) => {
            if (item.condition) {
              return item.icon;
            } else return null;
          }}
          keyExtractor={(_, index) => index.toString()}
          scrollEnabled={false}
        />
      </View>
    </Pressable>
  );
};
