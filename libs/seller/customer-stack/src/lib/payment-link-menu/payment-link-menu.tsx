import { Menu } from 'react-native-paper';
import { Text, TouchableOpacity, View, StyleSheet } from 'react-native';
import React, { useState } from 'react';
import Icon from 'react-native-easy-icon';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';
import { Strings } from '@zonofi/zono-money-helpers';
import _ from 'lodash';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { colors, fontConfig } from '@zonofi/seller-design-system';

/* eslint-disable-next-line */
export interface PaymentLinkMenuProps {
  sharePaymentLink: () => void;
  amount?: number;
  isLoading?: boolean;
}

export const PaymentLinkMenu: React.FC<PaymentLinkMenuProps> = ({
  sharePaymentLink,
  amount,
  isLoading,
}) => {
  const [showOptions, setShowOptions] = useState(false);

  return (
    <Menu
      anchor={
        <TouchableOpacity
          onPress={() => setShowOptions(true)}
          style={{ marginTop: hp(0.5), marginLeft: wp(3) }}
        >
          <Icon
            type={'entypo'}
            name={'dots-three-vertical'}
            color={colors.manatee.color}
            size={18}
          />
        </TouchableOpacity>
      }
      visible={showOptions}
      onDismiss={() => setShowOptions(false)}
      style={{ margin: 0, padding: 0 }}
      contentStyle={{
        backgroundColor: colors.arsenic.teritiary,
        padding: 0,
      }}
    >
      <Menu.Item
        title={
          <>
            {!_.isUndefined(amount) && (
              <TouchableOpacity
                style={styles.button}
                onPress={sharePaymentLink}
              >
                {isLoading ? (
                  <LoadingSpinner size={'small'} />
                ) : (
                  <View
                    style={{
                      flexDirection: 'row',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                    }}
                  >
                    <Icon
                      name="forward"
                      type="entypo"
                      color={colors.mayaBlue.color}
                      size={22}
                    />
                    <Text style={styles.buttonText}>
                      {Strings.PAYMENT_LINK}
                    </Text>
                  </View>
                )}
              </TouchableOpacity>
            )}
          </>
        }
        onPress={sharePaymentLink}
        disabled={isLoading}
        contentStyle={{ padding: 0 }}
      />
    </Menu>
  );
};

export default PaymentLinkMenu;

const styles = StyleSheet.create({
  buttonText: {
    ...fontConfig.default.regular,
    fontSize: 14,
    color: colors.mayaBlue.color,
    paddingLeft: wp(1),
    // marginTop: -hvp(5),
  },
  button: {
    backgroundColor: colors.arsenic.teritiary,
    // paddingVertical: hp(2),
    // paddingHorizontal: wp(2),
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 4,
    margin: 0,
  },
});
