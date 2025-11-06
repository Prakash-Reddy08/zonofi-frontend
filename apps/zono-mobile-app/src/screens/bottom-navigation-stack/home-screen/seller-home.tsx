import React from 'react';
import { View } from 'react-native';
import {
  AllCustomersChartCard,
  ConversationCard,
  CustomersByOrderValueCard,
  DateRangeInString,
  globalStyles,
  HomeScreenLoader,
  QuickLinksGroup,
  RevenueMetricsCard,
  SalesLeaderBoard,
  useSellerHomeData,
  ZoAiInsightsCard,
  ZONOAPPROUTES,
  Text,
  colors,
  Strings,
} from '@zonofi/zono-app';
import {
  CustomersByOrderValueResponse,
  DailyInvoicesReportResponse,
  DailyPaymentsReportResponse,
  dispatch,
  RevenueReportResponse,
  SalesLeaderBoardRes,
  updateCurrentConversation,
  ZoAiReportResponse,
} from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';

interface SellerHomeProps {
  dateRange: DateRangeInString;
  isRefetch: boolean;
}

const SellerHome: React.FC<SellerHomeProps> = ({ dateRange, isRefetch }) => {
  const navigation = useNavigation();
  const {
    revenueReportData,
    zoAiReportData,
    receivedOrdersData,
    dailyPaymentsData,
    dailyInvoicesData,
    salesLeaderBoardData,
    customerByTopOrderValue,
    customerByBottomOrderValue,
    currentConversation,
    isLoading,
  } = useSellerHomeData(dateRange, isRefetch);

  return isLoading ? (
    <HomeScreenLoader />
  ) : (
    <React.Fragment>
      <RevenueMetricsCard
        revenueMetricsData={revenueReportData as RevenueReportResponse}
      />
      <ZoAiInsightsCard
        zoAiInsightsData={zoAiReportData as ZoAiReportResponse}
      />

      {currentConversation && (
        <View style={[globalStyles.pH4]}>
          <Text
            style={[
              globalStyles.ttHovesDemiBold10,
              globalStyles.mB18,
              globalStyles.mL12,
              globalStyles.mT2,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
          >
            {Strings.LATEST_CONVERSATION}
          </Text>
          <ConversationCard
            key={currentConversation?.conversationId}
            item={currentConversation}
            onItemPress={() => {
              dispatch(updateCurrentConversation(currentConversation));
              // @ts-ignore
              navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
                screen: ZONOAPPROUTES.CONVERSATION_DETAILS_SCREEN,
                params: {
                  conversationId: currentConversation?.conversationId,
                },
              });
            }}
            isEnabledSwipe={false}
            containerStyle={{ elevation: 3 }}
            showRightArrow
          />
        </View>
      )}

      <QuickLinksGroup
        containerStyle={globalStyles.mT0}
        isDistributorFlow={false}
      />

      <AllCustomersChartCard
        receivedOrdersReport={receivedOrdersData}
        dailyPaymentsReport={dailyPaymentsData as DailyPaymentsReportResponse}
        dailyInvoicesReport={dailyInvoicesData as DailyInvoicesReportResponse}
        dateRange={dateRange}
      />
      <SalesLeaderBoard
        salesLeaderBoard={salesLeaderBoardData as SalesLeaderBoardRes}
        dateRange={dateRange}
      />
      <CustomersByOrderValueCard
        key="top"
        chartType={'top'}
        dateRange={dateRange}
        sellerCustomerByOrderValue={
          customerByTopOrderValue as CustomersByOrderValueResponse
        }
      />
      <CustomersByOrderValueCard
        key="bottom"
        chartType={'bottom'}
        dateRange={dateRange}
        sellerCustomerByOrderValue={
          customerByBottomOrderValue as CustomersByOrderValueResponse
        }
      />
    </React.Fragment>
  );
};

export default SellerHome;
