import { SVGS } from '@zonofi/commerce-design-system';
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface WarningModalProps {
  open: boolean;
  onClose: () => void;
  warningMessage: JSX.Element;
  deleteHandler: () => void;
  isLoading?: boolean;
  buttonText?: string;
  warningText?: string | undefined;
}

export const WarningModal: React.FC<WarningModalProps> = ({
  open,
  onClose,
  warningMessage,
  deleteHandler,
  isLoading,
  buttonText,
  warningText
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      customModalStyle={{
        width: '30%',
        paddingVertical: hp(5),
        borderRadius: 22,
      }}
      modalContent={
        <View>
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={{ uri: SVGS.WarningSymbol }}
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

                {warningText ? warningText : 'Warning'}
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                  width: '90%',
                  textAlign: 'center',
                }}
              >
                {warningMessage}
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
              disabled={false}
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
              variant="plain"
              text={buttonText ? buttonText : "Delete"}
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
              plainColor={theme.status.danger}
              onPress={() => deleteHandler()}
              isLoading={isLoading ? isLoading : false}
            />
          </View>
        </View>
      }
    />
  );
};

export default WarningModal;
