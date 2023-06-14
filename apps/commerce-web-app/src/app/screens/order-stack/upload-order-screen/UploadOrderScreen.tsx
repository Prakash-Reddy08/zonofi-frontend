import React, { useContext } from 'react';
import LinearGradient from 'react-native-linear-gradient';
import { ThemeContext, Strings } from '@zonofi/shared';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import { TouchableOpacity } from 'react-native';

export const UploadOrderScreen: React.FC = () => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  const textStyle = {
    color: theme.text.primary,
  };
  return (
    <LinearGradient
      colors={[theme.linearGradient.primary, theme.linearGradient.secondary]}
      style={{
        flex: 1,
      }}
    >
      <View
        style={[
          styles.headerContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <View style={styles.headerNavigation}>
          <Pressable onPress={null}>
            <Icon
              type="ionicon"
              name="chevron-back"
              color={textStyle.color}
              size={32}
              style={styles.backIconStyle}
            />
          </Pressable>
          <Text style={textStyle}>Create Order</Text>
        </View>
        <View style={styles.headerProgress}>
          <Text
            style={[
              textStyle,
              { fontFamily: theme.fontConfig.medium.fontFamily },
            ]}
          >
            Upload Order
          </Text>
          <View style={[styles.headerProgressLine]}></View>
          <Text
            style={[
              styles.nextStep,
              { fontFamily: theme.fontConfig.light.fontFamily },
            ]}
          >
            Products Mapping
          </Text>
        </View>
      </View>
      <View
        style={[
          styles.contentContainer,
          {
            backgroundColor: theme.dropDown.background,
          },
        ]}
      >
        <View style={styles.contentMain}>
          <View style={styles.contentSectionOne}>
            <Text
              style={[
                textStyle,
                styles.title,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              {Strings.UPLOAD_ORDER}
            </Text>
            <Text
              style={[
                textStyle,
                {
                  fontFamily: theme.fontConfig.light.fontFamily,
                },
              ]}
            >
              {Strings.UPLOAD_ORDER_DESC}
            </Text>
          </View>
          <View style={styles.contentSectionTwo}>
            <View
              style={[
                styles.fileBox,
                { backgroundColor: theme.dropDown.primary },
              ]}
            >
              {' '}
              <Icon
                type="feather"
                name="upload"
                color={textStyle.color}
                size={24}
                style={styles.uploadIcon}
              />
              <Text
                style={[
                  textStyle,
                  {
                    fontFamily: theme.fontConfig.regular.fontFamily,
                  },
                ]}
              >
                Upload Order File
              </Text>
              <Text
                style={[
                  styles.fileTypes,
                  {
                    fontFamily: theme.fontConfig.italic.fontFamily,
                  },
                ]}
              >
                {Strings.UPLOAD_ORDER_FILE_TYPES}
              </Text>
            </View>
          </View>
          <TouchableOpacity style={[styles.button]} onPress={null}>
            <Text
              style={[
                styles.buttonText,
                {
                  fontFamily: theme.fontConfig.bold.fontFamily,
                },
              ]}
            >
              Continue
            </Text>
          </TouchableOpacity>
        </View>
      </View>
    </LinearGradient>
  );
};

const styles = StyleSheet.create({
  headerContainer: {
    margin: 10,
    paddingHorizontal: '1%',
    paddingVertical: '1%',
    borderRadius: 6,
    flexDirection: 'row',
  },
  backIconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerNavigation: {
    width: '15%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerProgress: {
    flexDirection: 'row',
    width: '70%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerProgressLine: {
    width: '5%',
    border: '1px solid #9295A5',
    marginHorizontal: '1%',
  },
  contentContainer: {
    margin: 10,
    marginTop: 0,
    padding: '3%',
    borderRadius: 6,
    flex: 1,
    textAlign: 'center',
  },
  contentMain: {
    width: '40%',
    height: '100%',
    alignSelf: 'center',
  },
  contentSectionOne: {
    // flex: 1,
    height: '30%',
  },
  title: {
    fontWeight: '800',
    fontSize: 30,
  },
  contentSectionTwo: {
    flex: 1,
    textAlign: 'left',
  },
  fileBox: {
    width: '100%',
    height: '50%',
    border: '2px dashed #D5DBE8',
    padding: '5%',
    textAlign: 'center',
    justifyContent: 'center',
    cursor: 'pointer'
  },
  button: {
    padding: 10,
    borderRadius: 6,
    backgroundColor: '#DFE0E0',
  },
  nextStep: {
    color: '#9295A5',
  },
  fileTypes: {
    color: '#9295A5',
  },
  buttonText: {
    color: '#808285',
  },
  uploadIcon: {
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '1%'
  }
});
