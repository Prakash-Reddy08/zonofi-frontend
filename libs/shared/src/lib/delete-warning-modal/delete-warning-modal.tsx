import React, { useContext } from 'react';
import { Text } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { SHARED_SVGS } from '../assets';
import { Modal } from '../modal';
import { ThemeContext } from '../contexts/ThemeContext';
import { colors } from '../colors/colors';
import { Button } from '../button/button';

/* eslint-disable-next-line */
export interface DeleteWarningModalProps {
  open: boolean;
  onClose: () => void;
  warningMessage: JSX.Element;
  deleteHandler: () => void;
  buttonText?: string;
}

export const DeleteWarningModal: React.FC<DeleteWarningModalProps> = ({
  open,
  onClose,
  warningMessage,
  deleteHandler,
  buttonText = 'Delete',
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
              source={{ uri: SHARED_SVGS.WarningSymbol }}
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
                Warning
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
              text={buttonText}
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
              isLoading={false}
            />
          </View>
        </View>
      }
    />
  );
};

export default DeleteWarningModal;
