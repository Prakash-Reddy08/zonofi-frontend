import { HomeSideBarStackNavProps } from '../../../navigation/stack-param-list';
import React from 'react';
import {
  Text,
  View,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import { Treemap, TreemapWrapper } from '@zonofi/seller-home-stack';
import {
  heightPercentageToDP,
  widthPercentageToDP,
} from 'react-native-responsive-screen';
import { useFont } from '@shopify/react-native-skia';
import { colors, fontConfig, GradientView } from '@zonofi/seller-design-system';
import { Strings } from '@zonofi/zono-money-helpers';
import {
  heightPercentageToDPBoundsViewPort as hvp,
  widthPercentageToDPBoundsViewPort as wvp,
} from '@zonofi/shared';
import {
  SliceDiceMap,
  CustomerActivityFinanceSummaryCard,
} from '@zonofi/seller-home-stack';
import { COLORS, VARIATION_COLORS } from '@zonofi/seller-utilities';
import { LoadingSpinner } from '@zonofi/zono-money-design-system';
import { getWorkspaceId } from '@zonofi/seller-rtk-store';
import { useAppSelector } from '@zonofi/seller-utilities';


export const ZonoMoneyScreen: React.FC<
HomeSideBarStackNavProps<'ZonoMoneyScreen'>
> = ({ navigation }) => {
  const [scrollEnabled, setscrollEnabled] = React.useState(true);
  const workspaceId = useAppSelector(getWorkspaceId);

  const enableScroll = () => {
    setscrollEnabled(true);
  };

  const disableScroll = () => {
    setscrollEnabled(false);
  };

  const font = useFont(
    require('../../../assets/fonts/FiraSans-SemiBold.ttf'),
    12
  );
  const font_light = useFont(
    require('../../../assets/fonts/FiraSans-Light.ttf'),
    12
  );
  const font_light_17 = useFont(
    require('../../../assets/fonts/FiraSans-Light.ttf'),
    17
  );
  return (
    <GradientView style={{ flex: 1 }}>
      <ScrollView scrollEnabled={scrollEnabled}>
        <CustomerActivityFinanceSummaryCard workspaceId={workspaceId} />
        <SliceDiceMap />
        <View style={styles.treemapWrapperContainer}>
          <View style={styles.treemapHeader}>
            <Text style={styles.dueTodayCustomerText}>
              {Strings.DUE_BY_ROUTE}
            </Text>
          </View>
          <TreemapWrapper
            disableScroll={disableScroll}
            enableScroll={enableScroll}
            font={font}
            font_light={font_light}
            font_light_17={font_light_17}
          />
        </View>
      </ScrollView>
    </GradientView>
  );
};

const styles = StyleSheet.create({
  verticalDivider: {
    backgroundColor: colors.metallicSilver.color,
    width: 0.4,
    height: heightPercentageToDP(5),
  },
  treemapWrapperContainer: {
    backgroundColor: colors.darkGunmetal.primary,
    marginTop: hvp(10),
    borderBottomLeftRadius: 6,
    borderBottomRightRadius: 6,
  },
  treemapHeader: {
    backgroundColor: colors.gunMetal.color,
    flex: 1,
    flexDirection: 'row',
    paddingHorizontal: wvp(7),
    paddingVertical: hvp(9),
    borderTopLeftRadius: 6,
    borderTopRightRadius: 6,
  },
  dueTodayCustomerText: {
    ...fontConfig.default.medium,
    fontSize: 12,
    color: colors.white.color,
  },
  alignItemsCenter: { alignItems: 'center' },
});
