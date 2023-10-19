import { ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import React from 'react';
import {
  ListInputItemOptions,
  StringInputItemOptions,
  getAppliedFilters,
  getSortField,
  useAppSelector,
} from '@zonofi/seller-rtk-store';

interface FilterChipProps {
  filterText: string;
}

const FilterChip: React.FC<FilterChipProps> = ({ filterText }) => {
  return (
    <View
      style={[
        globalStyles.flexRowAlCenterJcFlexStart,
        globalStyles.m4,
        globalStyles.p4,
        {
          backgroundColor: colors['lightTheme'].crayolaBlueOpacity10,
          borderRadius: 50,
        },
      ]}
    >
      <Text
        style={[
          {
            color: colors['lightTheme'].steelBlue,
          },
          globalStyles.poppinMedium14,
          globalStyles.pR4,
        ]}
      >
        {filterText}
      </Text>
      <TouchableOpacity
        onPress={() => {
          console.log('clear applied filter');
        }}
      >
        <Icon
          type="entypo"
          name="circle-with-cross"
          size={15}
          color={colors['lightTheme'].steelBlue}
        />
      </TouchableOpacity>
    </View>
  );
};

export const AppliedFilters = () => {
  const sortField = useAppSelector(getSortField);
  const appliedFilters = useAppSelector(getAppliedFilters);
  console.log('appliedFilters => ', appliedFilters.listInputItem);

  // const productsFiltersInput = {
  //   stringInputItemOptions: [StringInputItemOptions.skuCode],
  //   listInputItemOptions: [
  //     ListInputItemOptions.divisions,
  //     ListInputItemOptions.collections,
  //     ListInputItemOptions.cfa,
  //     ListInputItemOptions.schemeType,
  //   ],
  // };

  const sortText = `Sort by ${sortField.field} : ${
    sortField.direction === 'ASC' ? 'Oldest To Newest' : 'Newest to Oldest'
  }`;

  return (
    <ScrollView
      showsHorizontalScrollIndicator={false}
      horizontal
      style={[
        {
          maxHeight: 60,
          backgroundColor: colors['lightTheme'].white,
          borderBottomLeftRadius: 20,
          borderBottomRightRadius: 20,
        },
        globalStyles.flexRow,
        globalStyles.pV8,
      ]}
    >
      {[sortText, 'Order Type', 'Order Status'].map((filterText, index) => (
        <FilterChip key={index} filterText={filterText} />
      ))}
    </ScrollView>
  );
};
