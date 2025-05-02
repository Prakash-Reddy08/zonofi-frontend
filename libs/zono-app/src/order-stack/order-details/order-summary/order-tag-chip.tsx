import { globalStyles } from '../../../styles';
import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Svg, { Path } from 'react-native-svg';

interface Props {
  tagName: string;
}

export const OrderTagChip: React.FC<Props> = ({ tagName }) => {
  return (
    <View style={styles.container}>
      <Svg width="80" height="18" viewBox="0 0 80 18">
        <Path
          d="
            M0,1 
            L9,9 
            L0,17 
            L60,17 
            Q74,17 74,9 
            Q74,1 60,1 
            Z
          "
          fill="white"
          stroke="#333"
          strokeWidth="1"
        />
      </Svg>
      <Text style={[globalStyles.ttHovesMedium10, styles.text]}>{tagName}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    position: 'relative',
    width: 80,
    height: 18,
    marginRight: 4,
    marginBottom: 4,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    position: 'absolute',
    color: '#333',
    fontSize: 10,
  },
});
