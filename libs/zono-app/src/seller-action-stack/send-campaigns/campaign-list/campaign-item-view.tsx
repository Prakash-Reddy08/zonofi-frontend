import React, { useCallback } from 'react';
import { View, Image } from 'react-native';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../../assets';
import { Text, TouchableEvent } from '../../../common';
import Icon from 'react-native-easy-icon';
import { getMetricValue } from '../../../helpers';
import { MetricTimeCard } from './metric-time-card';
import { colors, globalStyles } from '../../../styles';
import { CampaignItem, TrackEventType } from '@zonofi/seller-rtk-store';
import { useNavigation } from '@react-navigation/native';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../../../constants';
import { Strings } from '../../../locales';
interface CampaignItemProps {
  item: CampaignItem;
  index: number;
  onCampaignItemPress: (item: CampaignItem) => void;
  showTargetCount?: boolean;
  needHorizontalSpace?: boolean;
}

export const CampaignItemView: React.FC<CampaignItemProps> = ({
  item,
  onCampaignItemPress = () => {},
  showTargetCount = true,
  needHorizontalSpace = true,
}) => {
  const navigation = useNavigation();
  const metricsData = [
    {
      id: 0,
      title: Strings.SENT,
      value: getMetricValue(item?.metric?.sent),
      icon: (
        <SVGS.BlueTick
          //@ts-ignore
          width={16}
          height={16}
        />
      ),
      onPress: () => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
          params: {
            id: item?.id,
            metric: 'Sent',
          },
        });
      },
    },
    {
      id: 1,
      title: Strings.IMPRESSION,
      value: getMetricValue(item?.metric?.impressions),
      icon: (
        <SVGS.ImpressionBlue
          //@ts-ignore
          width={16}
          height={16}
        />
      ),
      onPress: () => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
          params: {
            id: item?.id,
            metric: 'Impression',
          },
        });
      },
    },
    {
      id: 2,
      title: Strings.ENGAGED,
      value: getMetricValue(item?.metric?.engaged),
      icon: (
        <SVGS.EngagedPurple
          //@ts-ignore
          width={16}
          height={16}
        />
      ),
      onPress: () => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
          params: {
            id: item?.id,
            metric: 'Engaged',
          },
        });
      },
    },
    {
      id: 3,
      title: Strings.ORDERED,
      value: getMetricValue(item?.metric?.ordered),
      icon: (
        <SVGS.OrderedGreen
          //@ts-ignore
          width={16}
          height={16}
        />
      ),
      onPress: () => {
        //@ts-ignore
        navigation.navigate(ZONOAPPROUTES.CAMPAIGN_STACK, {
          screen: ZONOAPPROUTES.CAMPAIGN_DETAILS_SCREEN,
          params: {
            id: item?.id,
            metric: 'Ordered',
          },
        });
      },
    },
  ];

  const returnTargetCount = useCallback((dotString?: string) => {
    return (
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].textSecondary },
        ]}
        numberOfLines={2}
      >
        {`${dotString ? `${dotString} ` : ''}${
          Strings.TARGETS
        }: ${getMetricValue(item?.customersCount)}`}
      </Text>
    );
  }, []);

  return (
    <View
      style={[
        globalStyles.flex1,
        needHorizontalSpace && globalStyles.mH16,
        globalStyles.mB8,
        globalStyles.pV16,
        globalStyles.pH12,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <TouchableEvent
        activeOpacity={0.7}
        eventType={TrackEventType.SELECTS_CAMPAIGN}
        onPress={() => onCampaignItemPress(item)}
        style={[{ backgroundColor: colors['lightTheme'].white }]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          <View style={[globalStyles.flexRow]}>
            {!isEmpty(item?.assets) ? (
              <Image
                source={{
                  uri: `${
                    item?.assets?.[0]?.source
                  }?timestamp=${new Date().getTime()}`,
                }}
                style={[globalStyles.campaignImage]}
                resizeMode="cover"
              />
            ) : (
              <View
                style={[
                  globalStyles.campaignImage,
                  globalStyles.alCentJcCenter,
                  { backgroundColor: colors['lightTheme'].grey25Opacity },
                ]}
              >
                <SVGS.Photos />
              </View>
            )}

            <View
              style={[
                globalStyles.flexColAlCenterJcSpaceBetn,
                globalStyles.pH12,
              ]}
            >
              <View style={[{ maxWidth: ACTUAL_WIDTH * 0.55 }]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium16,
                    globalStyles.mB4,
                    { color: colors['lightTheme'].secondaryBlack },
                  ]}
                  numberOfLines={2}
                >
                  {item?.name ?? '-'}
                </Text>

                <View>
                  {item?.startDate && item?.endDate ? (
                    <>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium12,
                          {
                            color: colors['lightTheme'].textSecondary,
                          },
                        ]}
                      >
                        {`${moment(
                          item?.startDate,
                          'DD-MM-YYYY HH:mm:ss'
                        ).format('MMM DD, hh:mm A')} - ${moment(
                          item?.endDate,
                          'DD-MM-YYYY HH:mm:ss'
                        ).format('MMM DD, hh:mm A')}`}
                      </Text>
                      {showTargetCount && returnTargetCount()}
                    </>
                  ) : (
                    <View style={[globalStyles.flexRowAlCenter]}>
                      <Text
                        style={[
                          globalStyles.ttHovesMedium12,
                          { color: colors['lightTheme'].textSecondary },
                        ]}
                      >
                        {moment(item?.createdDate)
                          .format('MMMM DD, YYYY')
                          ?.trim()}
                      </Text>
                      {showTargetCount &&
                        returnTargetCount(` ${Strings.DOT_SEPERATOR_M} `)}
                    </View>
                  )}
                </View>
              </View>

              <View
                style={[
                  globalStyles.alignSelfFlexStart,
                  globalStyles.pH4,
                  globalStyles.pV2,
                  globalStyles.borderRd4,
                  {
                    backgroundColor: item?.publishedDate
                      ? colors['lightTheme'].honeyDew
                      : colors['lightTheme'].lightCream,
                  },
                ]}
              >
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    {
                      color: item?.publishedDate
                        ? colors['lightTheme'].checkGreen
                        : colors['lightTheme'].goldenYellow,
                    },
                  ]}
                >
                  {item?.status}
                </Text>
              </View>
            </View>
          </View>

          <Icon
            type="entypo"
            name="chevron-thin-right"
            size={18}
            color={colors['lightTheme'].dimGray}
            style={[globalStyles.mR4]}
          />
        </View>
      </TouchableEvent>
      <MetricTimeCard metricsData={metricsData} />
    </View>
  );
};
