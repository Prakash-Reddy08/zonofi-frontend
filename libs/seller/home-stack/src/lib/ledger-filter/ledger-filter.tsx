import React from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import { useAppSelector, voucherType } from '@zonofi/seller-utilities';
import { VoucherType } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface LedgerFilterProps {
  selectedFilter: VoucherType[];
  setSelectedFilter: (state: VoucherType[]) => void;
}

export const LedgerFilter: React.FC<LedgerFilterProps> = ({
  selectedFilter,
  setSelectedFilter,
}) => {
  console.warn(selectedFilter);

  const updateFilter = (
    values: { name: string; type: string; selected?: boolean }[],
    id: string,
    selected: boolean
  ) => {
    let updatedList = values.map((item) => {
      if (item.type === id) {
        return { ...item, selected: selected };
      }
      return item;
    });
    return updatedList;
  };

  // const onFilterSelection = (item: { name: string; type: string }) => {
  //   let oldSelectedFilter = selectedFilter;
  //   if (oldSelectedFilter.find((x) => x.voucherType === item.type)) {
  //     oldSelectedFilter.filter((x) => x.voucherType !== item.type);
  //   } else {
  //     [...oldSelectedFilter, item];
  //   }
  //   setSelectedFilter(oldSelectedFilter);
  // };

  return (
    <ScrollView
      horizontal
      keyboardShouldPersistTaps="always"
      contentContainerStyle={{
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      {voucherType?.map((item, index) => {
        let isSelected = selectedFilter.find(
          (x) => x.voucherType === item.type
        );

        return (
          <TouchableOpacity
            style={styles.item}
            key={index}
            onPress={() => {
              updateFilter(voucherType, item.type, true);
            }}
          >
            <Text style={styles.regularText}>{item.name}</Text>
            <View
              style={[
                styles.circleStyle,
                {
                  backgroundColor: isSelected
                    ? colors.munsellGreen.color
                    : colors.chineseBlack.color,
                  borderColor: isSelected
                    ? colors.munsellGreen.secondary
                    : colors.darkGunmetal.secondary,
                },
              ]}
            >
              {isSelected && (
                <Icon
                  name="checkmark"
                  type="ionicon"
                  color={colors.white.color}
                  size={20}
                />
              )}
            </View>
          </TouchableOpacity>
        );
      })}
    </ScrollView>
  );
};

const styles = StyleSheet.create({
  item: {
    backgroundColor: colors.eerieBlack.color,
    borderRadius: 20,
    paddingVertical: hvp(6),
    paddingHorizontal: wvp(10),
    marginTop: hvp(14),
    marginHorizontal: wvp(5),
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  regularText: {
    ...fontConfig.default.regular,
    fontSize: 12,
    color: colors.metallicSilver.color,
  },
  circleStyle: {
    width: wvp(22),
    height: wvp(22),
    borderWidth: 1,
    borderRadius: wvp(11),
    marginLeft: wvp(8),
    alignItems: 'center',
    justifyContent: 'center',
  },
});

export default LedgerFilter;
