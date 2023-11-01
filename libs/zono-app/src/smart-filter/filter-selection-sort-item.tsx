import { getSortField, useAppSelector } from '@zonofi/seller-rtk-store';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import { Strings } from '../constants';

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
              ? colors['lightTheme'].brandiesBlue10PercentOpacity
              : 'transparent',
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
          globalStyles.poppinSemiBold16,
          { color: colors['lightTheme'].grey },
        ]}
      >
        {Strings.SORT}
      </Text>
      {sortField.field && <View style={styles.dot} />}
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  dot: {
    height: 10,
    width: 10,
    borderRadius: 5,
    backgroundColor: colors['lightTheme'].red,
    marginRight: 10,
  },
});
