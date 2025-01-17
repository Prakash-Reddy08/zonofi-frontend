import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { SortField, Strings } from '../constants';
import {
  clearAppliedFilter,
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getMobileFilterByScreen,
  updateFiltersActive,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { FilterCommonProps } from './interface';
import { isEmpty } from 'lodash';

interface FilterContainerHeaderProps {
  handleCloseModalPress: () => void;
  hideSort: boolean;
  initialSortField?: SortField;
}

export const FilterContainerHeader: React.FC<FilterContainerHeaderProps> = ({
  handleCloseModalPress,
  hideSort,
  initialSortField,
}) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p12,
        globalStyles.pB20,
      ]}
    >
      <TouchableOpacity onPress={handleCloseModalPress}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.CLOSE}
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          globalStyles.ttHovesDemiBold18,
          {
            color: colors['lightTheme'].textPrimary,
          },
          hideSort ? globalStyles.mL22 : globalStyles.mL16,
        ]}
      >
        {hideSort ? Strings.FILTER : Strings.FILTERS_SORT}
      </Text>
      <TouchableOpacity
        onPress={() => {
          dispatch(clearAppliedFilter(initialSortField));
          dispatch(updateFiltersActive(false));
        }}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.CLEAR_ALL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};

interface FilterHeaderProps extends FilterCommonProps {
  handleCloseModalPress: () => void;
}

export const FilterHeader: React.FC<FilterHeaderProps> = ({
  handleCloseModalPress,
  screen,
}) => {
  const {
    filters: { sortFilter = {} },
  } = useAppSelector(getMobileFilterByScreen(screen));

  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.p12,
        globalStyles.pB20,
      ]}
    >
      <TouchableOpacity onPress={handleCloseModalPress}>
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.CLOSE}
        </Text>
      </TouchableOpacity>

      <Text
        style={[
          globalStyles.ttHovesDemiBold18,
          {
            color: colors['lightTheme'].textPrimary,
          },
          globalStyles.mL16,
        ]}
      >
        {isEmpty(sortFilter) ? Strings.FILTER : Strings.FILTERS_SORT}
      </Text>
      <TouchableOpacity
        onPress={() => {
          dispatch(clearMobileAppliedFiltersByScreen({ screen }));
        }}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            { color: colors['lightTheme'].brandiesBlue },
          ]}
        >
          {Strings.CLEAR_ALL}
        </Text>
      </TouchableOpacity>
    </View>
  );
};
