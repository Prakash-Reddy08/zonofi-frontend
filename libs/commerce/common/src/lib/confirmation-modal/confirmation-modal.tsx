import { SVGS } from '@zonofi/commerce-design-system';
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { DimensionValue, StyleProp, Text, TextStyle } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface ConfirmationModalProps {
  open: boolean;
  onClose: () => void;
  onCheckout: () => void;
  isLoading?: boolean;
  confirmTitle?: string;
  confirmTitleStyle?: StyleProp<TextStyle>;
  confirmMessage: JSX.Element;
  modalWidth?: DimensionValue;
}

export const ConfirmationModal: React.FC<ConfirmationModalProps> = ({
  open,
  onClose,
  onCheckout,
  isLoading,
  confirmMessage,
  modalWidth,
  confirmTitle,
  confirmTitleStyle,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      customModalStyle={{
        width: modalWidth ?? '30%',
        paddingVertical: hp(5),
        borderRadius: 22,
      }}
      modalContent={
        <View>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={{ uri: SVGS.InfoIcon }}
              style={{
                height: 100,
                width: 100,
              }}
            />
            <View style={{ marginVertical: 50, alignItems: 'center' }}>
              <Text
                style={[
                  {
                    fontSize: 22,
                    ...theme.fontConfig.bold,
                    color: theme.text.primary,
                    lineHeight: 25,
                    marginBottom: 12,
                  },
                  confirmTitleStyle,
                ]}
              >
                {confirmTitle ?? 'Confirmation!'}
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
                {confirmMessage}
              </Text>
            </View>
          </View>
          <View
            style={{
              flexDirection: 'row',
              alignItems: 'center',
              flex: 1,
              justifyContent: 'space-between',
            }}
          >
            <Button
              variant="plain"
              text="Cancel"
              disabled={isLoading}
              outerStyle={{ width: '49%' }}
              style={{
                borderRadius: 6,
                alignItems: 'center',
                justifyContent: 'center',
                borderColor: colors.steelBlue.color,
                borderWidth: 1,
                paddingVertical: 18,
              }}
              textStyle={[
                theme.fontConfig.bold,
                { fontSize: 16, color: colors.steelBlue.color },
              ]}
              plainColor={colors.transparent.color}
              onPress={onClose}
            />
            <Button
              variant="gradient"
              text="Confirm"
              outerStyle={{ width: '49%' }}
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
              disabled={isLoading}
              onPress={onCheckout}
              isLoading={isLoading}
            />
          </View>
        </View>
      }
    />
  );
};

export default ConfirmationModal;
