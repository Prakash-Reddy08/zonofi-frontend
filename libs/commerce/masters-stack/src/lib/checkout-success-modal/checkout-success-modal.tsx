import { useNavigation } from '@react-navigation/native';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface CheckoutSuccessModalProps {
  open: boolean;
  onClose: () => void;
  orderCounts: number;
  isRecommended?: boolean;
}

export const CheckoutSuccessModal: React.FC<CheckoutSuccessModalProps> = ({
  open,
  onClose,
  orderCounts,
  isRecommended,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const cfaView = selectedPrincipal.isCfa;

  const navigation = useNavigation();

  const successMessage = isRecommended ? (
    <span>
      <strong>Recommended </strong> with {orderCounts} {orderCounts > 1 ? `SKU's`: 'SKU'}{' '}
      has been created and submitted successfully{' '}
    </span>
  ) : (
    <span>
      <strong>{orderCounts} Orders </strong>
      has been created and submitted successfully{' '}
    </span>
  );

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{
        backgroundColor: colors.gainsBoro.primary,
        color: colors.manatee.color,
        borderRadius: 25,
      }}
      customModalStyle={{
        width: '30%',
        paddingVertical: hp(5),
        borderRadius: 22,
      }}
      modalContent={
        <View>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={{ uri: SVGS.Tick }}
              style={{
                height: 100,
                width: 100,
              }}
            />
            <View style={{ marginVertical: 50, alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 22,
                  ...theme.fontConfig.bold,
                  color: theme.text.primary,
                  lineHeight: 25,
                  marginBottom: 12,
                }}
              >
                Congratulations!
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                  width: '70%',
                  textAlign: 'center',
                }}
              >
                {successMessage}
              </Text>
            </View>
          </View>
          <Button
            variant="gradient"
            text="Go to Orders"
            outerStyle={{ width: '80%', alignSelf: 'center' }}
            style={{
              borderRadius: 6,
              alignItems: 'center',
              justifyContent: 'center',
              paddingVertical: 18,
            }}
            textStyle={[
              theme.fontConfig.bold,
              { fontSize: 16, color: colors.white.color },
            ]}
            gradientColors={Object.values(theme.gradientFilter)}
            onPress={() => {
              onClose();
              if (cfaView) {
                // @ts-ignore
                navigation.navigate('orders');
              } else {
                // @ts-ignore
                navigation.navigate('principal', { screen: 'orders' });
              }
            }}
          />
        </View>
      }
    />
  );
};

export default CheckoutSuccessModal;
