import React, { useMemo } from 'react';
import { View } from 'react-native';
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
import { Text, TouchableEvent } from '../../../common';
import { DATE_RANGE_FILTER_STATES, DateRangeKeys } from '../../../constants';
import {
  ChipWithAppliedFilters,
  hasAppliedFilters,
} from '../../../smart-filter';
import Icon from 'react-native-easy-icon';
import { FilterSelectionItemOptions } from '../../../types';

interface ConversationFilterCompProps {
  onFilterPress?: () => void;
  openAppliedFilters?: (filter: FilterSelectionItemOptions) => void;
}

export const ConversationFilterComp: React.FC<ConversationFilterCompProps> = ({
  onFilterPress,
  openAppliedFilters,
}) => {
  const appliedFilters = useAppSelector(
    getMobileAppliedFilterByScreen(MobileSiftScreen.CONVERSATIONS),
  );
  const hasAppliedFilter = hasAppliedFilters(
    MobileSiftScreen.CONVERSATIONS,
    appliedFilters,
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

  const dateRange = useMemo(() => {
    const isToday = appliedStartDate?.isSame(today, 'day');
    const isYesterday = appliedStartDate?.isSame(yesterday, 'day');
    const isCustom = !isToday && !isYesterday;

    return [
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
        isSelected: isToday,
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
        isSelected: isYesterday,
      },
      {
        id: 'custom',
        icon: isCustom ? <SVGS.CalendarWhite /> : <SVGS.CalendarIcon />,
        isIcon: true,
        onPress: () => openAppliedFilters?.('Date Range'),
        isSelected: isCustom,
      },
    ];
  }, [appliedStartDate]);

  return (
    <>
      <View
        style={[
          globalStyles.pH10,
          globalStyles.pV10,
          globalStyles.gap8,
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
            <TouchableEvent
              key={id}
              onPress={onPress}
              style={[
                globalStyles.pH14,
                globalStyles.alCentJcCenter,
                {
                  backgroundColor: isSelected
                    ? colors['lightTheme'].black
                    : undefined,
                },
                isSelected && globalStyles.borderRd100,
                isSelected && globalStyles.WH36,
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
            </TouchableEvent>
          ))}
        </View>

        {/* Chip Filter */}
        <ChipWithAppliedFilters
          screen={MobileSiftScreen.CONVERSATIONS}
          filterKey={ListFilterKeys.ConversationStatus}
          openFilters={(filter) => openAppliedFilters?.(filter)}
          appliedContainerStyle={{ ...globalStyles.mV0 }}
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
    </>
  );
};
