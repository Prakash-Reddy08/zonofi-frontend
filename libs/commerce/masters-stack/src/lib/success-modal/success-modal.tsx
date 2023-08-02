import { SVGS } from '@zonofi/commerce-design-system';
<<<<<<< HEAD:libs/commerce/masters-stack/src/lib/checkout-success-modal/checkout-success-modal.tsx
import {
  getNavigateToSomething,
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
=======
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
>>>>>>> 4aaad7218a27a30a9e26c9a7071871acc096ef99:libs/commerce/masters-stack/src/lib/success-modal/success-modal.tsx
import React, { useContext } from 'react';
import { Text } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { useNavigate } from 'react-router-dom';

/* eslint-disable-next-line */
export interface SuccessModalProps {
  open: boolean;
  onClose: () => void;
  successMessage: JSX.Element;
  buttonText: string;
  onButtonPress: () => void;
}

export const SuccessModal: React.FC<SuccessModalProps> = ({
  open,
  onClose,
  successMessage,
  buttonText,
  onButtonPress,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
<<<<<<< HEAD:libs/commerce/masters-stack/src/lib/checkout-success-modal/checkout-success-modal.tsx
  const selectedPrincipal = useAppSelector(getPrincipalWorkspaceDetails);
  const selectedPrincipalName = useAppSelector(
    getSelectedPrincipalAccount
  ).spaceName;
  const cfaView = selectedPrincipal.isCfa;

  // const navigate = useNavigate();
  const loggedInUserType = useGetLoggedInUserType();
  const navigate = useAppSelector(getNavigateToSomething);
=======
>>>>>>> 4aaad7218a27a30a9e26c9a7071871acc096ef99:libs/commerce/masters-stack/src/lib/success-modal/success-modal.tsx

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
              {successMessage}
            </View>
          </View>
          <Button
            variant="gradient"
            text={buttonText}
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
<<<<<<< HEAD:libs/commerce/masters-stack/src/lib/checkout-success-modal/checkout-success-modal.tsx
            onPress={() => {
              onClose();
              if (cfaView) {
                // navigate(PHARMA_CFA_COMMERCE_APP_ROUTES.ORDERS_LIST);
              } else if (loggedInUserType === 'distributor') {
                navigate();
              }
            }}
=======
            onPress={onButtonPress}
>>>>>>> 4aaad7218a27a30a9e26c9a7071871acc096ef99:libs/commerce/masters-stack/src/lib/success-modal/success-modal.tsx
          />
        </View>
      }
    />
  );
};

export default SuccessModal;
