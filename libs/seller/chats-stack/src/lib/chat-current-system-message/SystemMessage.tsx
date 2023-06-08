import React, { useContext } from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { ThemeContext } from '@zonofi/shared';

export const SystemMessage = (props) => {
  const { currentMessage } = props;
  const currentTheme = useContext(ThemeContext);

  const { theme } = currentTheme;

  console.log('currentMessage4234234212142', currentMessage);
  return (
    <View style={[styles.systemMessageContainer, { backgroundColor: theme.enableEdit ? '#34353e' : '#DFE0E0'  }]}>
      <View style={{ flexDirection: 'row' }}>
        <Text
          style={{
            ...styles.systemMessageText,
            color: theme.enableEdit ? '#fff' : '#808285'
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
