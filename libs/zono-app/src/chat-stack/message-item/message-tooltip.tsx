import {
  FlatList,
  Modal,
  Pressable,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../../constants';
import { colors, globalStyles } from '../../styles';

interface TooltTipItem {
  key: string[];
  name: string;
  icon: JSX.Element;
  color?: string;
}

interface MessageTooltipProps {
  showToolTip: boolean;
  onClose: () => void;
  tooltipPosition: {
    x: number;
    y: number;
  };
  tooltipItems: TooltTipItem[];
}

const YOffSet = 100;
const TOOL_ITEM_HEIGHT = 45;

export const MessageTooltip: React.FC<MessageTooltipProps> = ({
  showToolTip,
  onClose,
  tooltipPosition,
  tooltipItems,
}) => {
  return (
    <Modal transparent={true} visible={showToolTip} onRequestClose={onClose}>
      <TooltipContent
        position={{
          x: tooltipPosition.x,
          y: tooltipPosition.y,
        }}
        onClose={onClose}
        tooltipItems={tooltipItems}
      />
    </Modal>
  );
};

interface TooltipContentProps {
  position: {
    x: number;
    y: number;
  };
  onClose: () => void;
  tooltipItems: TooltTipItem[];
}
const TooltipContent: React.FC<TooltipContentProps> = ({
  position,
  onClose,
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
    return (
      <TouchableOpacity
        onPress={item.onPress}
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
          renderItem={renderItem}
          keyExtractor={(_, index) => index.toString()}
          scrollEnabled={false}
        />
      </View>
    </Pressable>
  );
};
