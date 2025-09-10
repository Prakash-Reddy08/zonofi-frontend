import { View } from 'react-native';
import { FilterSelectionItemOptions } from '../../../types';
import { colors, globalStyles } from '../../../styles';
import {
  ChipWithAppliedFilters,
  hasAppliedFilters,
} from '../../../smart-filter';
import {
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  MobileSiftScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { TouchableEvent } from '../../../common';
import { SVGS } from '../../../assets';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../../../constants';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-easy-icon';

interface CustomerFilterCompProps {
  onFilterPress?: () => void;
  openAppliedFilters?: (filter: FilterSelectionItemOptions) => void;
}

export const CustomerFilterComp: React.FC<CustomerFilterCompProps> = ({
  onFilterPress,
  openAppliedFilters,
}) => {
  const navigation = useNavigation();

  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CUSTOMER_THREADS),
  );

  const hasAppliedFilter = hasAppliedFilters(
    MobileSiftScreen.CONVERSATIONS,
    appliedFilters,
    [ListFilterKeys.ThreadStatus],
  );

  const handleSearchModalPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
      screen: ZONOAPPROUTES.THREAD_SEARCH_SCREEN,
    });
  };

  return (
    <View>
      <View
        style={[
          globalStyles.pH10,
          globalStyles.pV10,
          globalStyles.gap8,
          globalStyles.flexRowAlCenter,
          globalStyles.mB8,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TouchableEvent
          style={[globalStyles.posRelative]}
          onPress={handleSearchModalPress}
        >
          <SVGS.SearchCircle />
        </TouchableEvent>

        <ChipWithAppliedFilters
          screen={MobileSiftScreen.CUSTOMER_THREADS}
          filterKey={ListFilterKeys.ThreadStatus}
          openFilters={(filter) => openAppliedFilters?.(filter)}
          appliedContainerStyle={{ ...globalStyles.mV0 }}
          chipFilterItemStyle={{
            width: ACTUAL_WIDTH * 0.3575,
          }}
        />

        <TouchableEvent
          style={[globalStyles.posRelative]}
          onPress={onFilterPress}
        >
          <SVGS.FilterCircle />
        </TouchableEvent>
      </View>
      {hasAppliedFilter && (
        <TouchableEvent
          onPress={() => onFilterPress?.()}
          style={[
            globalStyles.posAbsolute,
            { zIndex: 999, right: -6, top: -6 },
          ]}
        >
          <Icon
            name="dot-single"
            type="entypo"
            color={colors['lightTheme'].red70Opacity}
            size={42}
          />
        </TouchableEvent>
      )}
    </View>
  );
};
