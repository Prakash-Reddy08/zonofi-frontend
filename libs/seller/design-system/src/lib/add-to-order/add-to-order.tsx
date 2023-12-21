import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useState } from 'react';
import { Pressable, Text, TouchableOpacity, View } from 'react-native';

interface AddToOrderProps {}

export const AddToOrder: React.FC<AddToOrderProps> = ({}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  const [quanity, setQuantity] = useState(0);
  return (
    <View>
      {quanity ? (
        <View>
          <Text>123</Text>
        </View>
      ) : (
        <Pressable
          onPress={() => {}}
          disabled={false}
          style={[{ padding: 10, alignItems: 'flex-end' }]}
        >
          <Text
            style={[
              theme.fontConfig.medium,
              {
                fontSize: 14,
                color: theme?.table.underline,
              },
            ]}
          >
            + Add
          </Text>
        </Pressable>
      )}
    </View>
  );
};
