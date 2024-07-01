import { ScrollView, View } from 'react-native';

import React from 'react';
import { colors, globalStyles } from '../styles';
import { IconTextChip } from './icon-text-chip';
import { SVGS } from '../assets';
import {
  dispatch,
  getSelectedFilterChip,
  updateSelectedFilterChip,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

export const SchemeChipsComponent = () => {
  const chips = [
    {
      chipText: 'All',
      icon: null,
      svg: null,
    },
    {
      chipText: 'Active',
      icon: null,
      svg: <SVGS.Active />,
    },
    {
      chipText: 'Expiring Soon',
      icon: null,
      svg: <SVGS.ExpiringSoon />,
    },
    {
      chipText: 'Expired',
      icon: null,
      svg: <SVGS.Expired />,
    },
  ];

  const selectedChip = useAppSelector(getSelectedFilterChip);

  const handleChipPress = (chipText) => {
    dispatch(updateSelectedFilterChip(chipText));
  };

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
        {chips.map((i) => (
          <IconTextChip
            chipText={i.chipText}
            icon={i.icon}
            Svg={i.svg}
            chipStyles={[globalStyles.mH4]}
            isSelected={i.chipText === selectedChip}
            onChipPress={() => handleChipPress(i.chipText)}
          />
        ))}
      </ScrollView>
    </View>
  );
};
