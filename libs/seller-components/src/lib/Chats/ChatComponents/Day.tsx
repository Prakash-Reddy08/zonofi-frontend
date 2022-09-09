import React from 'react';
import { Text, View } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import moment from 'moment';
//Todo
import { utils } from 'react-native-gifted-chat';
import _ from 'lodash';
import { useTheme } from 'react-native-paper';
import { isWeb } from '@zonofi/seller-helpers';

const { isSameDay } = utils;

const Day = (props) => {
  const theme = useTheme() as any;
  const { fonts, fontSize } = theme;
  const {
    currentMessage,
    dateFormat,
    textStyle,
    previousMessage,
    nextMessage,
    inverted,
  } = props;
  const fontStyle = isWeb() ? fonts.regular : fonts.semiBold;
  let date =
    dateFormat !== 'today'
      ? moment(currentMessage.createdAt).format(dateFormat)
      : 'Today';
  const renderDay = () => {
    if (!_.isEmpty(currentMessage)) {
      if (
        !isSameDay(currentMessage, inverted ? previousMessage : nextMessage)
      ) {
        return (
          <View style={styles.container}>
            {/* {!isWeb() && <View style={styles.divider} />} */}
            <View>
              <Text style={[fontStyle, fontSize.p0, styles.textStyles]}>
                {date}
              </Text>
            </View>
            {/* <View style={styles.divider} /> */}
          </View>
        );
      }
    }

    return null;
  };
  return <View>{renderDay()}</View>;
};

export default Day;

const styles = EStyleSheet.create({
  container: {
    // marginVertical: '10rem',
    // marginHorizontal: isWeb() ? '20rem' : 0,
    // flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    backgroundColor: '#34353e',
    paddingHorizontal: '6rem',
    paddingVertical: '3rem',
    borderRadius: '4rem',
    marginVertical: '15rem',
  },
  divider: {
    backgroundColor: '#292933',
    flex: 1,
    height: 2,
    marginHorizontal: '10rem',
    alignItems: 'center',
    justifyContent: 'center',
  },
  textStyles: {
    color: '#fff',
    alignItems: 'center',
    alignSelf: 'center',
    justifyContent: 'center',
  },
});
