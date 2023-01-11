import { getActiveOrder, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, currencyFormat, fontConfig, Strings } from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import FulfillmentSelectInput from '../fulfillment-select-input/fulfillment-select-input';

interface EmptyOrderHeaderProps {
  navigate: () => void;
}
export const EmptyOrderHeader: React.FC<EmptyOrderHeaderProps> = ({
  navigate,
}) => {
  const [showState, setShowState] = useState(false);
  const orderDetails = useAppSelector(getActiveOrder);

  const SummaryCard = (label: string, value: number, isAmount = true) => {
    return (
      <View style={styles.summaryCardView}>
        <Text style={styles.labelStyles}>{label}</Text>
        <Text style={styles.amountStyles}>
          {isAmount ? currencyFormat.format(value) : value}
        </Text>
      </View>
    );
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.subViewContainer}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={colors.white.color}
          size={32}
          style={styles.iconBack}
          onPress={navigate}
        />

        <View style={styles.statusContainer}>
          <View style={styles.statusSubView}>
            <Text style={styles.orderidText}>{orderDetails?.id}</Text>
            <View style={styles.draftView}>
              <Text style={styles.draftText}>{Strings.DRAFT}</Text>
            </View>
          </View>
          <View style={styles.cfaSelectedView}>
            <Text style={styles.cfaText}>{Strings.CFA_SELECTED}</Text>
          </View>
          <FulfillmentSelectInput
            showDropdown={showState}
            setShowDropdown={setShowState}
          />
        </View>
      </View>
      <View style={styles.summaryContainer}>
        <View style={styles.summarView}>
          {SummaryCard(Strings.TOTAL_ITEMS_COUNT, 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard(Strings.ORDER_VALUE, 0, false)}
          <View style={styles.summaryCardLine} />
          {SummaryCard(Strings.DISCOUNT, 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard(Strings.TOTAL_ORDER_VALUE, 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard(Strings.TAX, 0)}
          <View style={styles.summaryCardLine} />
          {SummaryCard(Strings.NET_ORDER_VALUE, 0)}
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  cfaSelectedView: {
    marginTop: 11,
  },
  statusSubView: {
    display: 'flex',
    flexDirection: 'row',
  },
  statusContainer: {
    display: 'flex',
    width: '92%',
  },
  summaryContainer: {
    width: '65%',
    marginRight: '3%',
  },
  orderidText: {
    fontSize: 20,
    color: colors.white.color,
    opacity: 1,
    ...fontConfig.default.regular,
  },
  cfaText: {
    color: colors.metallicSilver.color,
    fontSize: 12,
    textTransform: 'capitalize',
    opacity: 0.46,
    ...fontConfig.default.regular,
  },
  draftText: {
    color: colors.mediumAquamarine.color,
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 12,
    margin: 'auto',
    ...fontConfig.default.regular,
  },
  draftView: {
    borderRadius: 4,
    flexWrap: 'wrap',
    paddingHorizontal: 6,
    width: 64,
    height: 21,
    marginTop: 2,
    backgroundColor: colors.japaneseIndigo.primary,
    marginHorizontal: 6,
  },
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: colors.darkGunmetal.color,
    padding: 10,
    height: 107,
  },
  subViewContainer: {
    display: 'flex',
    flexDirection: 'row',
    width: '20%',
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
    backgroundColor: colors.gunMetal.teritiary,
    borderRadius: 6,
    width: '100%',
    height: '100%',
  },
  summaryCardLine: {
    height: 30,
    width: 2,
    backgroundColor: colors.manatee.color,
  },
  summaryCardView: {
    flexDirection: 'column',
    alignItems: 'center',
  },
  labelStyles: {
    color: colors.manatee.color,
    fontSize: 12,
    ...fontConfig.default.regular,
  },
  amountStyles: {
    color: colors.zonoWhite.color,
    fontSize: 20,
    ...fontConfig.default.regular,
  },
});

export default EmptyOrderHeader;
