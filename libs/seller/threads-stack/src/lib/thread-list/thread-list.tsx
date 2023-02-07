import { isWeb } from '@zonofi/shared';
import React, { useState } from 'react';
import { StyleSheet, Text, TextInput, View } from 'react-native';
import Icon from 'react-native-easy-icon';

const ThreadContainer = (props) => {
  const [threadSearch, setThreadSearch] = useState('');


  const handleKeyDown = (e) => {
    if (e.nativeEvent.key === 'Enter') {
      setThreadSearch(threadSearch);
    }
  };

  const headerSearchForWeb = () => {
    if (isWeb()) {
      return (
        <>
          <View style={styles.inputView}>
            <TextInput
              style={[
                true
                  ? styles.textINputWithThread
                  : styles.textINputWithoutThread,
              ]}
              onChangeText={setThreadSearch}
              value={threadSearch}
              placeholder={'Search'}
              placeholderTextColor="#9295a5"
              onKeyPress={handleKeyDown}

            />
            {!threadSearch ? (
              <Icon
                type="entypo"
                onPress={() => handleKeyDown}
                name="magnifying-glass"
                color="#9295a5"
                size={19}
                style={[
                  true
                    ? styles.threadSearchIconWithThreadPresent
                    : styles.threadSearchIconNoThreadPresent,
                ]}
              />
            ) : (
              <Icon
                type="entypo"
                onPress={() => setThreadSearch('')}
                name="cross"
                color="#9295a5"
                size={19}
                style={[
                  true
                    ? styles.threadSearchIconWithThreadPresent
                    : styles.threadSearchIconNoThreadPresent,
                ]}
              />
            )}
          </View>
          <Text></Text>
        </>
      );
    }
  };
  return (
    <View style={{ flex: 1 }}>
      <View>{headerSearchForWeb()}</View>
      
      
    </View>
  );
};

const styles = StyleSheet.create({
  loader: {
    width: 50,
    height: 50,
    borderRadius: 25,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginBottom: 100,
    marginTop: -34,
  },

  threadSearchIconWithThreadPresent: {
    backgroundColor: 'transparent',
    position: 'absolute',
    right: 19,
    top: 7.5,
  },

  threadSearchIconNoThreadPresent: {
    backgroundColor: 'transparent',
    marginLeft: -33,
    marginTop: 7,
  },
  threadHeaderWeb: {
    color: '#ffffff',
    fontWeight: 400,
    position: 'relative',
    height: 24,
    // fontWeight: 'bold',
    font: 'normal normal 600 20px/25px Fira Sans',
    top: 20,
    justifyContent: 'center',
    alignContent: 'center',
    alignSelf: 'center',
  },
  inputView: {
    flexDirection: 'row',
    top: 30,
    justifyContent: 'center',
  },
  mainContainerThread: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  selectedThreadShow: {
    backgroundColor: '#64C280',
    width: 3,
    height: 49,
    marginTop: 2,
    position: 'relative',
  },
  textINputWithThread: {
    color: 'white',
    // border: '2px solid rgb(52, 53, 62)',
    justifyContent: 'center',
    border: '1px solid #34353E',
    borderRadius: 6,
    height: '35px',
    width: '92%',
    padding: 10,
  },
  textINputWithoutThread: {
    color: 'white',
    border: '2px solid rgb(52, 53, 62)',
    justifyContent: 'center',
    //Todo
    // border: '1px solid #34353E',
    borderRadius: 6,
    height: '35px',
    width: '43.4%',
    padding: 12,
  },
  viewSwitcher: {
    display: 'flex',
    justifyContent: 'space-around',
    width: '100%',
    height: '8%',
    backgroundColor: '#2D2F39',
    flexDirection: 'row',
    alignItems: 'center',
    marginLeft: 'auto',
  },
  viewSwitcherIcon: {
    borderRadius: 6,
    width: '50%',
    height: 30,
    justifyContent: 'center',
    alignItems: 'center',
    color: '#FFFFFF',
  },
});
export default ThreadContainer;
