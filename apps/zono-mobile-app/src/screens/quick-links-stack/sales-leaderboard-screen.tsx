import { getCalculatedAmount } from '@zonofi/common';
import {
    getUserData,
    getWorkspace,
    getWorkspaceId,
    useAppSelector,
    useGetLoggedInUserType,
    useGetSalesLeaderBoardMutation,
} from '@zonofi/seller-rtk-store';
import {
    ACTUAL_HEIGHT,
    ACTUAL_WIDTH,
    DateRange,
    SVGS,
    Strings,
    TopHeader,
    colors,
    getFormattedName,
    globalStyles
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import { RefreshControl, ScrollView, StyleProp, Text, View, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { DatePickerModal } from 'react-native-paper-dates';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { QuickLinksStackNavProps } from '../../navigation';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const SalesLeaderboardScreen: React.FC<
  QuickLinksStackNavProps<'SalesLeaderboardScreen'>
> = ({ navigation }) => {
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const userData = useAppSelector(getUserData);
  const workspaceName = useAppSelector(getWorkspace)?.spaceName;
  const customerId = userData?.inviteId;
  const loggedInUser = useGetLoggedInUserType();
  const [fetchSalesLeaderBoard, salesLeaderBoardRes] =
    useGetSalesLeaderBoardMutation();
  const [refreshing, setRefreshing] = React.useState(false);
  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<DateRange>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const subHeaderText = React.useMemo(
    () =>
      loggedInUser === 'principal'
        ? getFormattedName(workspaceName || '')
        : getFormattedName(userData?.firstName || ''),
    [loggedInUser, workspaceName, userData?.firstName]
  );

  const onDismiss = React.useCallback(() => {
    setOpenDateRange(false);
  }, [setOpenDateRange]);

  const onOpenDatePicker = React.useCallback(() => {
    setOpenDateRange(true);
  }, [setOpenDateRange]);

  const onConfirm = React.useCallback(
    ({ startDate, endDate }) => {
      setOpenDateRange(false);
      setDateRange({ startDate: startDate, endDate: endDate });
    },
    [setOpenDateRange, setDateRange]
  );

  const onRefresh = React.useCallback(() => {
    setRefreshing(true);
    setTimeout(() => {
      setRefreshing(false);
    }, 2000);
  }, []);

  React.useEffect(() => {
    fetchSalesLeaderBoard({
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: customerId,
      sellerWorkspaceId,
      pageNo: 1,
      pageSize: 100,
    });
  }, [dateRange]);

  React.useEffect(() => {
    if (refreshing) {
      fetchSalesLeaderBoard({
        startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
        teamMemberId: customerId,
        sellerWorkspaceId,
        pageNo: 1,
        pageSize: 100,
      });
    }
  }, [refreshing]);

  return (
    <View
      style={{
        backgroundColor: colors['lightTheme'].background,
      }}
    >
      <TopHeader
        headerText={Strings.SALES_LEADERBOARD}
        subHeaderText={subHeaderText}
        onGoBack={navigation.canGoBack && navigation.goBack}
        onCalendarClick={onOpenDatePicker}
        showCalender={true}
      />
      <ScrollView
        contentContainerStyle={[
          globalStyles.p16,
          globalStyles.m16,
          globalStyles.borderRd16,
          { backgroundColor: colors['lightTheme'].frenchPassBlue },
        ]}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        <Theader headers={['Position', 'Name', 'Amount Collected']} />
        {salesLeaderBoardRes.isLoading && (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.1}
            width={ACTUAL_WIDTH * 0.8}
            visible={false}
            shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
          />
        )}
        {salesLeaderBoardRes.data?.leaderboard?.map((item, index) => (
          <TView
            values={[item.position.toString(), item.name, item.totalValue]}
            isShowDivider={
              index + 1 !== salesLeaderBoardRes.data?.leaderboard?.length
            }
          />
        ))}
      </ScrollView>
      <DatePickerModal
        locale="en"
        mode="range"
        visible={openDateRange}
        onDismiss={onDismiss}
        startDate={moment(dateRange.startDate).toDate()}
        endDate={moment(dateRange.endDate).toDate()}
        onConfirm={onConfirm}
        saveLabel="apply"
        label="Select Range"
      />
    </View>
  );
};

interface Theader {
  headers: string[];
}
const getFlexStyle = (index) => {
  if (index === 0) return globalStyles.flex30Percent;
  return globalStyles.flex50Percent;
};
const Theader: React.FC<Theader> = ({ headers }) => {
  return (
    <View>
      <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
        {headers.map((header, index) => (
          <Text
            style={[
              globalStyles.ttHovesDemiBold14,
              getFlexStyle(index),
              { color: colors['lightTheme'].primaryTextBlack },
            ]}
          >
            {header}
          </Text>
        ))}
      </View>
      <Divider style={[globalStyles.divider, globalStyles.mV6]} />
    </View>
  );
};

interface TView {
  values: string[];
  isShowDivider: boolean;
}

const TView: React.FC<TView> = ({ values, isShowDivider }) => {
  const getCell = (index, value) => {
    if (index === 0) return <StarView value={Number(value)} />;
    if (index === 1)
      return (
        <Text
          style={[
            globalStyles.flex50Percent,
            globalStyles.ttHovesDemiBold12,
            globalStyles.lineHeight20,
            { color: colors['lightTheme'].primaryTextBlack },
          ]}
        >
          {startCase(camelCase(value))}
        </Text>
      );
    return (
      <Text
        style={[
          globalStyles.flex50Percent,
          globalStyles.ttHovesDemiBold12,
          globalStyles.lineHeight20,
          { color: colors['lightTheme'].primaryTextBlack },
        ]}
      >
        {getCalculatedAmount(value)}
      </Text>
    );
  };
  return (
    <View>
      <View style={globalStyles.flexRowAlCenterJcSpaceBetn}>
        {values.map((value, index) => getCell(index, value))}
      </View>
      {isShowDivider && (
        <Divider style={[globalStyles.divider, globalStyles.mV6]} />
      )}
    </View>
  );
};

interface StarViewProps {
  value: number;
  style?: StyleProp<ViewStyle>;
}

const StarView: React.FC<StarViewProps> = ({ value, style = {} }) => {
  const getStar = () => {
    if (value === 1) return <SVGS.Star1 />;
    if (value === 2) return <SVGS.Star2 />;
    if (value === 3) return <SVGS.Star3 />;
    return (
      <View>
        <SVGS.StarBlank />
        <Text
          style={[
            globalStyles.ttHovesDemiBold12,
            globalStyles.posAbsolute,
            globalStyles.alignSelfCenter,
            {
              color: colors['lightTheme'].primaryTextBlack,
              left: '12%',
              top: '20%',
            },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };
  return <View style={[globalStyles.flex30Percent, style]}>{getStar()}</View>;
};
