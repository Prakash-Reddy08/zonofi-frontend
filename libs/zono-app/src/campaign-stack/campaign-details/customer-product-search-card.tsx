import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { AnimatedSearchBar, Text } from '../../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { getMetricValue } from '../../helpers';
import { SVGS } from '../../assets';

interface CustomerProductSearchCardProps {
  showSearch: boolean;
  onSearchPress: () => void;
  onAddPress?: () => void;
  productCount: number;
  isLoading: boolean;
}

export const CustomerProductSearchCard: React.FC<
  CustomerProductSearchCardProps
> = ({ showSearch, onSearchPress, onAddPress, productCount, isLoading }) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View>
      {showSearch ? (
        <AnimatedSearchBar
          placeholder={Strings.SEARCH_PRODUCTS}
          showSearchIcon
          iconColor={colors['lightTheme'].secondaryBlack}
          placeholderTextColor={colors['lightTheme'].textSecondary}
          placeHolderStyle={[
            globalStyles.ttHovesRegular16,
            globalStyles.height40,
            globalStyles.pV0,
          ]}
          ICON_SIZE={16}
          autoFocus={false}
          onPress={onSearchPress}
          searchParentViewStyle={{
            backgroundColor: colors['lightTheme'].white,
            paddingVertical: 10,
            borderRadius: 12,
            marginHorizontal: 16,
            marginTop: 12,
            gap: 0,
          }}
          hideVerticalSpace={true}
        />
      ) : (
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pT16,
            globalStyles.pH16,
            globalStyles.pB8,
          ]}
        >
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.025}
            width={ACTUAL_WIDTH * 0.3}
            visible={!isLoading}
            shimmerStyle={[globalStyles.borderRd8]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {`${getMetricValue(Number(productCount))} ${
                Number(productCount) > 9 ? Strings.PRODUCTS : Strings.PRODUCT
              }`}
            </Text>
          </ShimmerView>
          <View style={[globalStyles.flexRowAlCenter]}>
            <TouchableOpacity activeOpacity={0.7} onPress={onSearchPress}>
              <SVGS.SearchIconBold />
            </TouchableOpacity>
            <TouchableOpacity
              activeOpacity={0.7}
              onPress={onAddPress}
              style={[globalStyles.mL16]}
            >
              <SVGS.AddBlackBackground width={25} height={25} />
            </TouchableOpacity>
          </View>
        </View>
      )}
    </View>
  );
};
