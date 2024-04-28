import { SVGS } from '@zonofi/commerce-design-system';
import { Button, Modal, ThemeContext, colors } from '@zonofi/shared';
import React, { useContext } from 'react';
import { Text } from 'react-native';
import { View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface WarningModalProps {
  open: boolean;
  width?: string;
  height?: string;
  contentWidth?: string;
  onClose: () => void;
  gradient?: boolean;
  warningMessage: JSX.Element;
  deleteHandler: () => void;
  isLoading?: boolean;
  buttonText?: string;
  warningText?: string | undefined;
  buttonBackground?: string;
  contentMarginTop?: string;
  warningTextStyles?: any;
  contentTextStyles?: any;
  singleButton?: boolean;
  icon?: string;
}

export const BulkUploadModal: React.FC<WarningModalProps> = ({
  open,
  onClose,
  width,
  height,
  gradient,
  contentWidth,
  warningMessage,
  deleteHandler,
  isLoading,
  buttonText,
  warningText,
  buttonBackground,
  contentMarginTop,
  warningTextStyles,
  contentTextStyles,
  singleButton,
  icon,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <Modal
      open={open}
      onClickClose={onClose}
      customModalCloseButtonStyle={{ display: 'none' }}
      // @ts-ignore
      customModalStyle={{
        width: width ? width : '32%',
        height: height && height,
        paddingVertical: hp(5),
        borderRadius: 22,
      }}
      modalContent={
        <View
          // @ts-ignore
          style={{ padding: 30, marginTop: contentMarginTop }}
        >
          <View style={{ alignItems: 'center', justifyContent: 'center' }}>
            <Image
              source={{ uri: icon === 'info' ? SVGS.InfoIcon : SVGS.Tick }}
              style={{
                height: 100,
                width: 100,
              }}
            />
            <View style={{ marginVertical: 50, alignItems: 'center' }}>
              <Text
                style={{
                  fontSize: 20,
                  ...theme.fontConfig.semiBold,
                  color: theme.text.primary,
                  lineHeight: 25,
                  marginBottom: 12,
                  ...warningTextStyles,
                }}
              >
                {warningText ? warningText : 'Warning'}
              </Text>
              <Text
                style={{
                  fontSize: 16,
                  ...theme.fontConfig.regular,
                  color: theme.text.primary,
                  width: contentWidth ? contentWidth : '90%',
                  textAlign: 'center',
                  ...contentTextStyles,
                }}
              >
                {warningMessage}
              </Text>
            </View>
          </View>
          {!singleButton ? (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                flex: 1,
                justifyContent: 'space-between',
              }}
            >
              <Button
                variant={gradient ? 'gradient' : 'plain'}
                text={buttonText ? buttonText : 'Delete'}
                outerStyle={{ width: '49%' }}
                gradientColors={gradient ? ['#33A7E8', '#33A7E8'] : []}
                style={{
                  borderRadius: 6,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 18,
                  backgroundColor: buttonBackground,
                }}
                textStyle={[
                  theme.fontConfig.bold,
                  { fontSize: 16, color: colors.white.color },
                ]}
                plainColor={theme.status.danger}
                onPress={() => deleteHandler()}
                isLoading={isLoading ? isLoading : false}
              />
              <Button
                variant="plain"
                text="Proceed"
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
            </View>
          ) : (
            <View
              style={{
                flexDirection: 'row',
                alignItems: 'center',
                flex: 1,
              }}
            >
              <Button
                variant={'gradient'}
                text={'Done'}
                outerStyle={{ width: '100%' }}
                gradientColors={['#33A7E8', '#33A7E8']}
                style={{
                  borderRadius: 6,
                  alignItems: 'center',
                  justifyContent: 'center',
                  paddingVertical: 18,
                  backgroundColor: buttonBackground,
                }}
                textStyle={[
                  theme.fontConfig.bold,
                  { fontSize: 16, color: colors.white.color },
                ]}
                onPress={() => deleteHandler()}
                isLoading={isLoading ? isLoading : false}
              />
            </View>
          )}
        </View>
      }
    />
  );
};
