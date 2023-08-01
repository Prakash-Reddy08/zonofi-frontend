import { useNavigation } from '@react-navigation/native';
import { SVGS } from '@zonofi/commerce-design-system';
import {
  getPrincipalWorkspaceDetails,
  getSelectedPrincipalAccount,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useGetLoggedInUserType } from '@zonofi/seller-utilities';
import {
  Button,
  Modal,
  PHARMA_CFA_COMMERCE_APP_ROUTES,
  PHARMA_ROUTES,
  PHARMA_ROUTES_VARIABLES,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface CheckoutSuccessModalProps {
  open: boolean;
  onClose: () => void;
  orderCounts: number;
}

export const CheckoutSuccessModal: React.FC<CheckoutSuccessModalProps> = ({
  open,
  onClose,
  orderCounts,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const cfaView = selectedPrincipal.isCfa;

  const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();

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
                <strong>{orderCounts} Orders </strong>
                has been created and submitted successfully.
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
                navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
              } else if (loggedInUserType === 'distributor') {
                selectedPrincipalName &&
                  navigate(
                    PHARMA_ROUTES_VARIABLES.COMMERCE_BASE_ROUTE(
                      selectedPrincipalName
                    ) + PHARMA_ROUTES.ORDERS_LIST
                  );
              }
            }}
          />
        </View>
      }
    />
  );
};

export default CheckoutSuccessModal;
