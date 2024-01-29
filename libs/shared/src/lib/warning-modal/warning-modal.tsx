import React, { useContext } from 'react';
import { ThemeContext } from '../contexts/ThemeContext';
import { Button } from '../button/button';
import { colors } from '../colors/colors';
import { SHARED_SVGS } from '../assets';
import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native';
import { Modal } from '../modal/modal';

export const WarningModal = ({
  show,
  onClickClose,
  btnLeftOnClick,
  btnLeftText,
  btnRightOnClick,
  btnRightText,
  description,
  title = 'Warning!',
}: {
  show: boolean;
  onClickClose: () => any;
  title?: string;
  description: string;
  btnLeftText: string;
  btnLeftOnClick: any;
  btnRightText: string;
  btnRightOnClick: any;
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  return (
    <Modal
      open={show}
      onClickClose={onClickClose}
      modalContent={
        <View>
          <View style={styles.warningModalContentSectionOne}>
            <View style={styles.warningModalIconContainer}>
              <Image
                source={{ uri: SHARED_SVGS.WarningSymbol }}
                style={{
                  height: 100,
                  width: 100,
                }}
              />
            </View>
            <View style={[styles.warningModalTitleContainer]}>
              <Text
                style={[
                  styles.warningModalTitle,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {title}
              </Text>
            </View>
            <View style={[styles.warningModalDescriptionContainer, {}]}>
              <Text
                style={[
                  styles.warningModalDescription,
                  {
                    fontFamily: theme.fontConfig.regular.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {description}
              </Text>
            </View>
          </View>
          <View style={styles.warningModalButtonContainer}>
            <TouchableOpacity
              style={[styles.warningModalReturnButton]}
              onPress={btnLeftOnClick}
            >
              <Text
                style={[
                  styles.warningBtnRightText,
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: theme.text.primary,
                  },
                ]}
              >
                {btnLeftText}
              </Text>
            </TouchableOpacity>
            <Button
              variant={'gradient'}
              text={btnRightText}
              onPress={btnRightOnClick}
              gradientColors={Object.values(theme.gradientButton)}
              textStyle={[
                {
                  fontFamily: theme.fontConfig.medium.fontFamily,
                  color: colors.white.color,
                },
                { ...styles.warningModalButton },
              ]}
              outerStyle={styles.warningModalButtonOuterStyle}
            />
          </View>
        </View>
      }
      customModalStyle={{
        width: '30%',
        padding: '2%',
      }}
      customModalCloseButtonStyle={{
        color: '#9295A5',
      }}
    />
  );
};

const styles = StyleSheet.create({
  warningModalContentSectionOne: {
    width: '80%',
    marginHorizontal: 'auto',
    alignItems: 'center',
  },
  warningModalIconContainer: {
    marginVertical: '5%',
  },
  warningModalTitleContainer: {
    marginVertical: '3%',
  },
  warningModalTitle: {
    fontSize: 26,
  },
  warningModalDescriptionContainer: {
    marginVertical: '8%',
    textAlign: 'center',
    justifyContent: 'center',
  },
  warningModalDescription: {
    fontSize: 15,
    marginBottom: '2%',
  },
  warningModalButtonContainer: {
    marginVertical: '2%',
    fontSize: 15,
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  warningModalReturnButton: {
    width: '48%',
    marginRight: '1%',
    paddingVertical: '1%',
    border: '1px solid #5281B0',
    borderRadius: 10,
    justifyContent: 'center',
  },
  warningModalButton: {
    fontSize: 15,
  },
  warningModalButtonOuterStyle: {
    width: '48%',
  },
  warningBtnRightText: {
    color: '#5281B0',
  },
});
