import { ScrollView, View } from 'react-native';

import React from 'react';
import { globalStyles } from '../styles';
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
      icon: {
        iconFamily: '',
        iconName: '',
        iconColor: '',
        iconSize: 0,
        iconStyles: {},
      },
      svg: null,
    },
    {
      chipText: 'Active',
      icon: {
        iconFamily: '',
        iconName: '',
        iconColor: '',
        iconSize: 0,
        iconStyles: {},
      },
      svg: SVGS.Active,
    },
    {
      chipText: 'Expiring Soon',
      icon: {
        iconFamily: '',
        iconName: '',
        iconColor: '',
        iconSize: 0,
        iconStyles: {},
      },
      svg: SVGS.ExpiringSoon,
    },
    {
      chipText: 'Expired',
      icon: {
        iconFamily: '',
        iconName: '',
        iconColor: '',
        iconSize: 0,
        iconStyles: {},
      },
      svg: SVGS.Expired,
    },
  ];

  const selectedChip = useAppSelector(getSelectedFilterChip);

  const handleChipPress = (chipText) => {
    dispatch(updateSelectedFilterChip(chipText));
  };

  return (
    <View style={[{ height: 'auto' }]}>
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
