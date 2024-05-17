import { FlatList, Pressable, View } from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { MessageActionInterface } from '@zonofi/pubnub-common';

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

const YOffSet = 100;
const TOOL_ITEM_HEIGHT = 45;

export const TooltipContent: React.FC<TooltipContentProps> = ({
  position,
  onClose,
  tooltipItems,
}) => {
  // max height of each item is 45
  const itemListHeight = TOOL_ITEM_HEIGHT * Object.keys(tooltipItems).length;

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
