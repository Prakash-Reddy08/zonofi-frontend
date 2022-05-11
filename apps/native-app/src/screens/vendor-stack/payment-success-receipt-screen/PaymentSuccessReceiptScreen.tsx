import React from 'react';
import {
  Button,
  ButtonVariants,
  colors,
  fontConfig,
  LinearBackgroundWrapper,
  SVGS,
} from '@zonofi/design-system';
import { VendorStackNavProps } from '../../../navigation/stack-param-list';
import { StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { widthPercentageToDP } from 'react-native-responsive-screen';

export const PaymentSuccessReceiptScreen: React.FC<
  VendorStackNavProps<'PaymentSuccessReceiptScreen'>
> = () => {
  return (
    <LinearBackgroundWrapper style={{alignItems:'center',flex:1,justifyContent:'space-between'}}>
      <View>
      <View style={styles.center}>
        <Text style={styles.regularText}>TO</Text>
        <Text style={[styles.regularText]}>SURESH VERMA</Text>
        <Text style={[styles.regularText, styles.green]}>
          sureshkumar223456@oksb
        </Text>
      </View>
      <View style={styles.center}>
        <View style={styles.row}>
          <SVGS.ZonoCoin />
          <Text style={[styles.regularText, styles.fontSize13]}> PAID</Text>
        </View>
        <Text style={[styles.regularText, styles.fontSize45]}>₹500</Text>
        <Text style={[styles.regularText, styles.fontSize14]}>
          April 11, 2022 at 9:37 AM
        </Text>
      </View>

      <View
        style={{
          backgroundColor: '#232630',
          width: widthPercentageToDP(90),
          paddingHorizontal: 12,
          borderRadius: 10,
          marginTop: 30,
        }}
      >
        <View
          style={{
            paddingBottom: 13,
            paddingTop: 20,
            borderBottomColor: '#34353E',
            borderStyle: 'solid',
            borderBottomWidth: 1,
          }}
        >
          <Text
            style={{
              ...fontConfig.default.circularStdRegular,
              color: colors.zonoWhite.color,
              fontSize: 14,
              paddingVertical: 3,
            }}
          >
            From: Maxima Electricals
          </Text>
          <View style={{ flexDirection: 'row' }}>
            <SVGS.ZonoCoin />
            <Text
              style={{
                ...fontConfig.default.circularStdMedium,
                color: colors.zonoWhite.color,
                fontSize: 14,
              }}
            >
              State Bank of India - 8889
            </Text>
          </View>
        </View>
        <View
          style={{
            paddingBottom: 13,
            paddingTop: 12,
            borderBottomColor: '#34353E',
            borderStyle: 'solid',
            borderBottomWidth: 1,
          }}
        >
          <Text
            style={{
              ...fontConfig.default.circularStdRegular,
              color: colors.zonoWhite.color,
              fontSize: 14,
            }}
          >
            To: Suresh Verma
          </Text>
          <Text
            style={{
              ...fontConfig.default.circularStdMedium,
              color: colors.zonoWhite.color,
              fontSize: 14,
            }}
          >
            sureshkumar223456@oksb
          </Text>
        </View>
        <View
          style={{
            flexDirection: 'row',
            justifyContent: 'space-between',
            paddingBottom: 22,
            paddingTop: 12,
          }}
        >
          <View>
            <Text
              style={{
                ...fontConfig.default.circularStdRegular,
                color: colors.zonoWhite.color,
                fontSize: 14,
              }}
            >
              Transaction ID
            </Text>
            <Text
              style={{
                ...fontConfig.default.circularStdMedium,
                color: colors.zonoWhite.color,
                fontSize: 14,
              }}
            >
              12345678907865478
            </Text>
          </View>
          <TouchableOpacity style={{ alignSelf: 'flex-end',}}>
          <Text
            style={{
              ...fontConfig.default.circularStdBold,
              color: colors.zonoGreen.color,
              fontSize: 12,
             
            }}
          >
            COPY
          </Text>
          </TouchableOpacity>
          
        </View>
      </View>
      </View>
      

      <Button 
      variant={ButtonVariants.gradient_filled_action}
      gradientColors={[
        colors.teritiaryButtonBackgroundColor.firstcolor,
        colors.teritiaryButtonBackgroundColor.secondcolor,
      ]}
      text='Download Receipt'
      onPress={() => {}}
      style={{width: widthPercentageToDP(90),paddingHorizontal:0,marginBottom:30}}
      />
    </LinearBackgroundWrapper>
  );
};

const styles = StyleSheet.create({
  regularText: {
    ...fontConfig.default.circularStdRegular,
    color: colors.zonoWhite.color,
    fontSize: 16,
  },
  green: { color: colors.zonoGreen.color },
  center: { alignItems: 'center' },
  row: { flexDirection: 'row' },
  fontSize13: { fontSize: 13 },
  fontSize14: { fontSize: 14 },
  fontSize45: { fontSize: 45 },
});
