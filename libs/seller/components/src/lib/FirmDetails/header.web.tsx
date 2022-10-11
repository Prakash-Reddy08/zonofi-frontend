import React from 'react';
import { Text, Pressable, View, TouchableOpacity } from 'react-native';
import EStyleSheet from 'react-native-extended-stylesheet';
import { useTheme } from 'react-native-paper';
import Icon from 'react-native-easy-icon';

export default (props) => {
  const { goBack = () => {} } = props;
  const theme = useTheme() as any;

  return (
    <View style={styles.wrapper}>
      <Pressable onPress={goBack} style={styles.backIconView}>
        <Icon
          type="ionicon"
          name="chevron-back"
          color={'white'}
          size={32}
          style={{
            alignItems: 'center',
            justifyContent: 'center',
            marginLeft: 8,
          }}
        />
      </Pressable>
      <View style={styles.textView}>
        <Text
          style={[
            {
              color: 'white',
              fontSize: 26,
            },
            theme.fonts.regular,
          ]}
        >
          {' '}
          Firm Details{' '}
        </Text>
      </View>
      <TouchableOpacity style={styles.crossIconView} onPress={goBack}>
        <Icon
          type="entypo"
          style={{ marginLeft: 'auto' }}
          name="circle-with-cross"
          color={'#34353e'}
          size={30}
        />
      </TouchableOpacity>
    </View>
  );
};

const styles = EStyleSheet.create({
  iconStyle: {
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '32rem',
  },
  wrapper: {
    flexDirection: 'row',
    // flex: 1,
    // flexStretch: '1',
    width: '100%',
  },
  backIconView: {
    marginLeft: 25,
    marginTop: 25,
    marginRight: 'auto',
  },
  textView: {
    marginTop: 25,
  },
  crossIconView: {
    // width: '52rem',
    // height: '52rem',
    borderRadius: '26rem',
    alignItems: 'center',
    justifyContent: 'center',
    // position: 'absolute',
    // right: '15rem',
    zIndex: 9999,
    marginLeft: 'auto',
    marginRight: 25,
    marginTop: 25,
  },
});
