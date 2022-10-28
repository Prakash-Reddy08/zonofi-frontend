import { colors, fontConfig } from '@zonofi/seller-design-system';
import { widthPercentageToDPBoundsViewPort as wvp } from '@zonofi/shared';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { StyleSheet, View, Text, TouchableOpacity } from 'react-native';
import Icon from 'react-native-easy-icon';

/* eslint-disable-next-line */
export interface LedgerViewTabsProps {
  listView: boolean;
  setListView: (state: boolean) => void;
  viewLast30: boolean;
  setViewLast30: (state: boolean) => void;
}

export const LedgerViewTabs: React.FC<LedgerViewTabsProps> = ({
  listView,
  setListView,
  viewLast30,
  setViewLast30,
}) => {
  return (
    <View style={styles.container}>
      <View style={styles.tabView}>
        <TouchableOpacity
          onPress={() => {
            setViewLast30(true);
          }}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: viewLast30
                  ? colors.white.color
                  : colors.graniteGrey.color,
              },
            ]}
          >
            {Strings.LAST_30_DAYS}
          </Text>
          {viewLast30 && <View style={styles.highlight} />}
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setViewLast30(false);
          }}
        >
          <Text
            style={[
              styles.tabText,
              {
                color: !viewLast30
                  ? colors.white.color
                  : colors.graniteGrey.color,
              },
            ]}
          >
            {Strings.DATE_RANGE}
          </Text>
          {!viewLast30 && <View style={styles.highlight} />}
        </TouchableOpacity>
      </View>
      <View style={styles.topView}>
        <TouchableOpacity
          onPress={() => {
            setListView(false);
          }}
          style={[
            styles.iconView,
            {
              backgroundColor: !listView
                ? colors.venetianRed.color
                : colors.eerieBlack.color,
            },
          ]}
        >
          <Icon
            name="bar-chart"
            type="material"
            size={24}
            color={!listView ? colors.white.color : colors.manatee.color}
          />
        </TouchableOpacity>
        <TouchableOpacity
          onPress={() => {
            setListView(false);
          }}
          style={[
            styles.iconView,
            {
              backgroundColor: listView
                ? colors.venetianRed.color
                : colors.eerieBlack.color,
            },
          ]}
        >
          <Icon
            name="list"
            type="ionicon"
            size={24}
            color={listView ? colors.white.color : colors.manatee.color}
          />
        </TouchableOpacity>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: wvp(25),
    marginBottom: 0,
  },
  tabText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    textTransform: 'capitalize',
    paddingLeft: 20,
    paddingBottom: 6,
  },
  highlight: {
    width: '100%',
    height: 3,
    backgroundColor: colors.venetianRed.color,
    borderRadius: 3,
  },
  tabView: {
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: '15rem',
  },
  topView: {
    marginRight: '15rem',
    backgroundColor: colors.eerieBlack.color,
    width: '100rem',
    height: '36rem',
    borderRadius: 4,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  iconView: {
    width: '46rem',
    height: '30rem',
    marginHorizontal: '2rem',
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
export default LedgerViewTabs;
