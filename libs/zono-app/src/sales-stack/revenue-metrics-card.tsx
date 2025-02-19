import {
  getWorkspaceId,
  useAppSelector,
  useRevenueReportMutation,
} from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { colors, globalStyles } from '../styles';
import { ScrollView, View } from 'react-native';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { PNGS, SVGS } from '../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { useFocusEffect } from '@react-navigation/native';
import { IconInfoBox } from '../bottom-navigation-stack';
import { Image } from 'react-native';
import { Text } from '../common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';
import { Strings } from '../locales';

interface RevenueMetricsCardProps {
  isRefetch: boolean;
}
const IMAGE_SIZE = 36;

export const RevenueMetricsCard: React.FC<RevenueMetricsCardProps> = ({
  isRefetch,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const [fetchRevenueReport, revenueReportResponse] =
    useRevenueReportMutation();

  const workspaceId = useAppSelector(getWorkspaceId);
  const getData = () => {
    fetchRevenueReport({
      revenueDate: moment().format('yyyy-MM-DD'),
      sellerWorkspaceId: workspaceId,
    });
  };

  const getPercentage = (value: string | number, type: 'Month' | 'Year') => {
    const percentValue = Number(value);

    const isUp = percentValue > 0 ? true : false;
    const getStyle = (isUp: boolean) => {
      const upStyle = {
        textColor: colors['lightTheme'].tropicteal87Opacity,
        iconColor: colors['lightTheme'].tropicteal,
        bgColor: colors['lightTheme'].green10,
        iconName: 'arrow-top-right',
      };
      const downStyle = {
        textColor: colors['lightTheme'].fieryRed87Opacity,
        iconColor: colors['lightTheme'].fieryRed,
        bgColor: colors['lightTheme'].red10,
        iconName: 'arrow-bottom-left',
      };
      if (isUp) {
        return upStyle;
      }
      return downStyle;
    };
    return (
      <View style={[globalStyles.flexRow, globalStyles.gap4]}>
        <View
          style={[
            globalStyles.p2,
            globalStyles.borderRd100,
            globalStyles.mR2,
            {
              backgroundColor: getStyle(isUp).bgColor,
            },
          ]}
        >
          <Icon
            name={getStyle(isUp).iconName}
            type="material-community"
            size={12}
            color={getStyle(isUp).iconColor}
          />
        </View>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            { color: getStyle(isUp).textColor },
          ]}
        >
          {Math.abs(percentValue || 0)?.toFixed(1)}%
        </Text>
        <Text
          style={[
            globalStyles.ttHovesMedium12,
            {
              color: colors['lightTheme'].grey87Opacity,
            },
          ]}
        >
          {isUp ? 'Up' : 'Down'} from Last {type}
        </Text>
      </View>
    );
  };
  const revenueMetrics = React.useMemo(
    () => [
      {
        icon: (
          <Image
            source={PNGS.RuppeeIcon}
            style={{ height: IMAGE_SIZE, width: IMAGE_SIZE }}
          />
        ),
        headerText: Strings.REVENUE,
        subHeaderText: `${
          revenueReportResponse?.data?.financialYear
            ? `FY ${revenueReportResponse?.data?.financialYear}`
            : ''
        } `,
        percentView: getPercentage(
          revenueReportResponse?.data?.revenueFY?.percentIncrease,
          'Year'
        ),
        subText: getCalculatedAmount(
          String(
            (revenueReportResponse?.data?.revenueFY?.totalValue || 0) / 100
          )
        ),
      },
      {
        icon: (
          <Image
            source={PNGS.RuppeeIcon}
            style={{ height: IMAGE_SIZE, width: IMAGE_SIZE }}
          />
        ),
        headerText: Strings.REVENUE,
        subHeaderText: `${Strings.CURRENT_MONTH} (${moment().format('MMM')})`,
        subText: getCalculatedAmount(
          String(
            (revenueReportResponse?.data?.revenueCurrentMonth?.totalValue ||
              0) / 100
          )
        ),
        percentView: getPercentage(
          revenueReportResponse?.data?.revenueCurrentMonth?.percentIncrease,
          'Month'
        ),
      },
      {
        icon: <SVGS.TVOrange />,
        headerText: Strings.AOV,
        subHeaderText: `FY ${revenueReportResponse?.data?.financialYear}`,
        subText: getCalculatedAmount(
          String((revenueReportResponse?.data?.aovFY?.avgTotalValue || 0) / 100)
        ),
        percentView: getPercentage(
          revenueReportResponse?.data?.aovFY?.percentIncrease,
          'Year'
        ),
      },
      {
        icon: <SVGS.TVOrange />,
        headerText: Strings.AOV,
        subHeaderText: `${Strings.CURRENT_MONTH} (${moment().format('MMM')})`,
        subText: getCalculatedAmount(
          String(
            (revenueReportResponse?.data?.aovCurrentMonth?.avgOrderValue || 0) /
              100
          )
        ),
        percentView: getPercentage(
          revenueReportResponse?.data?.aovCurrentMonth?.percentIncrease,
          'Month'
        ),
      },
    ],
    [revenueReportResponse]
  );

  useFocusEffect(
    React.useCallback(() => {
      getData();
    }, [])
  );

  React.useEffect(() => {
    if (isRefetch) {
      getData();
    }
  }, [isRefetch]);

  return (
    <View style={[globalStyles.gap12]}>
      <Text
        style={[
          globalStyles.ttHovesDemiBold10,
          globalStyles.lineHeight18,
          globalStyles.letterSpaceOneAndtwoTenth,
          globalStyles.mH16,
          {
            color: colors['lightTheme'].primaryTextBlack,
          },
        ]}
      >
        {Strings.REVENUE_METRICS}
      </Text>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        scrollEnabled={true}
      >
        <View
          style={[globalStyles.pB10, globalStyles.mR20, globalStyles.flexRow]}
        >
          {revenueMetrics.map((item, index) => {
            if (revenueReportResponse.isLoading) {
              return (
                <ShimmerView
                  height={ACTUAL_HEIGHT * 0.15}
                  width={ACTUAL_WIDTH * 0.54}
                  visible={false}
                  shimmerStyle={[globalStyles.mL16, globalStyles.borderRd16]}
                />
              );
            } else {
              return (
                <IconInfoBox
                  key={index}
                  Icon={item.icon}
                  containerStyles={[
                    globalStyles.flex1,
                    globalStyles.mL16,
                    { minWidth: undefined },
                  ]}
                  headerStyle={[globalStyles.flex1, globalStyles.gap16]}
                  headerTextStyle={{
                    maxWidth: undefined,
                    color: colors['lightTheme'].primaryTextBlack,
                  }}
                  headerText={item.headerText}
                  subHeaderText={item.subHeaderText}
                  subText={item.subText}
                  subTextColor={colors['lightTheme'].primaryTextBlack}
                  isShowSubSubView={true}
                  subSubView={item.percentView}
                  isLoading={false}
                />
              );
            }
          })}
        </View>
      </ScrollView>
    </View>
  );
};
