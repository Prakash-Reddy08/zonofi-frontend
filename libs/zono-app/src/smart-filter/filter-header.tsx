import { TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../locales';
import {
  clearMobileAppliedFiltersByScreen,
  dispatch,
  getMobileFilterByScreen,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Text } from '../common';
import { FilterCommonProps } from './interface';
import { isEmpty } from 'lodash';

interface FilterHeaderProps extends FilterCommonProps {
  handleCloseModalPress: () => void;
}

export const FilterHeader: React.FC<FilterHeaderProps> = ({
  handleCloseModalPress,
  screen,
}) => {
  const {
    filters: { sortFilter = {} },
    loading,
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
      <View style={globalStyles.centerItem}>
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
      </View>
      {!loading && (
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
      )}
    </View>
  );
};
