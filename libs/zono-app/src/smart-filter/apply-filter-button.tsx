import {
  dispatch,
  useAppSelector,
  getMobileFilterByScreen,
  updateMobileAppliedFiltersByScreen,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import { GradientButton } from '../common';
import { FilterCommonProps } from './interface';
import { getCleanedFiltersData, getTotalSelectedFiltersCount } from './helper';
import { isIos } from '@zonofi/common';

interface ApplyFilterButtonProps extends FilterCommonProps {
  handleCloseModalPress: () => void;
}

export const ApplyFilterButton: React.FC<ApplyFilterButtonProps> = ({
  screen,
  handleCloseModalPress,
  hideFilters = [],
  customAppliedFilter,
}) => {
  const { filters = {} } =
    useAppSelector(getMobileFilterByScreen(screen)) || {};
  const cleanedFilters = getCleanedFiltersData(filters, hideFilters);
  const selectedFilterCount = getTotalSelectedFiltersCount(cleanedFilters);

  const buttonText = React.useMemo(() => {
    let temp = Strings.APPLY_FILTER;
    if (selectedFilterCount > 0) {
      temp = temp.replace(' ', ` ${selectedFilterCount} `);
    }
    if (selectedFilterCount > 1) {
      temp = `${temp}s`;
    }
    return temp;
  }, [selectedFilterCount]);

  return (
    <View
      style={[
        globalStyles.pH12,
        isIos() ? globalStyles.pB26 : globalStyles.pV12,
        isIos() && globalStyles.pT12,
      ]}
    >
      <GradientButton
        onPress={() => {
          dispatch(
            updateMobileAppliedFiltersByScreen({
              screen,
              customHandler: customAppliedFilter,
            })
          );
          handleCloseModalPress();
        }}
        text={buttonText}
        disabled={selectedFilterCount === 0}
        gradientColor={[colors['lightTheme'].black, colors['lightTheme'].black]}
      />
    </View>
  );
};
