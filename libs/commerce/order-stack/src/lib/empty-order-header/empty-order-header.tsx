import { getActiveOrder, useAppSelector } from '@zonofi/seller-rtk-store';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import SelectDropDown from '../drop-down/selectDropDown';

const Colors = {
  zonoDarkGrey: '#9295A5',
  zonoMidnightGrety: '#292933',
  zonoWhite: '#FFFFFF',
  zonoPrimaryDark: '#21222B',
  zonoMidnightSkyBackground: '#34353E',
  zonoBrightRed: '#E85B49',
  zonoMellowYellow: '#D59351',
  zonoChristmasGreen: '#00C17F',
  zonoNeonGreen: '#64E6BA',
  zonoBlack: '#000000',
  zonoBlackishShade: '#131419',
  zonoBlurGrey: '#585A6E',
  zonoSuccessGreen: '#1EC17F',
};

interface Location {
  id: string;
  supplierName: string;
  fulfillmentLocationCode: string;
  isDefault: number;
}

interface SelectedProps {
  locations: Location[];
}

export const EmptyOrderHeader: React.FC<SelectedProps> = ({ locations }) => {
  const [showState, setShowState] = useState(false);
  console.log(locations,"raja")
  const [state, setState] = useState( locations && locations[0]?.fulfillmentLocationCode);

  const orderDetails = useAppSelector(getActiveOrder);
  const SummaryCard = (label, value, isAmount = true) => {
    return (
      <View style={styles.summaryCardView}>
        <Text style={styles.labelStyles}>{label}</Text>
        <Text style={styles.amountStyles}>{value}</Text>
      </View>
    );
  };

  const onChangeText = (v) => {
    console.log(v, '#####');
    setState(v);
    setShowState(false);
  };
  return (
    <View style={styles.mainContainer}>
      <View
        style={{
          display: 'flex',
          flexDirection: 'row',
          width: '20%',
        }}
      >
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={styles.iconBack}
        />

        <View
          style={{
            display: 'flex',
            width: '92%',
          }}
        >
          <View
            style={{
              display: 'flex',
              flexDirection: 'row',
            }}
          >
            <Text
              style={{
                fontSize: 20,
                color: '#FFFFFF',
                opacity: 1,
              }}
            >
              {orderDetails?.id}
            </Text>
            <View
              style={[
                {
                  borderRadius: 4,
                  flexWrap: 'wrap',
                  paddingHorizontal: 6,
                  width: 64,
                  height: 21,
                  marginTop: 2,
                  backgroundColor: '#2F4445',
                  marginHorizontal: 6,
                },
              ]}
            >
              <Text
                style={[
                  {
                    color: '#64E6BA',
                    letterSpacing: 1,
                    textTransform: 'uppercase',
                    textAlign: 'center',
                    fontSize: 12,
                    margin: 'auto',
                  },
                ]}
              >
                Draft
              </Text>
            </View>
          </View>

          <View
            style={{
              marginTop: 11,
            }}
          >
            <Text
              style={{
                color: '#A1A3B4',
                fontSize: 12,
                textTransform: 'capitalize',
                opacity: 0.46,
              }}
            >
              CFA Selected
            </Text>
          </View>

          <SelectDropDown
            data={locations}
            title={state}
            showDropdown={showState}
            setShowDropdown={setShowState}
            selectedValue={''}
            changeSelected={(v) => onChangeText(v)}
          />
        </View>
      </View>
      <View
        style={{
          width: '65%',
          marginRight: '3%',
        }}
      >
        <View style={styles.summarView}>
          {SummaryCard('Total Items Count', 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard('Order Value', 0, false)}
          <View style={styles.summaryCardLine} />
          {SummaryCard('Discount', 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard('Total Order Value', 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard('TAX', 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard('Net Order Value', 0)}
        </View>{' '}
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#21222b',
    padding: 10,
    height: 107,
  },
  iconBack: {
    alignItems: 'center',
    justifyContent: 'center',
    marginLeft: 2,
    marginTop: -2,
  },
  summarView: {
    flexDirection: 'row',
    justifyContent: 'space-evenly',
    alignItems: 'center',
    backgroundColor: '#2D2F39',
    borderRadius: 6,
    width: '100%',
    height: '100%',
  },
  summaryCardLine: {
    height: 30,
    width: 2,
    backgroundColor: Colors.zonoDarkGrey,
  },
  summaryCardView: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  labelStyles: {
    color: Colors.zonoDarkGrey,
    fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  amountStyles: {
    color: Colors.zonoWhite,
    fontFamily: 'Fira Sans',
    fontSize: 20,
  },
});

export default EmptyOrderHeader;
