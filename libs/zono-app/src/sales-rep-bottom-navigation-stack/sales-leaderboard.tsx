import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetSalesLeaderBoardMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import { StyleProp, Text, View, ViewStyle } from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { SVGS } from '../assets';
import { Avatar } from '../common';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { camelCase, startCase } from 'lodash';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {}

const mockSalesboardData = [
  {
    name: 'Vijay Sharan',
    value: getCalculatedAmount('656000'),
    position: 1,
  },
  {
    name: 'Abhay Khanna',
    value: getCalculatedAmount('594000'),
    position: 2,
  },
  {
    name: 'Bablu Mehta',
    value: getCalculatedAmount('576000'),
    position: 3,
  },
  {
    name: 'Dinesh Goyal',
    value: getCalculatedAmount('238000'),
    position: 12,
  },
];

export const SalesLeaderBoard: React.FC<Props> = () => {
  const customerId = useAppSelector(getUserData)?.inviteId;
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const [fetchSalesLeaderBoard, salesLeaderBoardRes] =
    useGetSalesLeaderBoardMutation();

  const [openDateRange, setOpenDateRange] = React.useState(false);
  const [dateRange, setDateRange] = React.useState<{
    startDate: string;
    endDate: string;
  }>({
    startDate: moment().startOf('week').toString(),
    endDate: moment().endOf('day').toString(),
  });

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

  React.useEffect(() => {
    fetchSalesLeaderBoard({
      startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
      endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
      teamMemberId: customerId,
      sellerWorkspaceId,
      pageNo: 1,
      pageSize: 3,
    });
  }, [dateRange]);

  return (
    <View>
      <View
        style={[
          globalStyles.p16,
          globalStyles.gap24,
          globalStyles.topBorderR16,
          { backgroundColor: colors['lightTheme'].frenchPassBlue },
        ]}
      >
        <SalesChartHeader
          headerText={Strings.SALES_LEADERBOARD}
          isHideDatePicker={
            salesLeaderBoardRes.isError || salesLeaderBoardRes.isLoading
          }
          datePicker={{
            startDate: dateRange.startDate,
            endDate: dateRange.endDate,
            onOpenDatePicker,
            openDateRange,
            onConfirm,
            onDismiss,
          }}
          containerStyles={[globalStyles.pH6]}
        />
        <View
          style={[
            salesLeaderBoardRes.data?.leaderboard?.length < 3
              ? globalStyles.flexRowAlCenterJcCenter
              : globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.gap36,
          ]}
        >
          {salesLeaderBoardRes.isError || salesLeaderBoardRes.isLoading ? (
            <ShimmerView
              height={ACTUAL_HEIGHT * 0.1}
              width={ACTUAL_WIDTH * 0.84}
              visible={false}
              shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
            />
          ) : (
            salesLeaderBoardRes.data?.leaderboard
              ?.slice(0, 3)
              .map((data, index) => (
                <View key={index} style={[globalStyles.gap24]}>
                  <Avatar
                    title={data.name}
                    size={60}
                    styles={[{ borderWidth: 2, borderColor: '#FFD25F' }]}
                    labelStyles={[
                      globalStyles.ttHovesDemiBold18,
                      { color: colors['lightTheme'].cocoaBrown },
                    ]}
                  />
                  <StarView
                    style={[globalStyles.posAbsolute, { top: 44, left: 20 }]}
                    value={data.position}
                  />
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
              ))
          )}
        </View>
      </View>
      {salesLeaderBoardRes.data?.teamMember && (
        <View
          style={[
            globalStyles.flexRowAlCenterJcSpaceBetn,
            globalStyles.pH20,
            globalStyles.pV16,
            globalStyles.bottomBorderR16,
            { backgroundColor: '#00445D' },
          ]}
        >
          <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
            <StarView value={salesLeaderBoardRes.data?.teamMember?.position} />
            <Avatar
              title={salesLeaderBoardRes.data?.teamMember?.name}
              labelStyles={[globalStyles.ttHovesDemiBold16]}
            />
            <View style={[globalStyles.gap4]}>
              <Text
                style={[
                  globalStyles.ttHovesMedium14,
                  { color: colors['lightTheme'].white },
                ]}
              >
                {startCase(
                  camelCase(salesLeaderBoardRes.data?.teamMember?.name || '')
                )}
              </Text>
              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].white },
                ]}
              >
                {getCalculatedAmount(
                  String(
                    Number(
                      salesLeaderBoardRes.data?.teamMember?.totalValue || '0'
                    ) / 100
                  )
                )}
              </Text>
            </View>
          </View>
          {/* <View style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}>
            <Text
              style={[
                globalStyles.ttHovesMedium14,
                { color: colors['lightTheme'].orange },
              ]}
            >
              {Strings.VIEW_ALL}
            </Text>
            <Icon
              type={'antdesign'}
              name={'right'}
              color={colors['lightTheme'].orange}
              size={18}
            />
          </View> */}
        </View>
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
            { color: colors['lightTheme'].primaryTextBlack, top: '20%' },
          ]}
        >
          {value}
        </Text>
      </View>
    );
  };
  return <View style={[style]}>{getStar()}</View>;
};
