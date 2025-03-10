import React from 'react';
import { StyleProp, TouchableOpacity, View, ViewStyle } from 'react-native';
import { SalesLeaderBoardRes } from '@zonofi/seller-rtk-store';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import { SVGS } from '../assets';
import { Avatar, EmptyStateView, Text } from '../common';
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
import { DateRangeInString } from '../types';
import Icon from 'react-native-easy-icon';
import { useNavigation } from '@react-navigation/native';
import { getFormattedName } from '../helpers';
const ShimmerView = createShimmerPlaceholder(LinearGradient);

interface SalesLeaderBoardProps {
  dateRange: DateRangeInString;
  salesLeaderBoard: SalesLeaderBoardRes;
  isLoading?: boolean;
}

export const SalesLeaderBoard: React.FC<SalesLeaderBoardProps> = ({
  dateRange,
  salesLeaderBoard,
  isLoading,
}) => {
  const navigation = useNavigation();

  const filteredData = React.useMemo(() => {
    return (
      salesLeaderBoard?.data?.filter(
        (salesPerson) => Number(salesPerson?.totalValue) > 0
      ) || []
    );
  }, [salesLeaderBoard]);

  const isTeamMemberPresent = !isEmpty(salesLeaderBoard?.teamMember);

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
              filteredData?.length < 3
                ? globalStyles.flexRowAlCenterJcSpaceAr
                : globalStyles.flexRowAlCenterJcSpaceBetn,
              globalStyles.gap24,
              globalStyles.pH10,
            ]}
          >
            {isLoading ? (
              <ShimmerView
                height={ACTUAL_HEIGHT * 0.1}
                width={ACTUAL_WIDTH * 0.8}
                visible={false}
                shimmerStyle={{ marginVertical: 10, borderRadius: 12 }}
              />
            ) : !filteredData.length ? (
              <EmptyStateView
                headerText={Strings.NO_DATA_FOUND.slice(0, -1)}
                isIcon={false}
                containerStyle={[
                  globalStyles.alCentJcCenter,
                  {
                    backgroundColor: colors['lightTheme'].frenchPassBlue,
                  },
                ]}
                headerStyle={[globalStyles.alCentJcCenter, {}]}
              />
            ) : (
              filteredData?.slice(0, 3).map((data, index) => (
                <View
                  key={index}
                  style={[globalStyles.gap24, globalStyles.alCentJcCenter]}
                >
                  <View>
                    <Avatar
                      title={data.name}
                      size={65}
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
                      style={[globalStyles.posAbsolute, { top: 50, left: 21 }]}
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
        </View>
      </View>
      <View
        style={[
          globalStyles.flexRowAlCenterJcSpaceBetn,
          !isTeamMemberPresent && globalStyles.justifyContentCenter,
          globalStyles.borderWidth1,
          globalStyles.pH20,
          globalStyles.pV16,
          globalStyles.bottomBorderR16,
          { backgroundColor: '#00445D' },
        ]}
      >
        {isLoading ? (
          <ShimmerView
            height={ACTUAL_HEIGHT * 0.04}
            width={ACTUAL_WIDTH * 0.8}
            visible={false}
            shimmerStyle={{ borderRadius: 12 }}
          />
        ) : (
          <>
            {isTeamMemberPresent && (
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap8]}>
                <StarView value={salesLeaderBoard?.teamMember?.position} />
                <Avatar
                  title={salesLeaderBoard?.teamMember?.name}
                  labelStyles={[globalStyles.ttHovesDemiBold16]}
                />
                <View style={[globalStyles.gap4]}>
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      { color: colors['lightTheme'].white },
                    ]}
                  >
                    {getFormattedName(salesLeaderBoard?.teamMember?.name || '')}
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
                          salesLeaderBoard?.teamMember?.totalValue || '0'
                        ) / 100
                      )
                    )}
                  </Text>
                </View>
              </View>
            )}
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
                {isTeamMemberPresent ? Strings.VIEW_ALL : Strings.VIEW_FULL}
              </Text>
              <Icon
                type={'antdesign'}
                name={'right'}
                color={colors['lightTheme'].orange}
                size={18}
              />
            </TouchableOpacity>
          </>
        )}
      </View>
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
