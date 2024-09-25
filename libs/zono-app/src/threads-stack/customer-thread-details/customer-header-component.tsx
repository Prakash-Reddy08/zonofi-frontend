import React from 'react';
import { View, TouchableOpacity, Linking } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import {
  getCartSummary,
  getCurrentChannel,
  store,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Divider, Text } from '../../common';
import { Strings, ZONOAPPROUTES } from '../../constants';
import { useNavigation } from '@react-navigation/native';
import { formatAddress } from '../../helpers';

export const CustomerHeaderComponent: React.FC = () => {
  const navigation = useNavigation();
  const insets = useSafeAreaInsets();
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;
  const channel = getCurrentChannel(store.getState());
  const { customerName, phoneNumber, customerInfo } = channel || {};
  const address = JSON.parse(customerInfo?.physicalAddress);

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
    Linking.openURL(`tel:${`+91 ${phoneNumber.slice(3)}` || ''}`);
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
          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCartPress}
            style={[globalStyles.mR12]}
          >
            <SVGS.DarkBlueCartIcon />
            {cartCount > 0 && (
              <View
                style={[
                  globalStyles.borderRd100,
                  globalStyles.alCentJcCenter,
                  globalStyles.posAbsolute,
                  globalStyles.posLeft15,
                  {
                    width: 16,
                    height: 16,
                    top: -4,
                    flexWrap: 'nowrap',
                  },
                  { backgroundColor: colors['lightTheme'].cherryRed },
                ]}
              >
                <Text
                  style={[
                    globalStyles.textAlignCenter,
                    globalStyles.ttHovesMedium10,
                    { color: colors['lightTheme'].white },
                  ]}
                >
                  {cartCount}
                </Text>
              </View>
            )}
          </TouchableOpacity>

          <TouchableOpacity
            activeOpacity={0.7}
            onPress={onCallPress}
            style={[
              globalStyles.WH32,
              globalStyles.borderRd100,
              globalStyles.alCentJcCenter,
              { backgroundColor: '#ccced2' },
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
            globalStyles.p16,
            globalStyles.borderRd20,
            { backgroundColor: colors['lightTheme'].white, elevation: 3 },
          ]}
        >
          <View style={[globalStyles.mB16]}>
            <Text
              style={[
                globalStyles.ttHovesDemiBold20,
                { color: colors['lightTheme'].black },
              ]}
            >
              {customerName}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesRegular14,
                globalStyles.mT6,
                { color: colors['lightTheme'].black },
              ]}
            >
              {`+91 ${phoneNumber.slice(3)}`}{' '}
              {address?.address1 || address?.address2
                ? `${Strings.DOT_SEPERATOR_M} ${formatAddress(address)}`
                : ''}
            </Text>
          </View>
          <Divider
            style={{ backgroundColor: colors['lightTheme'].paleIvory }}
          />
        </View>
      </View>
    </View>
  );
};
