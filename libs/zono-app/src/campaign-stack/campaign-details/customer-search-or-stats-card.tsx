import React from 'react';
import { TouchableOpacity, View } from 'react-native';
import { AnimatedSearchBar, Text } from '../../common';
import { getMetricValue } from '../../helpers';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import { SVGS } from '../../assets';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface CustomerSearchOrStatsCardProps {
  showSearch: boolean;
  onSearchPress: () => void;
  onAddPress?: () => void;
  campaignCustomerDataLength: number;
  selectedStatsIds: string[];
  totalCustomer?: number;
  chiptItemValue?: string;
  isloading: boolean;
}

export const CustomerSearchOrStatsCard: React.FC<CustomerSearchOrStatsCardProps> = ({
  showSearch,
  onSearchPress,
  onAddPress,
  campaignCustomerDataLength,
  selectedStatsIds,
  totalCustomer,
  chiptItemValue,
  isloading,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  return (
    <View>
      {showSearch ? (
        <AnimatedSearchBar
          placeholder={Strings.SEARCH_CUSTOMER}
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
            borderTopLeftRadius: 12,
            borderTopRightRadius: 12,
            gap: 0,
          }}
          hideVerticalSpace={true}
        />
      ) : (
        <View
          style={[
            globalStyles.pH16,
            globalStyles.pT16,
            globalStyles.pB10,
            globalStyles.borderRdTop12,
            globalStyles.flexRowAlFlexEndJcSpaceBetn,
            { backgroundColor: colors['lightTheme'].white },
          ]}
        >
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.021}
            width={ACTUAL_WIDTH * 0.3}
            visible={!isloading}
            shimmerStyle={[globalStyles.borderRd6]}
          >
            <Text
              style={[
                globalStyles.ttHovesDemiBold14,
                { color: colors['lightTheme'].black },
              ]}
            >
              {selectedStatsIds[0] === ''
                ? `${getMetricValue(campaignCustomerDataLength)} ${
                    Strings.CUSTOMERS
                  }`
                : `${getMetricValue(
                    campaignCustomerDataLength
                  )}/${getMetricValue(
                    Number(totalCustomer)
                  )} ${chiptItemValue}`}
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
