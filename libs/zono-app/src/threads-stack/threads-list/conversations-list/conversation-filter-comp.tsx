import React, { useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import moment, { Moment } from 'moment';
import {
  useAppSelector,
  dispatch,
  updateMobileFiltersByScreen,
  updateMobileAppliedFiltersByScreen,
  getMobileAppliedFilterByScreen,
  ListFilterKeys,
  MobileSiftScreen,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../../styles';
import { SVGS } from '../../../assets';
import { Text } from '../../../common';
import { DATE_RANGE_FILTER_STATES, DateRangeKeys } from '../../../constants';
import { ChipFilter } from '../../../smart-filter';

interface ConversationFilterCompProps {
  onCalendarPress?: () => void;
}

export const ConversationFilterComp: React.FC<ConversationFilterCompProps> = ({
  onCalendarPress,
}) => {
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS),
  );

  const appliedStartDate: Moment | null = useMemo(() => {
    if (!appliedFilters?.dateRange?.startDate) return null;
    return moment(appliedFilters.dateRange.startDate).startOf('day');
  }, [appliedFilters?.dateRange?.startDate]);

  const today: Moment = useMemo(() => moment().startOf('day'), []);
  const yesterday: Moment = useMemo(
    () => moment().subtract(1, 'day').startOf('day'),
    [],
  );

  const dateRange = useMemo(
    () => [
      {
        id: 'today',
        icon: 'T',
        isIcon: false,
        onPress: () => {
          dispatch(
            updateMobileFiltersByScreen({
              screen: MobileSiftScreen.CONVERSATIONS,
              filter: {
                dateRange: DATE_RANGE_FILTER_STATES[DateRangeKeys.Today],
              },
            }),
          );
          dispatch(
            updateMobileAppliedFiltersByScreen({
              screen: MobileSiftScreen.CONVERSATIONS,
            }),
          );
        },
        isSelected: appliedStartDate?.isSame(today, 'day'),
      },
      {
        id: 'yesterday',
        icon: 'Y',
        isIcon: false,
        onPress: () => {
          dispatch(
            updateMobileFiltersByScreen({
              screen: MobileSiftScreen.CONVERSATIONS,
              filter: {
                dateRange: DATE_RANGE_FILTER_STATES[DateRangeKeys.Yesterday],
              },
            }),
          );
          dispatch(
            updateMobileAppliedFiltersByScreen({
              screen: MobileSiftScreen.CONVERSATIONS,
            }),
          );
        },
        isSelected: appliedStartDate?.isSame(yesterday, 'day'),
      },
      {
        id: 'custom',
        icon: <SVGS.CalendarIcon />,
        isIcon: true,
        onPress: onCalendarPress,
      },
    ],
    [appliedStartDate, today, yesterday, onCalendarPress],
  );

  return (
    <View
      style={[
        globalStyles.pL16,
        globalStyles.pV10,
        globalStyles.flexRowAlCenter,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View
        style={[
          globalStyles.flexRowAlCenter,
          globalStyles.borderRd50,
          { backgroundColor: colors['lightTheme'].snowColor },
        ]}
      >
        {dateRange.map(({ id, icon, isSelected, isIcon, onPress }) => (
          <TouchableOpacity
            key={id}
            onPress={onPress}
            style={[
              globalStyles.pV10,
              globalStyles.pH14,
              globalStyles.alCentJcCenter,
              {
                backgroundColor: isSelected
                  ? colors['lightTheme'].black
                  : undefined,
              },
              isSelected && globalStyles.borderRd100,
            ]}
          >
            {isIcon ? (
              icon
            ) : (
              <Text
                style={[
                  globalStyles.ttHovesDemiBold14,
                  {
                    color: isSelected
                      ? colors['lightTheme'].white
                      : colors['lightTheme'].black,
                  },
                ]}
              >
                {icon}
              </Text>
            )}
          </TouchableOpacity>
        ))}
      </View>

      {/* Chip Filter */}
      <ChipFilter
        screen={MobileSiftScreen.CONVERSATIONS}
        filterKey={ListFilterKeys.ConversationStatus}
        containerStyle={[
          globalStyles.pV0,
          globalStyles.pT0,
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      />
    </View>
  );
};
