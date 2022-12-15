import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';

export const SystemMessage = (props) => {
  const { currentMessage } = props;

  console.log('currentMessage4234234212142', currentMessage);
  return (
    <View style={styles.systemMessageContainer}>
      <View style={{ flexDirection: 'row' }}>
        <Text
          style={{
            ...styles.systemMessageText,
          }}
        >
          {currentMessage.text}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  systemMessageContainer: {
    backgroundColor: '#34353e',
    marginHorizontal: 25,
    alignSelf: 'center',
    minHeight: 22,
    borderRadius: 4,
    alignItems: 'center',
    justifyContent: 'center',
    marginBottom: '2%',
  },
  icon: {
    fontSize: 16,
    marginRight: 5,
    marginTop: 2,
  },
  systemMessageText: {
    fontSize: 12,
    color: '#fff',
    textAlign: 'center',
    fontFamily: Platform.select({
      ios: 'FiraSans-Regular',
      android: 'FiraSans-Regular',
      web: 'Fira Sans, sans-serif',
    }),
    alignItems: 'center',
    padding: 4,
    justifyContent: 'center',
  },
});
