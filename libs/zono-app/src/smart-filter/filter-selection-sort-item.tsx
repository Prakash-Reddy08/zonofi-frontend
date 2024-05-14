import { getSortField, useAppSelector } from '@zonofi/seller-rtk-store';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';
import UltimateConfig from 'react-native-ultimate-config';
import { AppName } from '../types';

interface FilterSelectionSortItemProps {
  selectedFilter: number;
  updateSelectedFilter: () => void;
  onPressOption: (index: number) => void;
}

export const FilterSelectionSortItem: React.FC<
  FilterSelectionSortItemProps
> = ({ selectedFilter, updateSelectedFilter, onPressOption }) => {
  const sortField = useAppSelector(getSortField);
  return (
    <TouchableOpacity
      style={[
        globalStyles.flexRowAlCenterJcSpaceBetn,
        globalStyles.pV12,
        globalStyles.pH16,
        {
          backgroundColor:
            selectedFilter === 0
              ? colors['lightTheme'].selectedFilterGrey
              : colors['lightTheme'].transparent,
        },
      ]}
      onPress={() => {
        onPressOption(0);
        if (selectedFilter !== 0) {
          updateSelectedFilter();
        }
      }}
    >
      <Text
        style={[
          globalStyles.ttHovesDemiBold16,
          globalStyles.pH4,
          {
            color:
              selectedFilter === 0
                ? colors['lightTheme'].black
                : colors['lightTheme'].textPrimaryGrey,
          },
        ]}
      >
        {Strings.SORT}
      </Text>
      {sortField.field && (
        <View style={[styles.dot, globalStyles.flexRowAlCenterJcCenter]}>
          <Text
            style={[
              { color: colors['lightTheme'].white },
              globalStyles.ttHovesDemiBold10,
            ]}
          >
            1
          </Text>
        </View>
      )}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  dot: {
    height: 20,
    width: 20,
    borderRadius: 50,
    backgroundColor: colors['lightTheme'].red,
  },
});
