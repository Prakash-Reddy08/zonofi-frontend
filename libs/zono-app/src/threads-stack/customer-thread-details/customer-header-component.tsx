import React from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Avatar, Divider, Text } from '../../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { formatAddress } from '../../helpers';
import { CartCountButton } from '../../cart-stack';
import { useChannelDetails } from '../useChannelDetails';
import { CustomerActionsInfoScroll } from './customer-actions-info-component';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

interface CustomerHeaderComponentInterface {
  isShowLoader: boolean;
}
export const CustomerHeaderComponent: React.FC<
  CustomerHeaderComponentInterface
> = ({ isShowLoader }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { channel } = useChannelDetails();

  const { customerName, customerInfo } = channel || {};
  const address = JSON.parse(customerInfo?.physicalAddress || '{}');

  const onBackPress = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onCartPress = () => {
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.CART_STACK, {
      screen: ZONOAPPROUTES.CART_SCREEN,
    });
  };

  const onCallPress = () => {
    Linking.openURL(`tel:${`+91 ${customerInfo?.phone?.slice(3)}` || ''}`);
  };

  return (
    <View>
      {/* Header */}
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pL10,
          globalStyles.pR16,
          globalStyles.pV16,
          {
            marginTop: insets.top,
            backgroundColor: colors['lightTheme'].grayishblue,
          },
        ]}
      >
        <TouchableOpacity activeOpacity={0.7} onPress={onBackPress}>
          <SVGS.BackIcon />
        </TouchableOpacity>

        <Text
          style={[
            globalStyles.ttHovesDemiBold16,
            globalStyles.pL24,
            { color: colors['lightTheme'].richBlack },
          ]}
        >
          {Strings.CUSTOMER_PROFILE}
        </Text>

        <View style={[globalStyles.flexRowAlCenter]}>
          <CartCountButton onCartPress={onCartPress} />
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCallPress}
            style={[
              globalStyles.WH32,
              globalStyles.borderRd100,
              globalStyles.alCentJcCenter,
              globalStyles.mL10,
              { backgroundColor: '#B3B9C4' },
            ]}
          >
            <SVGS.PhoneBlack />
          </TouchableOpacity>
        </View>
      </View>

      {/* Customer Info */}
      <View
        style={[
          globalStyles.pH16,
          globalStyles.pB16,
          globalStyles.borderRdBottom16,
          { backgroundColor: colors['lightTheme'].grayishblue },
        ]}
      >
        <View
          style={[
            globalStyles.pH16,
            globalStyles.pT16,
            globalStyles.borderRd20,
            { backgroundColor: colors['lightTheme'].white, elevation: 3 },
          ]}
        >
          <View
            style={[globalStyles.mB16, globalStyles.flexRowAlCenterJcSpaceBetn]}
          >
            <View style={{ maxWidth: ACTUAL_WIDTH * 0.7 }}>
              <Text
                style={[
                  globalStyles.ttHovesDemiBold20,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {customerName}
              </Text>
              <ShimmerView
                visible={!isShowLoader}
                height={ACTUAL_HEIGHT * 0.02}
                width={ACTUAL_WIDTH * 0.3}
                shimmerStyle={[globalStyles.mT6, globalStyles.borderRd6]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    globalStyles.mT6,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {customerInfo?.phone && `+91 ${customerInfo.phone.slice(3)}`}
                  {customerInfo?.phone &&
                    address?.address1 &&
                    ` ${Strings.DOT_SEPERATOR_M} `}
                  {address?.address1 || address?.address2
                    ? formatAddress(address)
                    : ''}
                </Text>
              </ShimmerView>
            </View>

            <Avatar
              size={40}
              title={customerName}
              styles={{ marginHorizontal: 0 }}
            />
          </View>
          <Divider
            style={{ backgroundColor: colors['lightTheme'].paleIvory }}
          />

          {/* Bottom info */}
          <CustomerActionsInfoScroll />
        </View>
      </View>
    </View>
  );
};
