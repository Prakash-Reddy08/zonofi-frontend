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
  clearSearch?: boolean;
}

export const EmptyView: React.FC<EmptyViewProps> = ({
  image,
  header,
  subHeader,
  clearSearch = false,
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
        minHeight: '78vh',
        width: '100%',
      }}
    >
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
            marginTop: 11,
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
        >
          <Text
            style={{
              fontFamily: theme.fontConfig.semiBold.fontFamily,
              color: theme.text.primary,
              fontSize: 16,
            }}
          >
            {header}
          </Text>
          <Text
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              color: theme.filter.text,
              fontSize: 12,
            }}
          >
            {subHeader}
          </Text>
          {clearSearch && (
            <Text
              style={{
                fontFamily: theme.fontConfig.regular.fontFamily,
                color: theme.filter.text,
                fontSize: 12,
              }}
            >
              clear search
            </Text>
          )}
        </View>
      </View>
    </View>
  );
};

export default EmptyView;
