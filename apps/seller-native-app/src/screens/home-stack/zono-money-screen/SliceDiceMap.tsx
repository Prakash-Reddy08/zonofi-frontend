import { colors } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import React from 'react';
import { Text, View } from 'react-native';

interface SliceDiceMapProps {}
export const SliceDiceMap: React.FC<SliceDiceMapProps> = () => {
  return (
    <View style={{ flex: 1 }}>
      <View style={{ backgroundColor: colors.fuzzyWuzzyRed.color, flex: 1 }}>
        <View>
          <Text>{Strings.DUE_AMNT}</Text>
        </View>
      </View>
    </View>
  );
};
