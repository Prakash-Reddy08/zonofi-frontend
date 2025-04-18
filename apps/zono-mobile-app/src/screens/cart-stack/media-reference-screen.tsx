import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import {
  CartStackNavProps,
  ScreenWrapper,
  colors,
  Text,
  globalStyles,
  SVGS,
} from '@zonofi/zono-app';
import {
  ChannelDetails,
  getCurrentChannel,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

export const MediaReferenceScreen: React.FC<
  CartStackNavProps<'MediaReferenceScreen'>
> = ({ navigation, route }) => {
  const { channelName } = useAppSelector(getCurrentChannel) as ChannelDetails;
  const insets = useSafeAreaInsets();

  const handleGoBack = () => navigation.goBack();

  return (
    <ScreenWrapper
      containerStyle={[
        globalStyles.justifyContentSpcbtwn,
        {
          backgroundColor: colors['lightTheme'].cloudedPearl,
          marginTop: insets.top,
        },
      ]}
    >
      <View
        style={[
          globalStyles.p16,
          globalStyles.flexRowAlCenter,
          globalStyles.bottomBorderR16,
          { backgroundColor: colors['lightTheme'].white },
        ]}
      >
        <TouchableOpacity
          activeOpacity={0.7}
          onPress={handleGoBack}
          hitSlop={globalStyles.hitSlopStyle}
        >
          <SVGS.BackIcon />
        </TouchableOpacity>
        <View style={[globalStyles.mL16]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              { color: colors['lightTheme'].black },
            ]}
          >
            {'References'}
          </Text>
          <Text
            style={[
              globalStyles.ttHovesRegular14,
              { color: colors['lightTheme'].dimGray },
            ]}
          >
            {channelName}
          </Text>
        </View>
      </View>

      <View
        style={[
          globalStyles.p16,
          globalStyles.borderRdTop16,
          {
            backgroundColor: colors['lightTheme'].white,
            borderWidth: 1,
            borderColor: colors['lightTheme'].mistGray,
          },
        ]}
      ></View>
    </ScreenWrapper>
  );
};
