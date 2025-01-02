import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../../assets';
import Icon from 'react-native-easy-icon';
import { Text } from '../../../common';
import { getMetricValue } from '../../../helpers';
import { colors, globalStyles } from '../../../styles';
import { ACTUAL_WIDTH, Strings, ZONOAPPROUTES } from '../../../constants';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import { MetricTimeCard } from './metric-time-card';
import { useNavigation } from '@react-navigation/native';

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

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onCampaignItemPress(item)}
      style={[
        globalStyles.flex1,
        needHorizontalSpace && globalStyles.mH16,
        globalStyles.mB8,
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white },
      ]}
    >
      <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
        <View style={[globalStyles.flexRow]}>
          {!isEmpty(item?.assets) && item?.assets?.[0]?.source ? (
            <Image
              source={{ uri: item?.assets?.[0].source }}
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
            style={[globalStyles.flexColAlCenterJcSpaceBetn, globalStyles.pH12]}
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

              <View style={[globalStyles.flexRowAlCenter]}>
                <Text
                  style={[
                    globalStyles.ttHovesMedium12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {moment(item?.createdDate).format('MMMM DD, YYYY')}
                </Text>
                {showTargetCount && (
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: colors['lightTheme'].textSecondary },
                    ]}
                    numberOfLines={2}
                  >
                    {` ${Strings.DOT_SEPERATOR_M} ${`${
                      Strings.TARGETS
                    }: ${getMetricValue(item?.customersCount)}`}`}
                  </Text>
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
      <MetricTimeCard metricsData={metricsData} />
    </TouchableOpacity>
  );
};
