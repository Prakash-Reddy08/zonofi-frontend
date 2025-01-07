import React, { useEffect, useRef } from 'react';
import { ScrollView, View } from 'react-native';
import { ChipItem } from '../types';
import { IconTextChip } from './icon-text-chip';
import { colors, globalStyles } from '../styles';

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
  const scrollViewRef = useRef<ScrollView>(null);

  useEffect(() => {
    const selectedItem = chipsList.find((item) =>
      Array.isArray(item.id)
        ? item.id.some((id) => selectedIds.includes(id))
        : selectedIds.includes(item.id)
    );

    if (selectedItem && scrollViewRef.current) {
      const index = chipsList.indexOf(selectedItem);

      scrollViewRef.current.scrollTo({
        x: index * 100,
        animated: true,
      });
    }
  }, [selectedIds, chipsList]);

  return (
    <View
      style={[
        { backgroundColor: colors['lightTheme'].background },
        globalStyles.pH12,
        globalStyles.pV10,
        globalStyles.pT12,
      ]}
    >
      <ScrollView
        ref={scrollViewRef}
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[globalStyles.flexRow]}
      >
        {chipsList.map((item) => (
          <IconTextChip
            key={item.value}
            item={item}
            isSelected={
              Array.isArray(item.id)
                ? item.id.some((id) => selectedIds.includes(id))
                : selectedIds.includes(item.id)
            }
            containerStyle={[globalStyles.mH4]}
            onPress={onPress}
          />
        ))}
      </ScrollView>
    </View>
  );
};
