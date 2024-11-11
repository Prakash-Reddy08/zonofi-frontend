import { StyleSheet, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { Strings } from '../constants';
import { SVGS } from '../assets';
import { Text } from '../common';

interface OrdersScreenHeaderProps {
  onPressSearchBar: () => void;
  onSliderPress?: () => void;
  onCalendarPress?: () => void;
}
const ICON_SIZE_1 = 28;
const SLIDER_MARGIN = 60;
const SLIDER_HEIGHT = 32;
const SAFE_MARGINS = SLIDER_MARGIN * 2;
export const OrdersScreenHeader: React.FC<OrdersScreenHeaderProps> = ({
  onPressSearchBar,
  onSliderPress,
  onCalendarPress,
}) => {
  return (
    <View style={[globalStyles.flexRowAlCenter, globalStyles.pV12]}>
      <TouchableOpacity
        style={[
          globalStyles.flex1,
          globalStyles.flexRowAlCenter,
          globalStyles.pT12,
          globalStyles.pB10,
          globalStyles.mL12,
          globalStyles.borderRd8,
          { backgroundColor: colors['lightTheme'].secondary },
        ]}
        onPress={onPressSearchBar}
      >
        <View style={[globalStyles.mH12, globalStyles.mB2]}>
          <SVGS.SearchIcon />
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium14,
            globalStyles.textAlignVerticalBottom,
            { color: colors['lightTheme'].grey },
          ]}
        >
          {Strings.SEARCH_ORDER_NO}
        </Text>
      </TouchableOpacity>
      <TouchableOpacity onPress={onCalendarPress}>
        <Icon
          name="calendar"
          type="antdesign"
          size={ICON_SIZE_1}
          color={colors['lightTheme'].secondary}
          style={[globalStyles.mH12]}
        />
      </TouchableOpacity>
      <TouchableOpacity onPress={onSliderPress}>
        <Icon
          name="sliders"
          type="font-awesome"
          size={ICON_SIZE_1}
          color={colors['lightTheme'].secondary}
          style={[globalStyles.mH12]}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = StyleSheet.create({
  back: {
    position: 'absolute',
    left: 7,
    top: 12,
  },
});
