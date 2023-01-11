import { getActiveOrder, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors } from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import FulfillmentSelectInput from '../fulfillment-select-input/fulfillment-select-input';

interface EmptyOrderHeaderProps {
  navigate: () => void;
  sendMessageToMainApp: (item: string | object) => void;
}
export const EmptyOrderHeader: React.FC<EmptyOrderHeaderProps> = ({
  navigate,
  sendMessageToMainApp,
}) => {
  const [showState, setShowState] = useState(false);
  const orderDetails = useAppSelector(getActiveOrder);
  const SummaryCard = (label: string, value: number, isAmount = true) => {
    return (
      <View style={styles.summaryCardView}>
        <Text style={styles.labelStyles}>{label}</Text>
        <Text style={styles.amountStyles}>{value}</Text>
      </View>
    );
  };

  const navigateBackInMainApp = () => {
    sendMessageToMainApp({
      emptyOrderGoBack: true,
    });
  };

  return (
    <View style={styles.mainContainer}>
      <View style={styles.subViewContainer}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={styles.iconBack}
          onPress={() => navigateBackInMainApp()}
        />

        <View style={styles.statusContainer}>
          <View style={styles.statusSubView}>
            <Text style={styles.orderidText}>{orderDetails?.id}</Text>
            <View style={styles.draftView}>
              <Text style={styles.draftText}>Draft</Text>
            </View>
          </View>
          <View style={styles.cfaSelectedView}>
            <Text style={styles.cfaText}>CFA Selected</Text>
          </View>
          <FulfillmentSelectInput
            showDropdown={showState}
            setShowDropdown={setShowState}
          />
        </View>
      </View>
      <View style={styles.summaryContainer}>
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
    color: '#FFFFFF',
    opacity: 1,
  },
  cfaText: {
    color: '#A1A3B4',
    fontSize: 12,
    textTransform: 'capitalize',
    opacity: 0.46,
  },
  draftText: {
    color: '#64E6BA',
    letterSpacing: 1,
    textTransform: 'uppercase',
    textAlign: 'center',
    fontSize: 12,
    margin: 'auto',
  },
  draftView: {
    borderRadius: 4,
    flexWrap: 'wrap',
    paddingHorizontal: 6,
    width: 64,
    height: 21,
    marginTop: 2,
    backgroundColor: '#2F4445',
    marginHorizontal: 6,
  },
  mainContainer: {
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#21222b',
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
    backgroundColor: '#2D2F39',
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
    fontFamily: 'Fira Sans',
    fontSize: 12,
  },
  amountStyles: {
    color: colors.zonoWhite.color,
    fontFamily: 'Fira Sans',
    fontSize: 20,
  },
});

export default EmptyOrderHeader;
