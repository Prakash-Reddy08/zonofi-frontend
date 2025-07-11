import React, { ReactNode } from 'react';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { Text, View, Image } from 'react-native';
import { heightPercentageToDP as hp } from 'react-native-responsive-screen';

/* eslint-disable-next-line */
export interface EmptyViewProps {
  image?: string;
  header: string;
  subHeader?: string;
  action?: { text: string; function: () => void };
  icon?: ReactNode;
  headerStyle?: any;
  minHeight?: string;
  justifyContent?: string;
}

export const EmptyView: React.FC<EmptyViewProps> = ({
  image,
  header,
  subHeader,
  action,
  icon,
  headerStyle = {},
  minHeight = '83vh',
  justifyContent,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  return (
    <View
      // @ts-ignore
      style={{
        flex: 1,
        justifyContent: justifyContent ? 'flex-start' : 'center',
        alignItems: 'center',
        minHeight,
        ...(justifyContent ? { marginTop: 40 } : {}),
      }}
    >
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View>
          {icon ? (
            icon
          ) : (
            <Image
              resizeMode="contain"
              source={{ uri: image }}
              style={{
                width: 64,
                height: 56,
              }}
            />
          )}
        </View>
        <View
          style={{
            marginTop: hp(3),
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              ...theme.fontConfig.semiBold,
              color: theme.text.primary,
              fontSize: 16,
              marginBottom: 5,
              ...headerStyle,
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
                marginBottom: 5,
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
              marginTop: 6,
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
