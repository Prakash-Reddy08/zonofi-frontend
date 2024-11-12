import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useNavigation } from '@react-navigation/native';
import {
  AllCustomersChartCard,
  DateRangeInString,
  globalStyles,
  QuickLinksGroup,
  RevenueMetricsCard,
  ZoAiInsightsCard,
  SalesLeaderBoard,
  CustomersByOrderValueCard,
  colors,
  ZONOAPPROUTES,
  Text,
} from '@zonofi/zono-app';
import React from 'react';
import { TouchableOpacity } from 'react-native';
import { CategorySelectionModal } from '../../seller-action-stack';

interface SellerHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

export const SellerHome: React.FC<SellerHomeProps> = (props) => {
  const navigation = useNavigation();
  const categorySelectModalRef = React.useRef<BottomSheetModal>(null);
  return (
    <React.Fragment>
      <TouchableOpacity
        style={[
          globalStyles.p16,
          globalStyles.borderRd16,
          globalStyles.mH16,
          {
            backgroundColor: colors['lightTheme'].black,
          },
        ]}
        onPress={() => {
          // navigation.navigate(ZONOAPPROUTES.SELLER_ACTION_STACK, {
          //   screen: ZONOAPPROUTES.ADD_PRODUCT_SCREEN,
          // });
          categorySelectModalRef.current?.present();
        }}
      >
        <Text
          style={[
            globalStyles.ttHovesDemiBold14,
            {
              color: colors['lightTheme'].white,
            },
          ]}
        >
          {' '}
          Go To Add Product Screen
        </Text>
      </TouchableOpacity>
      <RevenueMetricsCard {...props} />
      <ZoAiInsightsCard {...props} />
      <QuickLinksGroup containerStyle={globalStyles.mT0} />
      <AllCustomersChartCard {...props} />
      <SalesLeaderBoard {...props} />
      <CustomersByOrderValueCard {...props} key="top" chartType={'top'} />
      <CustomersByOrderValueCard {...props} key="bottom" chartType={'bottom'} />
      <CategorySelectionModal ref={categorySelectModalRef} />
    </React.Fragment>
  );
};
