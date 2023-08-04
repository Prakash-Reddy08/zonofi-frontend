import { SVGS } from '@zonofi/commerce-design-system';
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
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
            onPress={onButtonPress}
          />
        </View>
      }
    />
  );
};

export default SuccessModal;
