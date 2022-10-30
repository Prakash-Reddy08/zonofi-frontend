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
import _ from 'lodash';

/* eslint-disable-next-line */
export interface LedgerFilterProps {
  selectedFilter: Map<string, string>;
  onFilterSelection: (state: { name: string; type: string }) => void;
}

export const LedgerFilter: React.FC<LedgerFilterProps> = ({
  selectedFilter,
  onFilterSelection,
}) => {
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
        let isSelected =
          !_.isUndefined(selectedFilter) && selectedFilter.get(item.type);

        return (
          <TouchableOpacity
            style={styles.item}
            key={index}
            onPress={() => {
              onFilterSelection(item);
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
