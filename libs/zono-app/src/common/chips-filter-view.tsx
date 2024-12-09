import { ScrollView, View } from 'react-native';

import React from 'react';
import { colors, globalStyles } from '../styles';
import { ChipItem } from '../types';
import { IconTextChip } from './icon-text-chip';

interface ChipsFilterView {
  selectedIds: string[];
  chipsList: ChipItem[];
  onPress: (item: ChipItem) => void;
}

export const ChipsFilterView: React.FC<ChipsFilterView> = ({
  selectedIds,
  chipsList,
  onPress,
}) => {
  return (
    <View
      style={[
        { height: 'auto', backgroundColor: colors['lightTheme'].background },
        globalStyles.pH12,
        globalStyles.pV10,
        globalStyles.pT12,
      ]}
    >
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[globalStyles.flexRow]}
      >
        {chipsList.map((item) => (
          <IconTextChip
            key={item.id}
            item={item}
            isSelected={selectedIds.includes(item.id)}
            containerStyle={[globalStyles.mH4]}
            onPress={onPress}
          />
        ))}
      </ScrollView>
    </View>
  );
};
