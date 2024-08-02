import {
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useGetSalesLeaderBoardMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import React from 'react';
import {
  StyleProp,
  Text,
  TouchableOpacity,
  View,
  ViewStyle,
} from 'react-native';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { SVGS } from '../assets';
import { Avatar } from '../common';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  Strings,
  ZONOAPPROUTES,
} from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { colors, globalStyles } from '../styles';
import { SalesChartHeader } from './sales-chart-header';
import { camelCase, isEmpty, startCase } from 'lodash';
import { DateRange } from '../types';
import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';
import { getFormattedName } from '../helpers';
import { Divider } from 'react-native-paper';
const ShimmerView = createShimmerPlaceholder(LinearGradient);
interface Props {
  dateRange: DateRange;
  isRefetch: boolean;
}

export const SalesLeaderBoard: React.FC<Props> = ({ dateRange, isRefetch }) => {
  const customerId = useAppSelector(getUserData)?.inviteId;
  const sellerWorkspaceId = useAppSelector(getWorkspaceId);

  const navigation = useNavigation();
  const [fetchSalesLeaderBoard, salesLeaderBoardRes] =
    useGetSalesLeaderBoardMutation();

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

  React.useEffect(() => {
    if (isRefetch) {
      fetchSalesLeaderBoard({
        startDate: moment(dateRange.startDate).format('YYYY-MM-DD').toString(),
        endDate: moment(dateRange.endDate).format('YYYY-MM-DD').toString(),
        teamMemberId: customerId,
        sellerWorkspaceId,
        pageNo: 1,
        pageSize: 3,
      });
    }
  }, [isRefetch]);
  const isTeamMemberPresent = !isEmpty(salesLeaderBoardRes.data?.teamMember);

  const onPressViewAll = () => {
    // @ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.SALES_LEADERBOARD_SCREEN,
    });
  };

  return (
    <View style={[globalStyles.mH16]}>
      <View
        style={[
          globalStyles.p16,
          globalStyles.gap24,
          globalStyles.topBorderR16,
          !isTeamMemberPresent && globalStyles.borderRdBottom16,
          { backgroundColor: colors['lightTheme'].frenchPassBlue },
        ]}
      >
        <SalesChartHeader
          headerText={Strings.SALES_LEADERBOARD}
          containerStyles={[globalStyles.pH6]}
          dateRange={dateRange}
        />
        <View style={[globalStyles.gap16]}>
          <View
            style={[
              salesLeaderBoardRes.data?.leaderboard?.length < 3
                ? globalStyles.flexRowAlCenterJcSpaceAr
                : globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.gap24,
              globalStyles.pH10,
            ]}
          >
            {salesLeaderBoardRes.isError || salesLeaderBoardRes.isLoading ? (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.1}
                width={ACTUAL_WIDTH * 0.8}
                visible={false}
                shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
              />
            ) : (
              salesLeaderBoardRes.data?.leaderboard
                ?.slice(0, 3)
                .map((data, index) => (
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
                        style={[
                          globalStyles.posAbsolute,
                          { top: 44, left: 20 },
                        ]}
                        value={data.position}
                      />
                    </View>
                    <View style={[globalStyles.alignItemsCenter]}>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium14,
                          {
                            color: colors['lightTheme'].primaryTextBlack,
                            maxWidth: ACTUAL_WIDTH * 0.3,
                            textAlign: 'center',
                          },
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
          {!isTeamMemberPresent && salesLeaderBoardRes.isSuccess && (
            <>
              <Divider
                style={[
                  globalStyles.divider,
                  { backgroundColor: colors['lightTheme'].paleAzure },
                ]}
              />
              <TouchableOpacity
                style={[
                  globalStyles.flexRowAlCenter,
                  globalStyles.alignSelfCenter,
                  globalStyles.flexRow,
                ]}
                onPress={onPressViewAll}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium14,
                    { color: colors['lightTheme'].lynxBlue },
                  ]}
                >
                  {Strings.VIEW_FULL}
                </Text>
                <Icon
                  type={'antdesign'}
                  name={'right'}
                  color={colors['lightTheme'].lynxBlue}
                  size={14}
                  style={[globalStyles.mT2]}
                />
              </TouchableOpacity>
            </>
          )}
        </View>
      </View>
      {isTeamMemberPresent && (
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
                {getFormattedName(
                  salesLeaderBoardRes.data?.teamMember?.name || ''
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
          <TouchableOpacity
            style={[globalStyles.flexRowAlCenter, globalStyles.gap6]}
            onPress={onPressViewAll}
          >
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
          </TouchableOpacity>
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
