import React from 'react';
import { clearAppliedFilter, dispatch } from '@zonofi/seller-rtk-store';
import { ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import { Text, TouchableOpacity, View } from 'react-native';
import {
  heightPercentageToDP as hp,
  widthPercentageToDP as wp,
} from 'react-native-responsive-screen';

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
    <View style={{ flex: 1, justifyContent: 'center', alignItems: 'center' }}>
      <View
        style={{
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
      >
        <View>
          <img src={image} width={50} height={56} />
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
