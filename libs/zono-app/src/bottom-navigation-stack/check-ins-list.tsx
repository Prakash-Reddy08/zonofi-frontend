import { FlashList } from '@shopify/flash-list/src';
import {
  VisitResponse,
  getUserData,
  useAppSelector,
  useGetLoggedInUserType,
} from '@zonofi/seller-rtk-store';
import { camelCase, isEmpty, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import { Pressable, RefreshControl, StyleSheet, View } from 'react-native';
import { Divider } from 'react-native-paper';
import { SVGS } from '../assets';
import { Avatar, EmptyStateView, ListShimmerLoader, Text } from '../common';
import { ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { HeaderWithSub } from './header-with-sub';
import { DateRangeInString, InviteUserType } from '../types';
import { useCustomerCheckinList } from '../hooks';
import { getCalculatedAmount } from '@zonofi/common';
import { Strings } from '../locales';

interface CheckInsListProps {
  paddingTop?: number;
}

export const CheckInsList: React.FC<CheckInsListProps> = ({
  paddingTop = 4,
}) => {
  const teamMemberId = useAppSelector(getUserData).inviteId;
  const [refreshing, setRefreshing] = React.useState(false);
  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  const isSales = useGetLoggedInUserType() === InviteUserType.SALES_LOWER;
  const dateRange: DateRangeInString = {
    startDate: moment().subtract(30, 'days').toISOString(),
    endDate: moment().endOf('day').add(1, 'days').toISOString(),
  };
  const { isLoading, sortedData } = useCustomerCheckinList({
    dateRange,
    isRefetch: refreshing,
    ...(isSales ? { teamMemberId } : {}),
  });

  const renderItem = React.useCallback(({ item }: { item: VisitResponse }) => {
    return <VisitListItem item={item} isSales={isSales} />;
  }, []);

  return isLoading ? (
    <ListShimmerLoader paddingTop={paddingTop} />
  ) : (
    <FlashList
      data={sortedData || []}
      showsVerticalScrollIndicator={false}
      estimatedItemSize={100}
      contentContainerStyle={{
        paddingTop: paddingTop,
        paddingHorizontal: 12,
        paddingBottom: globalStyles.pB20.paddingBottom,
        backgroundColor: colors['lightTheme'].background,
      }}
      renderItem={renderItem}
      ListEmptyComponent={() =>
        !isLoading &&
        isEmpty(sortedData) && (
          <EmptyStateView
            icon={<SVGS.NoProduct />}
            headerText={Strings.NO_VISITS_FOUND}
          />
        )
      }
      refreshControl={
        <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
      }
    />
  );
};

interface VisitListItemProps {
  item: VisitResponse;
  isSales: boolean;
}

const VisitListItem: React.FC<VisitListItemProps> = ({ item, isSales }) => {
  const ordersCount = item?.activities?.orders?.length || 0;
  const paymentCollected = item?.activities?.payments?.reduce(
    (acc, value) => acc + (value?.amountPaid || 0),
    0,
  );
  return (
    <Pressable
      onPress={() => {}}
      style={[
        globalStyles.mV8,
        globalStyles.borderRd8,
        globalStyles.flexColumn,
        globalStyles.mV4,
        globalStyles.pH12,
        globalStyles.pV16,
        {
          backgroundColor: colors['lightTheme'].secondary,
        },
      ]}
    >
      {!isSales && (
        <View
          style={[
            globalStyles.flexRowAlCenter,
            globalStyles.gap8,
            globalStyles.mB12,
            globalStyles.flexWrap,
          ]}
        >
          <Avatar
            title={item?.teamMemberDetails?.employeeName || ''}
            size={24}
            labelStyles={[globalStyles.ttHovesDemiBold10]}
            styles={globalStyles.alignSelfFlexStart}
          />
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {item?.teamMemberDetails?.employeeName
              ? startCase(camelCase(item?.teamMemberDetails?.employeeName))
              : '-'}
          </Text>
        </View>
      )}
      <View style={[!isSales && styles.customerContainer]}>
        <View style={[globalStyles.flexRowAlCenter]}>
          <Avatar
            title={item.customerDetails?.companyName || ''}
            size={36}
            labelStyles={[globalStyles.ttHovesMedium12]}
          />
          <View style={[globalStyles.flexColumnAlFlexStart, globalStyles.pL8]}>
            <Text
              style={[
                globalStyles.ttHovesMedium16,
                globalStyles.flex60Percent,
                {
                  color: colors['lightTheme'].primaryTextBlack,
                  maxWidth: ACTUAL_WIDTH * 0.7,
                },
              ]}
            >
              {item?.customerDetails?.companyName
                ? startCase(camelCase(item?.customerDetails?.companyName))
                : '-'}
            </Text>
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: colors['lightTheme'].textSecondary,
                  maxWidth: ACTUAL_WIDTH * 0.7,
                },
              ]}
            >
              {item?.customerDetails?.physicalAddress
                ? startCase(
                    camelCase(
                      Object.values(
                        item?.customerDetails?.physicalAddress,
                      ).join(' '),
                    ),
                  )
                : '-'}
            </Text>
          </View>
        </View>
        <Divider style={[globalStyles.divider, globalStyles.mV10]} />
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <HeaderWithSub
            header={Strings.CHECKIN_ON}
            sub={
              item.visitedDateTime ? formatDateTime(item.visitedDateTime) : '-'
            }
            headerFontStyle={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
            subFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <HeaderWithSub
            header={Strings.ORDERS}
            sub={ordersCount.toString()}
            headerFontStyle={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
            subFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
          />
          <HeaderWithSub
            header={Strings.COLLECTION}
            sub={getCalculatedAmount(paymentCollected?.toString() || '0')}
            headerFontStyle={[
              globalStyles.ttHovesMedium12,
              { color: colors['lightTheme'].textSecondary },
            ]}
            subFontStyle={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].textPrimary },
            ]}
            alignContents="flex-end"
          />
        </View>
      </View>
    </Pressable>
  );
};

const styles = StyleSheet.create({
  customerContainer: {
    backgroundColor: colors['lightTheme'].silverGray,
    padding: 12,
    borderRadius: 12,
  },
});

function formatDateTime(visitedDateTime: string) {
  if (!moment.utc(visitedDateTime).isValid()) {
    return Strings.INVALID_DATE_TIME; // Or handle differently
  }

  return `${moment(visitedDateTime).format('MMMM D, h:mm a')}`;
}
