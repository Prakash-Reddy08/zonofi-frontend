import React from 'react';
import {
  View,
  StatusBar,
  StyleSheet,
  Pressable,
  TextInput,
  TouchableOpacity,
} from 'react-native';
//todo
import { Entypo } from '@expo/vector-icons';
import { Appbar, useTheme } from 'react-native-paper';
import { useNavigation } from '@react-navigation/native';
import Icon from 'react-native-vector-icons/Ionicons';

const HeaderSearchNative = (props) => {
  const navigation = useNavigation();
  const { setText, text, user } = props;
  let userName = user ?? 'Unknown';
  const theme = useTheme();
  //@ts-ignore
  const { colors, fonts, fontSize } = theme;

  const { goBack = () => {} } = props;

  const inputSEarchForThread = () => {
    return (
      <View style={styles.inputView}>
        <TextInput
          value={text}
          onChangeText={setText}
          placeholder="Search"
          placeholderTextColor="#9295a5"
          autoFocus
          style={styles.inPutSearchThread}
        />
        <TouchableOpacity onPress={() => setText('')}>
          <Icon
            type="entypo"
            onPress={() => setText('')}
            name="cross"
            color="#9295a5"
            size={27}
            style={{
              position: 'relative',
            }}
          />
        </TouchableOpacity>
      </View>
    );
  };
  return (
    <View>
      <StatusBar
        backgroundColor="#020203"
        //@ts-ignore
        barStyle="#020203"
      />
      <Appbar.Header style={{ backgroundColor: '#020203', height: 75 }}>
        <Pressable onPress={goBack}>
          <Icon
            name="chevron-back"
            //@ts-ignore
            color={colors.white}
            size={32}
            style={{ alignItems: 'center', justifyContent: 'center' }}
          />
        </Pressable>

        {inputSEarchForThread()}
      </Appbar.Header>
    </View>
  );
};

const styles = StyleSheet.create({
  chatBox: {
    width: 106,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
  },
  imageStyle: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 20,
    marginLeft: 15,
    marginRight: -5,
  },
  searchIconView: {
    width: 32,
    height: 32,
    borderRadius: 6,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    marginLeft: 7,
  },

  searctTextInputView: {
    width: '100%',
    height: 34,
    borderWidth: 1,
    borderRadius: 6,
    fontSize: 12,
    paddingHorizontal: 11,
    paddingVertical: 11,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderColor: 'gray',
  },
  inputView: {
    borderWidth: 1,
    borderColor: '#34353e',
    height: 48,
    borderRadius: 6,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 15,
    position: 'relative',
    width: '88%',
    top: '2%',
  },
  inPutSearchThread: {
    color: 'white',
  },
});
export default HeaderSearchNative;
