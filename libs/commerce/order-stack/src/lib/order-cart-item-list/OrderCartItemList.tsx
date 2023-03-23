import React,{useState} from 'react';
import { ActiveOrderResponse } from '@zonofi/seller-rtk-store';
import {
  colors,
  fontConfig,
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
  Strings,
  Button,
} from '@zonofi/shared';
import EasyIcon from 'react-native-easy-icon';
import ReactNativeModal from 'react-native-modal';
import { PNGS } from '@zonofi/commerce-design-system';

import { View, Text, FlatList, StyleSheet,TouchableOpacity, Image  } from 'react-native';
import { Divider } from 'react-native-paper';
import { OrderCartItem } from '../order-cart-item/OrderCartItem';

/* eslint-disable-next-line */
export interface OrderCartItemListProps {
  activeOrder: ActiveOrderResponse | null;
}

enum OperationType {
  SUBTRACT = 'SUB',
  NONE = '',
  ADD = 'ADD',
}

export const OrderCartItemList: React.FC<OrderCartItemListProps> = ({
  activeOrder,
}) => {
  const [modalVisible, setModalVisible] = useState(false)
  const paymentSummary = [
    {
      label: Strings.ORDER_VALUE,
      amount: 50000,
      type: OperationType.NONE,
    },
    {
      label: Strings.DISCOUNT,
      amount: 5400,
      type: OperationType.SUBTRACT,
    },
    {
      label: Strings.TOTAL_ORDER_VALUE,
      amount: 45600,
      type: OperationType.NONE,
    },
    {
      label: Strings.TAX,
      amount: 3400,
      type: OperationType.ADD,
    },
    {
      label: Strings.TOTAL_TAX,
      amount: 3400,
      type: OperationType.ADD,
    },
  ];

  const parseText = (paymentSummaryItem: {
    label: any;
    amount: number;
    type: string;
  }) => {
    let value = Strings.AMOUNT_RUPPES.replace(
      'X',
      paymentSummaryItem.amount.toLocaleString()
    );
    let color = colors.white.color;

    if (paymentSummaryItem.type === OperationType.ADD) {
      value = `+ ${value}`;
    } else if (paymentSummaryItem.type === OperationType.SUBTRACT) {
      value = `- ${value}`;
      color = colors.munsellGreen.color;
    }

    return {
      value,
      color,
    };
  };

  const calculateSummary = (
    paymentSummaryItems: {
      label: any;
      amount: number;
      type: string;
    }[]
  ) => {
    let total = 0;
    paymentSummaryItems.forEach((val) => {
      if (val.type === OperationType.ADD) {
        total = total + val.amount;
      } else if (val.type === OperationType.SUBTRACT) {
        total = total - val.amount;
      } else {
        total = total + val.amount;
      }
    });

    return total;
  };
  return (
    <>
      <FlatList
        data={activeOrder?.orderLine}
        style={styles.container}
        ItemSeparatorComponent={({ }) => <Divider style={styles.divider} />}
        renderItem={({ index, item, separators }) => (
          <OrderCartItem item={item} />
        )}
      />
     {modalVisible && 
      <View
      style={styles.paymentModal}
      >
      <TouchableOpacity
        onPress={() => {
          setModalVisible(false);
        }}
      >
        <Image 
          source={{uri: PNGS.ArrowDown }} 
          style={styles.arrowDown}
        />
      </TouchableOpacity>
      <View style={styles.footerContainer}>
        <Text style={styles.semiBoldWhite16}>{Strings.PAYMENT_SUMMARY}</Text>
        <Divider style={styles.divider} />

        {paymentSummary.map((val) => (
          <View style={styles.summaryItemContainer}>
            <Text style={styles.manteeRegular14}>{val.label}</Text>

            <Text
              style={[
                styles.semiBold16,
                {
                  color: parseText(val).color,
                },
              ]}
            >
              {parseText(val).value}
            </Text>
          </View>
        ))}
        <Divider style={styles.divider} />

        <View style={styles.paymentTotalContainer}>
          <View>
            <Text style={styles.munsellGreenBold22}>{Strings.TOTAL}</Text>
            <Text style={[styles.regularWhite12, styles.pTop10]}>
              {Strings.INCLUDING_ALL_TAXES}
            </Text>
          </View>

          <Text style={styles.munsellGreenBold22}>
            {Strings.AMOUNT_RUPPES.replace(
              'X',
              calculateSummary(paymentSummary).toLocaleString()
            )}
          </Text>
        </View>
        <View style={styles.paymentTotal}>
          <View>
            <Text style={styles.munsellGreenBold22}>{Strings.TOTAL}</Text>
            <Text style={styles.munsellGreenBold22}>
            {Strings.AMOUNT_RUPPES.replace(
              'X',
              calculateSummary(paymentSummary).toLocaleString()
            )}
            </Text>
          </View>
          <View style={styles.buttonContainer}>
            <Button
              text={Strings.PLACE_ORDER}
              variant="gradient"
              gradientColors={Object.values(colors.blueGreenLinearGradient)}
              textStyle={styles.semiBoldWhite16}
              style={styles.button}
            />
          </View>
          
        </View>
      </View>
    </View>
     }
     {!modalVisible && 
       <TouchableOpacity
       onPress={() => {
         setModalVisible(true);
       }}
     >
      <div style={{height:70}} />
       <Image 
         source={{uri: PNGS.ArrowUp }} 
         style={styles.arrowUp}
       />
     </TouchableOpacity>
     } 
    </>
  );
};

const styles = StyleSheet.create({
  container: { backgroundColor: colors.darkGunmetal.color },
  divider: {
    backgroundColor: colors.manatee.opacity20,
    height: 2,
    marginVertical: '2%',
  },
  footerContainer: {
    flexDirection: 'column',
    paddingHorizontal: 20,
    paddingVertical: 20,
    marginHorizontal: 10,
    borderRadius: 6,
  },
  semiBoldWhite16: {
    ...fontConfig.default.semiBold,
    color: colors.white.color,
    fontSize: 16,
    marginTop: 5,
    textAlign: 'center',
  },
  regularWhite12: {
    color: colors.white.color,
    fontSize: 12,
    ...fontConfig.default.regular,
  },
  pTop10: {
    paddingTop: 10,
  },
  summaryItemContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 10,
  },
  manteeRegular14: {
    color: colors.manatee.color,
    ...fontConfig.default.regular,
    fontSize: 14,
  },
  semiBold16: { ...fontConfig.default.semiBold, fontSize: 16 },
  paymentTotalContainer: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingVertical: 5,
  },
  paymentTotal: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  munsellGreenBold22: {
    color: colors.munsellGreen.color,
    ...fontConfig.default.bold,
    fontSize: 22,
  },
  paymentModal: {
    backgroundColor: colors?.gunMetal.teritiary,
    height: 440,
    position: 'absolute',
    top: '45%',
    width: '100%',
  },
  arrowDown: {
    alignSelf: 'center', 
    position: 'absolute',
    transition: 'width 3s',
    transitionDelay: '1s',
    top: -18,   
    height: 36,
    width: 36,
  },
  arrowUp: {
    alignSelf: 'center', 
    position: 'absolute',
    top: -30,   
    height: 36,
    width: 36,
  },
  buttonContainer: {
    backgroundColor: colors.gunMetal.teritiary,
    paddingVertical: 19,
  },
  button: {
    width: 277, 
    justifyContent: 'center',
    alignItems: 'center',
    paddingVertical: 19,
    borderRadius: 6,
  },   
});
