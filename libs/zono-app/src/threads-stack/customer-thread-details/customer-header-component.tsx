import React from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Avatar, Divider, Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { formatAddress } from '../../helpers';
import { CartCountButton } from '../../cart-stack';
import { useChannelDetails } from '../useChannelDetails';
import { CustomerActionsInfoScroll } from './customer-actions-info-component';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { isIos } from '@zonofi/common';
import { Strings } from '../../locales';

interface CustomerHeaderComponentInterface {
  isShowLoader: boolean;
}

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const CustomerHeaderComponent: React.FC<
  CustomerHeaderComponentInterface
> = ({ isShowLoader }) => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const { channel } = useChannelDetails();

  const { customerInfo, channelName } = channel || {};

  // Safely parse address with fallback
  const address = customerInfo?.physicalAddress;

  const formattedPhone = React.useMemo(() => {
    if (!customerInfo?.telephone) return '';
    try {
      const cleanedPhone = customerInfo.telephone.replace(/\D/g, '');
      const phoneDigits = cleanedPhone.slice(-10);
      return phoneDigits.length === 10 ? `+91 ${phoneDigits}` : '';
    } catch {
      return '';
    }
  }, [customerInfo?.telephone]);

  const addressText = React.useMemo(() => {
    try {
      if (!address) return '';
      const hasAddress = address.address1 || address.address2;
      return hasAddress ? formatAddress(address) : '';
    } catch {
      return '';
    }
  }, [address]);

  const infoText = React.useMemo(() => {
    const parts = [];
    if (formattedPhone) parts.push(formattedPhone);
    if (formattedPhone && addressText) parts.push(Strings.DOT_SEPERATOR_M);
    if (addressText) parts.push(addressText);
    return parts.join(' ');
  }, [formattedPhone, addressText]);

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
    if (!formattedPhone) return;
    const telUrl = `tel:${formattedPhone.replace(/\s/g, '')}`;
    Linking.canOpenURL(telUrl)
      .then((supported) => supported && Linking.openURL(telUrl))
      .catch(() => {});
  };

  return (
    <View>
      {/* Header */}
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          globalStyles.pL10,
          globalStyles.pR16,
          isIos() ? globalStyles.pT6 : globalStyles.pT12,
          globalStyles.pB16,
          {
            marginTop: isIos() ? 0 : insets.top,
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
            globalStyles.mL45,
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
            disabled={!formattedPhone}
            style={[
              globalStyles.WH32,
              globalStyles.borderRd100,
              globalStyles.alCentJcCenter,
              globalStyles.mL10,
              {
                backgroundColor: formattedPhone
                  ? colors['lightTheme'].midGrey
                  : colors['lightTheme'].chineseWhite,
                opacity: formattedPhone ? 1 : 0.5,
              },
            ]}
            hitSlop={globalStyles.hitSlopStyle}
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
            globalStyles.shadowEffect,
            { backgroundColor: colors['lightTheme'].white },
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
                numberOfLines={1}
                ellipsizeMode="tail"
              >
                {customerInfo?.companyName ?? channelName}
              </Text>
              {isShowLoader ? (
                <ShimmerView
                  visible={false}
                  height={ACTUAL_HEIGHT * 0.02}
                  width={ACTUAL_WIDTH * 0.3}
                  shimmerStyle={[globalStyles.mT6, globalStyles.borderRd6]}
                />
              ) : infoText ? (
                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    globalStyles.mT6,
                    { color: colors['lightTheme'].black },
                  ]}
                  numberOfLines={2}
                  ellipsizeMode="tail"
                >
                  {infoText}
                </Text>
              ) : (
                <></>
              )}
            </View>

            <Avatar
              size={40}
              title={customerInfo?.companyName ?? channelName}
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
