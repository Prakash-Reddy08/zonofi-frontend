import React from 'react';
import { View, TouchableOpacity } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCartSummary, useAppSelector } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { Text } from '../../common';
import { Strings } from '../../constants';

interface CustomerHeaderComponentProps {
  customerName: string;
}

export const CustomerHeaderComponent: React.FC<
  CustomerHeaderComponentProps
> = ({ customerName }) => {
  const insets = useSafeAreaInsets();
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;

  const onBackPress = () => {};

  const onCartPress = () => {};

  const onCallPress = () => {};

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
              { backgroundColor: colors['lightTheme'].grey75Opacity },
            ]}
          >
            <SVGS.PhoneBlack />
          </TouchableOpacity>
        </View>
      </View>

      {/* Customer Info */}
      <View
        style={[
          globalStyles.pR16,
          globalStyles.pL16,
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
          <Text
            style={[
              globalStyles.ttHovesDemiBold20,
              { color: colors['lightTheme'].black },
            ]}
          >
            {customerName}
          </Text>
        </View>
      </View>
    </View>
  );
};
