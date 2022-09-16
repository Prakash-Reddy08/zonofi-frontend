import React from 'react';
import { Text, TouchableOpacity, View, Dimensions } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';
import { voucherType } from '../voucherType';

const TransactionDetailsItem = (props) => {
  const theme = useTheme() as any;
  const { colors, fonts, fontSize } = theme;
  const {
    item,
    onOpenExpandView,
    isClearingTransaction,
    isClearingTransactionHeader,
  } = props;

  let width =
    item.voucherType === 'PD'
      ? 110
      : item.voucherType === 'CN'
      ? 90
      : item.voucherType === 'DN'
      ? 90
      : item.voucherType === 'DP'
      ? 110
      : 130;

  return (
    <TouchableOpacity
      style={[
        styles.itemView,
        isClearingTransactionHeader
          ? { borderWidth: 1, borderColor: '#99cff6' }
          : null,
        { marginLeft: isClearingTransaction ? 32 : 15 },
      ]}
      onPress={() => {
        if (item?.clearingTransactions?.length) {
          onOpenExpandView(item);
        }
      }}
    >
      <View
        style={{
          flexDirection: 'row',
          justifyContent: 'space-between',
          paddingHorizontal: 12,
        }}
      >
        <View style={[styles.labelStyle]}>
          {
            //@ts-ignore
            voucherType.map((voucher, index) => {
              if (voucher.type === item.voucherType) {
                return (
                  <Text
                    key={index}
                    style={[
                      fontSize.p10,
                      fonts.semiBold,
                      {
                        color: '#9295a5',
                        letterSpacing: 1,
                        textTransform: 'uppercase',
                        textAlign: 'center',
                      },
                    ]}
                  >
                    {voucher.name}
                  </Text>
                );
              }
            })
          }
        </View>
        {!!item?.clearingTransactions?.length && !isClearingTransactionHeader && (
          <TouchableOpacity
            onPress={() => {
              if (item?.clearingTransactions?.length) {
                onOpenExpandView(item);
              }
            }}
          >
            <Icon
              type="feather"
              name="arrow-right-circle"
              size={24}
              color="#4a4c57"
            />
          </TouchableOpacity>
        )}
      </View>
      <View
        style={{
          width: '100%',
          backgroundColor: '#2c2d37',
          height: 1.5,
          marginTop: 13,
          alignSelf: 'center',
        }}
      />
      <View style={{ flexDirection: 'row', paddingHorizontal: 12 }}>
        <View
          style={{ justifyContent: 'center', flex: 0.42, paddingVertical: 12 }}
        >
          <View style={{ justifyContent: 'center' }}>
            <View>
              {item?.narration !== '' && (
                <Text
                  style={[fonts.regular, fontSize.p1, { color: colors.white }]}
                >
                  {item?.narration}
                </Text>
              )}
            </View>
            {item?.docNumber !== '' && (
              <Text style={[fonts.regular, fontSize.p0, { color: '#9295a5' }]}>
                Doc No. {item?.docNumber}
              </Text>
            )}
          </View>
        </View>
        <View
          style={{
            flex: 0.58,
            flexDirection: 'row',
            alignItems: 'center',
            // justifyContent: 'space-around',
          }}
        >
          <View style={[styles.margin10, { flex: 0.5 }]}>
            {item?.creditAmount ? (
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    fonts.regular,
                    { color: '#1ec17f', fontSize: 6, marginTop: 2 },
                  ]}
                >
                  ₹
                </Text>
                <Text
                  style={[fonts.regular, fontSize.p0, { color: '#1ebf7e' }]}
                >
                  {item?.creditAmount
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
                </Text>
              </View>
            ) : (
              <View
                style={{
                  backgroundColor: '#4a4c56',
                  width: 20,
                  height: 1,
                  marginStart: 22,
                }}
              />
            )}
          </View>
          <View style={[styles.margin15, { flex: 0.5 }]}>
            {item?.debitAmount ? (
              <View style={{ flexDirection: 'row' }}>
                <Text
                  style={[
                    fonts.regular,
                    { color: '#e85b49', fontSize: 6, marginTop: 2 },
                  ]}
                >
                  ₹
                </Text>
                <Text
                  style={[fonts.regular, fontSize.p0, { color: '#e85b49' }]}
                >
                  {item?.debitAmount
                    .toFixed(2)
                    .toString()
                    .replace(/(\d)(?=(\d{2})+\d\.)/g, '$1,')}
                </Text>
              </View>
            ) : (
              <View
                style={{
                  backgroundColor: '#4a4c56',
                  width: 20,
                  height: 1,
                  marginStart: 22,
                }}
              />
            )}
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

const styles = EStyleSheet.create({
  itemView: {
    // flexDirection: 'row',
    marginHorizontal: '15rem',
    backgroundColor: '#21222b',
    // padding: '12rem',
    borderRadius: '6rem',
    marginVertical: '8rem',
    paddingTop: '13rem',
  },
  labelStyle: {
    backgroundColor: '#2f303a',
    paddingVertical: '4rem',
    // maxWidth: '130rem',
    // minWidth: '30rem',
    borderRadius: '4rem',
    paddingHorizontal: '6rem',
    // alignItems: 'center',
    // justifyContent: 'center',
    // position: 'absolute',
    // top: 12,
    // left: 11,
  },
  margin10: {
    marginLeft: '10rem',
  },
  margin15: {
    marginLeft: '15rem',
  },
});

export default TransactionDetailsItem;
