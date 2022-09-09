import React from 'react';
import { Text, View } from 'react-native';
//todo
import EStyleSheet from 'react-native-extended-stylesheet';
//Todo
import { MaterialCommunityIcons } from '@expo/vector-icons';
import { isWeb } from '@zonofi/seller-helpers';
const CreateNewThread = (props) => {
  return (
    <View style={isWeb() && { marginTop: '13%' }}>
      <MaterialCommunityIcons
        name="message-text-outline"
        size={54}
        color="#9295A5"
        style={{ alignSelf: 'center', marginBottom: -10 }}
      />
      <Text> </Text>
      <Text style={styles.textContainer}>You do not have any Threads</Text>
      <Text style={styles.textContainer}>
        You can search for a team member and
      </Text>
      <Text style={styles.textContainer}>start a thread to get started.</Text>
    </View>
  );
};

const styles = EStyleSheet.create({
  textContainer: {
    height: 24,
    color: '#9295a5',
    fontSize: 16,
    opacity: 1,
    margin: 'auto',
    textAlign: 'center',
  },
});

export default CreateNewThread;
