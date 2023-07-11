import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { Text, View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface EmptyViewProps {
  image: string;
  header: string;
  subHeader: string;
  action?: { text: string; function: () => void };
}

export const EmptyView: React.FC<EmptyViewProps> = ({
  image,
  header,
  subHeader,
  action,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      style={{
        width: '100%',
        height: '100%',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <View style={{ width: '100%', height: '10%', paddingBottom: 15 }}>
        <Image
          source={{ uri: image }}
          style={{ resizeMode: 'contain', width: '100%', height: '100%' }}
        />
      </View>

      <Text
        style={{
          ...theme.fontConfig.semiBold,
          color: theme.text.primary,
          fontSize: 16,
        }}
      >
        {header}
      </Text>
      <Text
        style={{
          ...theme.fontConfig.regular,
          color: theme.filter.text,
          fontSize: 12,
        }}
      >
        {subHeader}
      </Text>
      {action && (
        <Text
          style={{
            ...theme.fontConfig.bold,
            color: theme.filter.highlight,
            fontSize: 12,
          }}
          onPress={action.function}
        >
          {action.text}
        </Text>
      )}
    </View>
  );
};

export default EmptyView;
