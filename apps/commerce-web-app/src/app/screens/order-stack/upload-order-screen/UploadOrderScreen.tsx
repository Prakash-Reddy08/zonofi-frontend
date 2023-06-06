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
          <Text style={[textStyle, {fontFamily: theme.fontConfig.medium.fontFamily}]}>Upload Order</Text>
          <View style={[styles.headerProgressLine, { borderColor: theme.text.primary}]}></View>
          <Text style={[textStyle, {fontFamily: theme.fontConfig.medium.fontFamily}]}>Products Mapping</Text>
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
            <Text style={[textStyle,
              styles.title,
              {
                fontFamily: theme.fontConfig.bold.fontFamily,
              }
            ]}>{Strings.UPLOAD_ORDER}</Text>
            <Text style={[textStyle,{ 
                fontFamily: theme.fontConfig.light.fontFamily 
              }
            ]}>{Strings.UPLOAD_ORDER_DESC}</Text>
          </View>
          <View style={styles.contentSectionTwo}>
            <Text style={[textStyle, styles.orderFile, {
              fontFamily: theme.fontConfig.semiBold.fontFamily
            }]}>
              Order File
            </Text>
            <View style={[styles.fileBox]}>
              <Text style={[textStyle, {
              fontFamily: theme.fontConfig.semiBold.fontFamily
            }]}>
              Upload
            </Text>
            <Text style={[textStyle, {
              fontFamily: theme.fontConfig.italic.fontFamily
            }]}>
              {Strings.UPLOAD_ORDER_FILE_TYPES}
            </Text>
            </View>
          </View>
          <TouchableOpacity style={[styles.button,
          {
            backgroundColor: theme.header.secondary
          }
          ]} onPress={null}>
            <Text style={[ 
              {
                fontFamily: theme.fontConfig.bold.fontFamily,
                color: theme.button.primary
              }
            ]}>Continue</Text>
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
    width: '10%',
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerProgress: {
    flexDirection: 'row',
    width: '80%',
    alignItems: 'center',
    justifyContent: 'center',
  },
  headerProgressLine: {
    width: '8%',
    border: '1px solid black',
    marginHorizontal: '2%',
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
    alignSelf: 'center'
  },
  contentSectionOne: {
    // flex: 1,
    height: '30%',
  },
  title: {
    fontWeight: '800',
    fontSize: 30
  },
  contentSectionTwo: {
    flex: 1,
    textAlign: 'left'
  },
  orderFile: {
    marginBottom: '1%'
  },
  fileBox: {
    width: '100%',
    border: '2px dashed #010101',
    padding: '5%',
    textAlign: 'center'
  },
  button: {
    padding: 10,
    borderRadius: 6,
  },
});
