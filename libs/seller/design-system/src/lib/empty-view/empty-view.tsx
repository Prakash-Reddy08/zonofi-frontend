import React from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { Image, Text, View } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';
import { TextStyle } from 'react-native';

/* eslint-disable-next-line */
export interface EmptyViewProps {
  image?: string;
  header: string;
  subHeader?: string | JSX.Element;
  action?: { text: string; function: () => void };
  minHeight?: string;
  EmptyViewHeaderStyle?: TextStyle;
  EmptyViewContainerStyle?: React.CSSProperties;
}

export const EmptyView: React.FC<EmptyViewProps> = ({
  image,
  header,
  subHeader,
  action,
  minHeight,
  EmptyViewHeaderStyle,
  EmptyViewContainerStyle,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      // @ts-ignore
      style={{
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
        width: '100%',
        minHeight,
        ...EmptyViewContainerStyle,
      }}
    >
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        {image && (
          <View>
            <Image source={{ uri: image }} style={{ width: 56, height: 56 }} />
          </View>
        )}
        <View
          style={{
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              color: theme.text.primary,
              fontSize: 16,
              ...EmptyViewHeaderStyle,
            }}
          >
            {header}
          </Text>
          {subHeader && (
            <Text
              style={{
                ...theme.fontConfig.regular,
                color: theme.filter.text,
                fontSize: 12,
                textAlign: 'center',
              }}
            >
              {subHeader}
            </Text>
          )}
        </View>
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
    </View>
  );
};

export default EmptyView;
