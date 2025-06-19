import { ACTUAL_HEIGHT } from '../../../constants';
import { colors, globalStyles } from '../../../styles';
import React from 'react';
import { View, ActivityIndicator } from 'react-native';

interface FooterLoaderProps {
  isLoading?: boolean;
}

export const FooterLoader: React.FC<FooterLoaderProps> = ({
  isLoading = false,
}) => {
  return isLoading ? (
    <View
      style={[{ height: ACTUAL_HEIGHT * 0.1 }, globalStyles.alCentJcCenter]}
    >
      <ActivityIndicator size={'small'} color={colors['lightTheme'].black} />
    </View>
  ) : null;
};
