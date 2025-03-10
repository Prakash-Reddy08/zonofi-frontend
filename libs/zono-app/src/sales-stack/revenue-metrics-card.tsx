import React from 'react';
import { ScrollView, View, Image } from 'react-native';
import { RevenueReportResponse } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { colors, globalStyles } from '../styles';
import Icon from 'react-native-easy-icon';
import { PNGS, SVGS } from '../assets';
import { ACTUAL_HEIGHT, ACTUAL_WIDTH, Strings } from '../constants';
import { getCalculatedAmount } from '@zonofi/common';
import { IconInfoBox } from '../bottom-navigation-stack';
import { Text } from '../common';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';
import LinearGradient from 'react-native-linear-gradient';

interface RevenueMetricsCardProps {
  revenueMetricsData: RevenueReportResponse;
  isLoading?: boolean;
}
const IMAGE_SIZE = 36;

export const RevenueMetricsCard: React.FC<RevenueMetricsCardProps> = ({
  revenueMetricsData,
  isLoading,
}) => {
  const ShimmerView = createShimmerPlaceholder(LinearGradient);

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
          revenueMetricsData?.financialYear
            ? `FY ${revenueMetricsData?.financialYear}`
            : ''
        } `,
        percentView: getPercentage(
          Number(revenueMetricsData?.revenueFY?.percentIncrease),
          'Year'
        ),
        subText: getCalculatedAmount(
          String((revenueMetricsData?.revenueFY?.totalValue || 0) / 100)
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
            (revenueMetricsData?.revenueCurrentMonth?.totalValue || 0) / 100
          )
        ),
        percentView: getPercentage(
          Number(revenueMetricsData?.revenueCurrentMonth?.percentIncrease),
          'Month'
        ),
      },
      {
        icon: <SVGS.TVOrange />,
        headerText: Strings.AOV,
        subHeaderText: `FY ${revenueMetricsData?.financialYear}`,
        subText: getCalculatedAmount(
          String((revenueMetricsData?.aovFY?.avgTotalValue || 0) / 100)
        ),
        percentView: getPercentage(
          Number(revenueMetricsData?.aovFY?.percentIncrease),
          'Year'
        ),
      },
      {
        icon: <SVGS.TVOrange />,
        headerText: Strings.AOV,
        subHeaderText: `${Strings.CURRENT_MONTH} (${moment().format('MMM')})`,
        subText: getCalculatedAmount(
          String(
            (revenueMetricsData?.aovCurrentMonth?.avgOrderValue || 0) / 100
          )
        ),
        percentView: getPercentage(
          Number(revenueMetricsData?.aovCurrentMonth?.percentIncrease),
          'Month'
        ),
      },
    ],
    [revenueMetricsData]
  );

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
            if (isLoading) {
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
