import React, { useRef, useEffect, useState } from 'react';
import { SVGS } from '../../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../../constants';
import { formatToIndianCurrency } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { Text } from '../../common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import {
  useGetCustomerPaymentsMutation,
  useListOrdersMutation,
} from '@zonofi/seller-rtk-store';
import { useChannelDetails } from '../useChannelDetails';
import moment from 'moment';
import Animated, {
  useSharedValue,
  useAnimatedScrollHandler,
  useAnimatedRef,
  runOnJS,
} from 'react-native-reanimated';

export const CustomerActionsInfoScroll: React.FC = () => {
  const scrollViewRef = useAnimatedRef<Animated.ScrollView>();
  const interval = useRef<NodeJS.Timeout | null>(null);
  const [isAutoPlay, setIsAutoPlay] = useState(true);

  const SIZE = ACTUAL_WIDTH * 0.7;
  const SPACER = (ACTUAL_WIDTH - SIZE) / 2;
  const x = useSharedValue(0);
  const offSet = useSharedValue(0);

  const ShimmerView = createShimmerPlaceholder(LinearGradient);

  const { channel, workSpaceId, selectedPrincipalAccount } =
    useChannelDetails();

  const { sellerWorkspaceId: sId, customerId } = channel || {};

  const [loading, setLoading] = useState(true);
  const [dateRange, setDateRange] = useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().subtract(30, 'days').toString(),
    endDate: moment().endOf('day').add(1, 'days').toString(),
  });

  const defaultDateRange = {
    startDate: new Date(moment().subtract(30, 'days').format('YYYY-MM-DD')),
    endDate: new Date(moment().format('YYYY-MM-DD')),
  };

  const [fetchLastOrdersValue, fetchLastOrdersValueResponse] =
    useListOrdersMutation();
  const [fetchSubmittedOrders, fetchSubmittedOrdersResponse] =
    useListOrdersMutation();
  const [fetchPaymentsVlaue, fetchPaymentsVlaueResponse] =
    useGetCustomerPaymentsMutation();

  const FetchLastOrdersValueApi = async () => {
    await fetchLastOrdersValue({
      params: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      },
      body: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
        customerId: customerId,
        pageNo: 1,
        pageSize: 1,
        skip: 1,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateRange?.startDate?.toString())
          .startOf('day')
          .format(),
        endDate: moment(dateRange?.endDate?.toString()).endOf('day').format(),
      },
    });
  };

  const FetchSubmittedOrdersApi = async () => {
    await fetchSubmittedOrders({
      params: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      },
      body: {
        workspaceId:
          selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
        customerId: customerId,
        pageNo: 1,
        pageSize: 20,
        skip: 1,
        sortBy: 'orderDate',
        sortDirection: 'DESC',
        includeSummary: true,
        includeInvoice: true,
        includeProductInfo: true,
        includeCFA: true,
        includeDivision: true,
        includeStatus: true,
        startDate: moment(dateRange?.startDate?.toString())
          .startOf('day')
          .format(),
        endDate: moment(dateRange?.endDate?.toString()).endOf('day').format(),
        filterModel: {
          status: ['SubmittedByCustomer'],
        },
      },
    });
  };

  const FetchPaymentsValueApi = async () => {
    await fetchPaymentsVlaue({
      startDate: `${moment(defaultDateRange?.startDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 00:00:00`,
      endDate: `${moment(defaultDateRange?.endDate, 'DD/MM/YYYY').format(
        'YYYY-MM-DD'
      )} 23:59:59`,
      pageNo: 1,
      pageSize: 1,
      sellerWorkspaceId:
        selectedPrincipalAccount?.principalWorkspaceId || sId || workSpaceId,
      status: 'CNF',
      includeSettlement: true,
    });
  };

  useEffect(() => {
    const fetchAllData = async () => {
      setLoading(true);
      await Promise.all([
        FetchLastOrdersValueApi(),
        FetchSubmittedOrdersApi(),
        FetchPaymentsValueApi(),
      ]);
      setLoading(false);
    };

    fetchAllData();
  }, []);

  const lastOrderValue = String(
    parseInt(fetchLastOrdersValueResponse?.data?.order[0]?.total ?? '0', 10)
  );
  const submittedOrders = fetchSubmittedOrdersResponse?.data?.totalRecords ?? 0;
  const paymentDone =
    fetchPaymentsVlaueResponse?.data?.payments[0]?.amountPaid ?? 0;

  const customerInfoArray = [
    {
      icon: <SVGS.IconRupee />,
      text: `Last order value ${Strings.RUPEE_SIGN}${formatToIndianCurrency(
        lastOrderValue
      )}`,
    },
    {
      icon: <SVGS.IconProduct />,
      text: `${submittedOrders} Submitted orders`,
    },
    {
      icon: <SVGS.IconCash />,
      text: `Payment received ${Strings.RUPEE_SIGN}${paymentDone}`,
    },
  ];

  const infiniteArray = [...customerInfoArray, ...customerInfoArray];

  const onScroll = useAnimatedScrollHandler({
    onScroll: (event) => {
      x.value = event.contentOffset.x;
    },
    onMomentumEnd: (e) => {
      offSet.value = e.contentOffset.x;
      if (offSet.value >= SIZE * customerInfoArray.length) {
        runOnJS(scrollViewRef.current?.scrollTo)({ x: 0, animated: false });
        offSet.value = 0;
      }
    },
  });

  useEffect(() => {
    if (isAutoPlay === true) {
      let _offSet = offSet.value;
      interval.current = setInterval(() => {
        if (_offSet >= Math.floor(SIZE * customerInfoArray.length)) {
          _offSet = 0;
          scrollViewRef.current?.scrollTo({
            x: _offSet,
            y: 0,
            animated: false,
          });
        } else {
          _offSet = Math.floor(_offSet + SIZE);
          scrollViewRef.current?.scrollTo({ x: _offSet, y: 0 });
        }
      }, 3000);
    } else if (interval.current) {
      clearInterval(interval.current);
    }
    return () => {
      if (interval.current) clearInterval(interval.current);
    };
  }, [
    SIZE,
    SPACER,
    isAutoPlay,
    customerInfoArray.length,
    offSet.value,
    scrollViewRef,
  ]);

  return (
    <Animated.ScrollView
      //@ts-ignore
      ref={scrollViewRef}
      onScroll={onScroll}
      onScrollBeginDrag={(e) => {
        setIsAutoPlay(false);
      }}
      onMomentumScrollEnd={() => {
        setIsAutoPlay(true);
      }}
      scrollEventThrottle={16}
      decelerationRate="normal"
      snapToInterval={SIZE}
      horizontal
      bounces={false}
      showsHorizontalScrollIndicator={false}
      contentContainerStyle={[globalStyles.mT12, globalStyles.alignItemsCenter]}
    >
      {infiniteArray.map((info, index) => {
        if (loading) {
          return (
            <ShimmerView
              key={index}
              height={ACTUAL_HEIGHT * 0.03}
              width={ACTUAL_WIDTH * 0.3}
              visible={false}
              shimmerStyle={[globalStyles.mR6, globalStyles.borderRd12]}
            />
          );
        } else {
          return (
            <React.Fragment key={index}>
              {info.icon}
              <Text
                style={[
                  globalStyles.ttHovesRegular12,
                  globalStyles.mL4,
                  { color: colors['lightTheme'].black },
                ]}
              >
                {info.text}
              </Text>
              {index < infiniteArray.length - 1 && (
                <Text style={[globalStyles.mH6]}>
                  {Strings.DOT_SEPERATOR_M}
                </Text>
              )}
            </React.Fragment>
          );
        }
      })}
    </Animated.ScrollView>
  );
};
