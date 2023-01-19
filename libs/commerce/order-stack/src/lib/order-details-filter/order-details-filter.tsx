import React from 'react';
import { colors } from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';

const voucherType = [
  { name: 'Franchise', type: 'Franchise' },
  { name: 'Brand', type: 'Brand' },
];

export const OrderDetailsFilter = (props: any) => {
  const { toggleFilter, filters, selectedSubFilter, setSelectedSubFilterMap } =
    props;

  const filterType = Array.from(filters.keys());

  const renderSingleFilter = ({ name, type }: any, index: number) => (
    <Pressable
      onPress={() => {
        toggleFilter(type);
        if (!filters.size) {
          let map = new Map();
          map.set('Franchise', 'ALL');
          map.set('Brand', 'ALL');
          setSelectedSubFilterMap(map);
        }
      }}
      key={index}
      style={styles.mainPressable}
    >
      <Text
        style={{
          color: colors.metallicSilver.color,
          fontSize: 12,
          paddingRight: 5,
        }}
      >
        {name}
      </Text>
      {selectedSubFilter && filterType.includes(type) && (
        <Text style={{ color: colors.metallicSilver.color, fontSize: 12 }}>
          -
        </Text>
      )}
      {selectedSubFilter && filterType.includes(type) && (
        <Text
          style={{
            color: colors.zonoWhite.color,
            fontSize: 12,
            fontWeight: '900',
            paddingLeft: 5,
            paddingRight: 10,
          }}
        >
          {filters.get(`${type}`)}
        </Text>
      )}
      <View
        style={{
          width: '18px',
          height: '18px',
          backgroundColor:
            selectedSubFilter && filterType.includes(type)
              ? colors.munsellGreen.color
              : 'black',
          borderRadius: 9,
        }}
      >
        {selectedSubFilter && filterType.includes(type) && (
          <Icon
            type="ionicon"
            name="checkmark"
            color={colors.zonoWhite.color}
            style={{
              fontSize: 12,
              paddingLeft: 1,
              paddingTop: 2,
            }}
          />
        )}
      </View>
    </Pressable>
  );

  return (
    <View
      style={{
        backgroundColor: colors.cardBackgrounds.nightDark,
        display: 'flex',
        flexDirection: 'row',
        height: 33,
      }}
    >
      {voucherType.map(renderSingleFilter)}
    </View>
  );
};

const styles = StyleSheet.create({
  mainPressable: {
    backgroundColor: colors.eerieBlack.color,
    borderRadius: 17,
    marginRight: 5,
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingTop: 10,
    paddingRight: 10,
    paddingBottom: 10,
    paddingLeft: 10,
  },
});

export default OrderDetailsFilter;
