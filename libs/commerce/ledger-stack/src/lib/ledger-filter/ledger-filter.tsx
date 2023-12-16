import React, { useContext } from 'react';
import {
  ScrollView,
  StyleSheet,
  Text,
  TouchableOpacity,
  View,
} from 'react-native';
import { colors, fontConfig } from '@zonofi/seller-design-system';
import {
  ThemeContext,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';

import _ from 'lodash';
import { SVGS } from '@zonofi/commerce-design-system';
import Popup from 'reactjs-popup';
import { VoucherType } from '@zonofi/seller-rtk-store';

/* eslint-disable-next-line */
export interface LedgerFilterProps {
  selectedFilter: Map<string, string>;
  onFilterSelection: (state: { value: string; voucherType: string }) => void;
  setIsFilterOpen: (val: boolean) => void;
  voucherTypes: VoucherType[]
}

export const LedgerFilter: React.FC<LedgerFilterProps> = ({
  selectedFilter,
  onFilterSelection,
  setIsFilterOpen,
  voucherTypes
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Popup
      trigger={
        <View
          style={[
            styles.icon,
            styles.margin,
            {
              backgroundColor: theme.enableEdit
                ? 'rgb(52, 53, 62)'
                : theme.table.linearGradient.primary,
              borderColor: theme.table.linearGradient.primary,
            },
          ]}
        >
          <SVGS.FilterIcon height={20} width={20} />
        </View>
      }
      on={['hover', 'focus']}
      onOpen={() => setIsFilterOpen(true)}
      onClose={() => setIsFilterOpen(false)}
    >
      <View
        style={{
          width: 234,
          backgroundColor: theme.enableEdit ? 'rgb(52, 53, 62)' : theme.primary,
          padding: 8,
          borderWidth: 1,
          borderColor: theme.enableEdit ? 'none' : '#C9CCD680',
          borderStyle: 'solid',
          shadowColor: '#0000000A',
          shadowOffset: { width: 0, height: 0 },
          shadowRadius: 20,
          borderRadius: 10,
          maxHeight: 244,
        }}
      >
        <Text
        style={{
          fontFamily: 'Fira Sans',
          fontSize: 10,
          color: theme.enableEdit ? colors.manatee.color : theme.text.primary,
        }}
      >
        Filters
      </Text>
        <ScrollView
          showsVerticalScrollIndicator
          keyboardShouldPersistTaps="always"
          contentContainerStyle={{
            flex: 1,
            flexDirection: 'column',
            height: 244,
          }}
        >
          {voucherTypes?.map((item, index) => {
            const isSelected =
              !_.isUndefined(selectedFilter) && selectedFilter.get(item.voucherType);

            return (
              <TouchableOpacity
                style={styles.item}
                key={index}
                onPress={() => {
                  onFilterSelection(item);
                }}
              >
                <Text
                  style={{
                    fontFamily: 'Fira Sans',
                    fontSize: 14,
                    color: theme.text.primary,
                    marginLeft: 10,
                  }}
                >
                  {item.value}
                </Text>

                {isSelected ? (
                  <SVGS.CheckCircleIconPrimary height="16" width="16" />
                ) : (
                  <SVGS.CircleIconPrimary height="16" width="16" />
                )}
              </TouchableOpacity>
            );
          })}
        </ScrollView>
      </View>
    </Popup>
  );
};

import EStyleSheet from 'react-native-extended-stylesheet';

const styles = EStyleSheet.create({
  item: {
    paddingVertical: 6,
    marginTop: 4,
    marginHorizontal: 5,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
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
  margin: {
    marginHorizontal: 7,
  },
  icon: {
    paddingVertical: 9,
    borderRadius: 6,
    marginVertical: 10,
    paddingHorizontal: 15,
    marginHorizontal: 7,
    borderWidth: 1,
  },
});

export default LedgerFilter;
