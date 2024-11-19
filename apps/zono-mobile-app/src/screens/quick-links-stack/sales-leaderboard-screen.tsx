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
  Avatar,
  DateRangeInString,
  EmptyStateView,
  InviteUserType,
  SVGS,
  Strings,
  Text,
  TopHeader,
  colors,
  getFormattedName,
  globalStyles,
} from '@zonofi/zono-app';
import { camelCase, startCase } from 'lodash';
import moment from 'moment';
import React from 'react';
import {
  RefreshControl,
  ScrollView,
  StyleProp,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { Divider } from 'react-native-paper';
import { DatePickerModal } from 'react-native-paper-dates';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { QuickLinksStackNavProps } from '../../navigation';
import Icon from 'react-native-easy-icon';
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
  const [dateRange, setDateRange] = React.useState<DateRangeInString>({
    startDate: moment().subtract(7, 'days').toString(),
    endDate: moment().endOf('day').toString(),
  });

  const filteredData = React.useMemo(() => {
    return (
      salesLeaderBoardRes.data?.data?.filter(
        (salesPerson) => Number(salesPerson?.totalValue) > 0
      ) || []
    );
  }, [salesLeaderBoardRes.isSuccess]);

  const subHeaderText = React.useMemo(
    () =>
      loggedInUser === InviteUserType.SALES_LOWER
        ? getFormattedName(userData?.firstName || '')
        : getFormattedName(workspaceName || ''),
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

  const isError = React.useMemo(
    () =>
      salesLeaderBoardRes.isError ||
      (salesLeaderBoardRes.isSuccess &&
        !salesLeaderBoardRes.data?.data?.length),
    [salesLeaderBoardRes]
  );

  const isLoading = React.useMemo(
    () => salesLeaderBoardRes.isUninitialized || salesLeaderBoardRes.isLoading,
    [salesLeaderBoardRes]
  );

  return (
    <View
      style={{
        backgroundColor: colors['lightTheme'].background,
        flex: 1,
      }}
    >
      <TopHeader
        headerText={Strings.SALES_LEADERBOARD}
        subHeaderText={subHeaderText}
        onGoBack={navigation.canGoBack() && navigation.goBack}
        onCalendarClick={onOpenDatePicker}
      />
      {isError && (
        <EmptyStateView
          headerText={Strings.NO_DATA_FOUND}
          icon={
            <Icon
              name={'leaderboard'}
              type="material"
              size={22}
              color={colors.lightTheme.black}
            />
          }
        />
      )}
      {isLoading ? (
        <View style={[globalStyles.flexColAlCenterJcCenter, globalStyles.mT16]}>
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.2}
            width={ACTUAL_WIDTH * 0.9}
            visible={false}
            shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
          />
        </View>
      ) : !filteredData.length ? (
        <EmptyStateView
          headerText={Strings.NO_DATA_FOUND.slice(0, -1)}
          isIcon={false}
          containerStyle={[globalStyles.alCentJcCenter]}
          headerStyle={[globalStyles.alCentJcCenter, {}]}
        />
      ) : (
        <View
          style={[
            globalStyles.p16,
            globalStyles.mH16,
            globalStyles.borderRd16,
            { backgroundColor: colors['lightTheme'].frenchPassBlue },
            globalStyles.mV16,
          ]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium14,
              { color: colors['lightTheme'].primaryTextBlack },
              globalStyles.pT6,
            ]}
          >{`${moment(dateRange.startDate).format('MMM DD, YYYY')} - ${moment(
            dateRange.endDate
          ).format('MMM DD, YYYY')}`}</Text>
          <View
            style={[
              filteredData?.length < 3
                ? globalStyles.flexRowAlCenterJcCenter
                : globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.gap24,
              globalStyles.pH26,
              globalStyles.pV12,
            ]}
          >
            {filteredData?.slice(0, 3).map((data, index) => (
              <View
                key={index}
                style={[globalStyles.gap24, globalStyles.alCentJcCenter]}
              >
                <View>
                  <Avatar
                    title={data.name}
                    size={60}
                    styles={[
                      globalStyles.borderWidth2,
                      { borderColor: colors['lightTheme'].dandelion },
                    ]}
                    labelStyles={[
                      globalStyles.ttHovesDemiBold18,
                      { color: colors['lightTheme'].cocoaBrown },
                    ]}
                  />
                  <StarView
                    style={[globalStyles.posAbsolute, { top: 44, left: 20 }]}
                    value={data.position}
                  />
                </View>
                <View style={[globalStyles.alignItemsCenter]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].primaryTextBlack },
                    ]}
                  >
                    {startCase(camelCase(data.name || ''))}
                  </Text>
                  <Text
                    style={[
                      globalStyles.ttHovesDemiBold12,
                      { color: colors['lightTheme'].tertiaryTextBlack },
                    ]}
                  >
                    {getCalculatedAmount(
                      String(Number(data.totalValue || '0') / 100)
                    )}
                  </Text>
                </View>
              </View>
            ))}
          </View>
        </View>
      )}
      {(filteredData.length as number) > 3 && (
        <ScrollView
          contentContainerStyle={[
            globalStyles.p16,
            // globalStyles.m16,
            globalStyles.borderRd16,
            globalStyles.mH16,
            { backgroundColor: colors['lightTheme'].white },
          ]}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
        >
          <Theader headers={['Position', 'Name', 'Amount Collected']} />
          {filteredData?.slice(3).map((item, index) => (
            <TView
              values={[
                item.position.toString(),
                item.name,
                item.totalValue || '0',
              ]}
              isShowDivider={
                index + 4 !== salesLeaderBoardRes.data?.data?.length
              }
            />
          ))}
        </ScrollView>
      )}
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
const getFlexStyle = (index: number) => {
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
  const getCell = (index: number, value: string) => {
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
          {startCase(getFormattedName(value))}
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
      <View style={[globalStyles.alignSelfFlexStart]}>
        <SVGS.StarBlank />
        <Text
          style={[
            globalStyles.ttHovesDemiBold12,
            globalStyles.posAbsolute,
            {
              color: colors['lightTheme'].primaryTextBlack,
              left: String(value).length >= 2 ? '10%' : '12%',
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
