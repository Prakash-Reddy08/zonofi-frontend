import React, { useContext } from 'react';
import { Linking, View, Platform, Dimensions } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import ParsedText from 'react-native-parsed-text';
import Communications from 'react-native-communications';
import { ThemeContext } from '@zonofi/shared';

const width = Dimensions.get('window').width;
const WWW_URL_PATTERN = /^www\./i;

const MessageText = (props) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;
  // shouldComponentUpdate(nextProps) {
  //   if (this.initialText !== nextProps.currentMessage.text) {
  //     this.initialText = nextProps.currentMessage.text;
  //     return true;
  //   }
  //   return false;
  // }

  const onUrlPress = (url) => {
    if (WWW_URL_PATTERN.test(url)) {
      //@ts-ignore
      this.onUrlPress(`http://${url}`);
    } else {
      Linking.canOpenURL(url).then((supported) => {
        if (!supported) {
          // eslint-disable-next-line
          console.error('No handler for URL:', url);
        } else {
          Linking.openURL(url);
        }
      });
    }
  };

  const onPhonePress = (phone) => {
    Communications.phonecall(phone, true);
    // const options = ['Call', 'Text', 'Cancel'];
    // const cancelButtonIndex = options.length - 1;
    // this.context.actionSheet().showActionSheetWithOptions(
    //   {
    //     options,
    //     cancelButtonIndex,
    //   },
    //   (buttonIndex) => {
    //     switch (buttonIndex) {
    //       case 0:
    //         Communications.phonecall(phone, true);
    //         break;
    //       case 1:
    //         Communications.text(phone);
    //         break;
    //       default:
    //         break;
    //     }
    //   },
    // );
  };

  const onEmailPress = (email) => {
    Communications.email([email], null, null, null, null);
  };

  const linkStyle = EStyleSheet.flatten([styles.left.link, props.linkStyle]);
  return (
    <View style={[styles.left.container, props.containerStyle]}>
      <ParsedText
        style={[styles.left.text, props.textStyle, props.customTextStyle, {color: theme.text.primary}]}
        parse={[
          // ...this.props.parsePatterns(linkStyle),
          { type: 'url', style: linkStyle, onPress: onUrlPress },
          { type: 'phone', style: linkStyle, onPress: onPhonePress },
          { type: 'email', style: linkStyle, onPress: onEmailPress },
        ]}
        childrenProps={{ ...props.textProps }}
      >
        {props.currentMessage.text}
      </ParsedText>
    </View>
  );
};

const textStyle = {
  fontSize: '14rem',
  lineHeight: '20rem',
  marginTop: '5rem',
  marginBottom: '5rem',
  marginLeft: '10rem',
  marginRight: '10rem',
};

const styles = {
  left: EStyleSheet.create({
    container: {
      // paddingTop: '-3rem',
      // flexWrap: 'wrap',

      // width: Platform.select({
      //   web: width / 2,
      //   android: '300rem'
      // }),
      flex: 0.8,
      paddingLeft: '4rem',
    },
    text: {
      // fontFamily: 'FiraSans-Regular',
      color: '#fff',
      ...textStyle,
    },
    link: {
      fontFamily: 'FiraSans-Regular',
      color: '#34B7F1',
      textDecorationLine: 'underline',
    },
  }),
  right: EStyleSheet.create({
    container: {},
    text: {
      fontFamily: 'FiraSans-Regular',
      color: '#000',
      ...textStyle,
    },
    link: {
      fontFamily: 'FiraSans-Regular',
      color: '#34B7F1',
      textDecorationLine: 'underline',
    },
  }),
};

export default MessageText;
