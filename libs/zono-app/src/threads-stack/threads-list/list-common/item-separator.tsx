import { globalStyles } from '../../../styles';
import React from 'react';
import { Divider } from 'react-native-paper';

export const ItemSeparator: React.FC = () => {
  return <Divider style={[globalStyles.divider, globalStyles.mL60]} />;
};
