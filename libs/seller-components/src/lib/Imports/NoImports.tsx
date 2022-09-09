import React from 'react';
import { Text, View, TouchableOpacity } from 'react-native';
//Todo
import { Ionicons, AntDesign } from '@expo/vector-icons';
import { useTheme } from 'react-native-paper';

export default () => {
  const theme = useTheme() as any;
  const { fonts, fontSize } = theme;

  return (
    <View style={{ alignItems: 'center', justifyContent: 'center', flex: 1 }}>
      <Ionicons
        name="download-outline"
        color="#9295a5"
        size={60}
        style={{
          alignSelf: 'center',
          justifyContent: 'center',
          marginBottom: 25,
        }}
      />
      <Text
        style={[
          fonts.regular,
          fontSize.h4,
          { color: '#9295a5', lineHeight: 25 },
        ]}
      >
        You do not have any files uploaded.
      </Text>
      <Text
        style={[
          fonts.regular,
          fontSize.h4,
          { color: '#9295a5', lineHeight: 25 },
        ]}
      >
        To get started, Import now.
      </Text>
    </View>
  );
};
