import { getConfigValue } from '@zonofi/common';
import React, { useEffect } from 'react';
import { View, Text, Button, StyleSheet, Linking } from 'react-native';
import { BackHandler } from 'react-native';

export const CallScreen: React.FC = () => {
  const deepLink = getConfigValue('DEEP_LINK');
  useEffect(() => {
    const backHandler = BackHandler.addEventListener(
      'hardwareBackPress',
      () => true
    );
    return () => backHandler.remove();
  }, []);

  const handleAccept = () => {
    // Navigate to main screen or perform call connect
    console.log('Call accepted');
    Linking.openURL(`${deepLink}://open`);
    BackHandler.exitApp();
  };

  const handleDecline = () => {
    console.log('Call declined');
    BackHandler.exitApp(); // Closes the app
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Incoming Call</Text>
      <View style={styles.buttons}>
        <Button title="Accept" onPress={handleAccept} />
        <Button title="Decline" onPress={handleDecline} color="red" />
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },
  title: { fontSize: 24, color: '#fff', marginBottom: 20 },
  buttons: { flexDirection: 'row', gap: 20 },
});
