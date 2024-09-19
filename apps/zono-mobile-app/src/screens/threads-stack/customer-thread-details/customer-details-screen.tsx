import { SafeAreaView, TouchableOpacity, View } from 'react-native';
import { ThreadsStackNavProps } from '../../../navigation';
import {
  SVGS,
  Strings,
  TopHeader,
  colors,
  globalStyles,
  Text,
  CartCountButton,
} from '@zonofi/zono-app';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { getCartSummary, useAppSelector } from '@zonofi/seller-rtk-store';
import { StatusBar } from 'react-native';

export const CustomerDetailsScreen: React.FC<
  ThreadsStackNavProps<'CustomerDetailsScreen'>
> = ({ navigation }) => {
  const insets = useSafeAreaInsets();
  const cartCount = useAppSelector(getCartSummary)?.totalSKUCount;

  return (
    <>
      <StatusBar backgroundColor={colors['lightTheme'].grayishblue} />
      <SafeAreaView
        style={[
          globalStyles.flex1,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      >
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
          <TouchableOpacity activeOpacity={0.7} onPress={() => {}}>
            <SVGS.BackIcon />
          </TouchableOpacity>

          <Text
            style={[
              globalStyles.ttHovesDemiBold16,
              globalStyles.pL24,
              { color: colors['lightTheme'].richBlack },
            ]}
          >
            {'Customer Profile'}
          </Text>

          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity activeOpacity={0.7} style={[globalStyles.mR12]}>
              <SVGS.DarkBlueCartIcon />
              {cartCount > 0 && (
                <View
                  style={[
                    globalStyles.borderRd100,
                    globalStyles.alCentJcCenter,
                    {
                      width: 16,
                      height: 16,
                      position: 'absolute',
                      left: 15,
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
                      {
                        color: colors['lightTheme'].white,
                      },
                    ]}
                  >
                    {cartCount}
                  </Text>
                </View>
              )}
            </TouchableOpacity>

            <TouchableOpacity
              activeOpacity={0.7}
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
              { backgroundColor: colors['lightTheme'].white },
            ]}
          ></View>
        </View>
      </SafeAreaView>
    </>
  );
};
