import React, { useContext } from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import LinearGradient from 'react-native-linear-gradient';
import { useTheme, Button } from 'react-native-paper';
import { CheckBox } from '../../Icons';
import { CheckBoxGreen } from '../../Icons';
import { Email } from '../../Icons';
import { ThemeContext, LinearGradientCard } from '@zonofi/shared';
import { isWeb } from '@zonofi/common';

const isWebPlatform = isWeb();
const TEXT_INPUT_SIZE = 20;

export default (props) => {
  const theme2 = useTheme() as any;
  const { colors, fonts, fontSize } = theme2;
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const {
    isSaveActive,
    setIsSaveActive,
    onSaveClick,
    isSandBox,
    setIsSandBox,
  } = props;
  const descriptionViewStyles = isWebPlatform
    ? {
        width: '75vw',
        flexDirection: 'row',
        flexWrap: 'wrap',
      }
    : { marginTop: '3%' };
  const renderButton = () => {
    const gradientColor = isSaveActive
      ? ['#4481B4', '#22415A']
      : ['#999', '#999'];
    const saveViewStyles = isWebPlatform ? styles.saveViewWeb : styles.saveView;
    const gradientStyle = isWebPlatform
      ? styles.linearGradientSaveWeb
      : styles.linearGradientSave;
    return (
      <View style={saveViewStyles}>
        <LinearGradient
          colors={gradientColor}
          start={{ y: 0.0, x: 0.0 }}
          end={{ y: 0.0, x: 1.0 }}
          style={gradientStyle}
        >
          <Button
            uppercase={false}
            style={[styles.button]}
            disabled={!isSaveActive}
            onPress={onSaveClick}
          >
            <Text
              style={[
                fonts.semiBold,
                fontSize.p3,
                { color: colors.white, letterSpacing: 0 },
              ]}
            >
              Save Changes
            </Text>
          </Button>
        </LinearGradient>
      </View>
    );
  };
  return (
    <>
      <LinearGradientCard cardStyle={styles.modalContent}>
        <View style={styles.labelView}>
          <Text style={[fonts.reglar, styles.label]}>
            <Email height="29" width="29" />
          </Text>
          <Text
            style={[
              fonts.reglar,
              styles.label,
              {
                marginLeft: isWeb() ? '0.8%' : '2%',
                color: theme.text.primary,
              },
            ]}
          >
            Communication Preferences
          </Text>
        </View>
        <View style={descriptionViewStyles as any}>
          <Text
            style={[
              styles.description,
              theme2.fonts.condensedRegular,
              { color: theme.input.label },
            ]}
          >
            Configure communication settings for your firm
          </Text>
        </View>

        <View style={styles.checkBoxContainer}>
          <TouchableOpacity
            style={styles.checkBox}
            onPress={() => {
              setIsSandBox(!isSandBox);
              setIsSaveActive(true);
            }}
          >
            {isSandBox ? <CheckBoxGreen /> : <CheckBox />}
          </TouchableOpacity>
          <Text
            style={[
              styles.checkBoxText,
              theme2.fonts.condensedRegular,
              { color: theme.text.primary },
            ]}
          >
            Send automatic outward communications like payment links and
            reminders on new invoices
          </Text>
        </View>

        {isWebPlatform && <View>{renderButton()}</View>}
      </LinearGradientCard>
      {!isWebPlatform && renderButton()}
    </>
  );
};

const styles = EStyleSheet.create({
  saveViewWeb: {
    marginTop: 13,
  },
  modalContent: {
    marginLeft: 10,
    marginRight: 'auto',
    marginTop: isWebPlatform ? 20 : 30,
    padding: 20,
    width: '120%',
    height: '94%',
    borderRadius: 5,
    marginHorizontal: 10,
    position: 'relative',
    zIndex: 0,
  },
  inputContainerStyle: {
    borderColor: '#34353e',
    borderWidth: 1,
    height: 65,
    borderRadius: '6rem',
    paddingTop: '20rem',
    marginBottom: isWebPlatform ? 25 : 15,
    marginRight: 49,
    width: '363rem',
    zIndex: isWebPlatform ? -1 : 0,
  },
  textInputStyle: {
    fontSize: `${TEXT_INPUT_SIZE}rem`,
    paddingVertical: 0,
    paddingLeft: '15rem',
  },
  linearGradient: {
    width: '363rem',
    borderRadius: '5rem',
    marginTop: '41rem',
    marginBottom: '18rem',
    justifyContent: 'center',
    marginHorizontal: '30rem',
    alignSelf: 'center',
  },
  description: {
    lineHeight: 20,
    marginRight: 50,
    color: '#9295a5',
    textAlign: 'justify',
  },
  descriptionLink: {
    lineHeight: 20,
    marginRight: 50,
    textAlign: 'justify',
    color: '#6ed2ff',
    marginBottom: 26,
  },
  linearGradientSaveWeb: {
    width: 363,
    borderRadius: 6,
  },
  linearGradientSave: {
    width: 363,
    borderRadius: 6,
    marginTop: 'auto',
    marginBottom: 'auto',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  saveView: {
    marginTop: 'auto',
    height: 96,
    backgroundColor: '#21222b',
    bottom: 0,
    position: 'relative',
  },
  button: {
    width: '363rem',
    height: '56rem',
    borderRadius: '6rem',
    justifyContent: 'center',
  },
  placeholderTextstyle: {
    marginTop: isWebPlatform ? undefined : -4,
  },
  checkBoxContainer: {
    display: 'flex',
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: '10rem',
    marginTop: 13,
  },
  checkBox: {
    height: '25rem',
    width: '25rem',
    marginRight: '8rem',
  },
  checkBoxText: {
    color: '#ffffff',
    fontSize: '16rem',
    width: isWeb() ? '100%' : '90%',
    flexWrap: 'wrap',
  },
  labelView: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  label: {
    color: '#dee6e9',
    fontSize: isWeb() ? '23rem' : '16rem',
    marginTop: isWeb() ? '10rem' : '20rem',
    alignItems: 'center',
    justifyContent: 'center',
    fontWeight: 'bold',
  },
});
