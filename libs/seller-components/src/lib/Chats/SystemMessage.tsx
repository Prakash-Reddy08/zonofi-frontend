import { useTheme } from '@react-navigation/native';
import React from 'react';
import { View, Text } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';

export const SystemMessage = (props) => {
  const { currentMessage } = props;
  const theme = useTheme();
  const { colors } = theme;
  console.log('currentMessage4234234212142', currentMessage);
  return (
    <View style={styles.systemMessageContainer}>
      <View style={{ flexDirection: 'row' }}>
        {/* <Icon name="infocirlce" type="antdesign" iconStyle={styles.icon} /> */}
        <Text
          style={{
            ...styles.systemMessageText,
            //@ts-ignore
            color: colors.blue,
          }}
        >
          {currentMessage.text}
        </Text>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  systemMessageContainer: {
    alignSelf: 'center',
    marginHorizontal: '25rem',
    // width: '70%',
    // borderRadius: '6rem',
    // padding: '8rem',
    // minHeight: '40rem',
    // height: 'auto',
    // borderWidth: '1rem',
    // borderColor: '#eee',
    // marginTop: '4rem',
    // elevation: 1,
  },
  icon: {
    fontSize: '16rem',
    marginRight: '5rem',
    marginTop: '2rem',
  },
  systemMessageText: {
    fontSize: '14rem',
    fontFamily: 'FiraSans-Regular',
    textAlign: 'center',
  },
});
