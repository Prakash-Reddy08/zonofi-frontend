import React from 'react';
import { Text, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
import { Button, useTheme } from 'react-native-paper';
//todo
import { MaterialCommunityIcons } from '@expo/vector-icons';
const CreateNewThread = (props) => {
  const theme = useTheme();

  return (
    <View
      style={{
        margin: 'auto',
      }}
    >
      <Icon
        type="material-community"
        name="message-text-outline"
        size={54}
        color="#9295A5"
        style={{ alignSelf: 'center', marginBottom: -10 }}
      />
      <Text> </Text>
      <Text style={styles.textContainerEmptyThread}>
        You do not have any Threads
      </Text>
      <Text style={styles.textContainerEmptyThread}>
        To get started, Create new Threads
      </Text>
      <View style={styles.buttonContainerEmptyThread}>
        <Text
          style={{
            color: 'white',
            fontSize: 12,
            margin: 'auto',
          }}
        >
          + Create Thread
        </Text>
      </View>
    </View>
  );
};

const styles = EStyleSheet.create({
  textContainerEmptyThread: {
    width: 280,
    height: 24,
    color: '#9295a5',
    font: 'normal normal normal 20px/24px Fira Sans',
    opacity: 1,
    margin: 'auto',
    textAlign: 'center',
  },
  buttonContainerEmptyThread: {
    width: 173,
    height: 34,
    backgroundColor: '#34353E',
    borderRadius: 4,
    color: 'white',
    opacity: 1,
    textAlign: 'center',
    margin: 'auto',
    marginTop: 13,
  },
});

export default CreateNewThread;
