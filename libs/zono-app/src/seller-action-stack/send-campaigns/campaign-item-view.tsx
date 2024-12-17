import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';
import { Divider, Text } from '../../common';
import { getMetricValue } from '../../helpers';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { CampaignItem } from '@zonofi/seller-rtk-store';

interface CampaignItemProps {
  item: CampaignItem;
  index: number;
  onCampaignItemPress: (item: CampaignItem) => void;
  showRowMetrics?: boolean;
  showTargetCount?: boolean;
  needHorizontalSpace?: boolean;
  showFullMetrics?: boolean;
}

export const CampaignItemView: React.FC<CampaignItemProps> = ({
  item,
  onCampaignItemPress = () => {},
  showRowMetrics = false,
  showTargetCount = true,
  needHorizontalSpace = true,
  showFullMetrics = false,
}) => {
  const metricsData = showRowMetrics
    ? [
        {
          id: 0,
          title: Strings.SENT,
          value: getMetricValue(item?.metric?.sent),
        },
        {
          id: 1,
          title: Strings.IMPRESSION,
          value: getMetricValue(item?.metric?.impressions),
        },
        {
          id: 2,
          title: Strings.ENGAGED,
          value: getMetricValue(item?.metric?.engaged),
        },
        {
          id: 3,
          title: Strings.ORDERED,
          value: getMetricValue(item?.metric?.ordered),
        },
      ]
    : [
        {
          id: 0,
          title: Strings.SENT,
          value: 'None',
          icon: (
            <SVGS.BlueTick
              //@ts-ignore
              width={16}
              height={16}
            />
          ),
        },
        {
          id: 1,
          title: Strings.IMPRESSION,
          value: 'None',
          icon: (
            <SVGS.ImpressionBlue
              //@ts-ignore
              width={16}
              height={16}
            />
          ),
        },
        {
          id: 2,
          title: Strings.ENGAGED,
          value: 'None',
          icon: (
            <SVGS.EngagedPurple
              //@ts-ignore
              width={16}
              height={16}
            />
          ),
        },
        {
          id: 3,
          title: Strings.ORDERED,
          value: 'None',
          icon: (
            <SVGS.OrderedGreen
              //@ts-ignore
              width={16}
              height={16}
            />
          ),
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
      {showRowMetrics && (
        <View>
          <Divider
            style={[
              globalStyles.mV12,
              {
                backgroundColor: colors['lightTheme'].cloudedPearl,
                height: 1.5,
              },
            ]}
          />
          <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
            {metricsData?.map((metric, index) => {
              return (
                <>
                  <View key={index} style={[globalStyles.flexRow]}>
                    <Text
                      style={[
                        globalStyles.ttHovesRegular12,
                        { color: colors['lightTheme'].dimGray },
                      ]}
                    >{`${metric.title}: `}</Text>
                    <Text
                      style={[
                        globalStyles.ttHovesMedium12,
                        { color: colors['lightTheme'].dimGray },
                      ]}
                    >
                      {metric.value}
                    </Text>
                  </View>
                  {index < metricsData.length - 1 && (
                    <Text>{Strings.DOT_SEPERATOR_M}</Text>
                  )}
                </>
              );
            })}
          </View>
        </View>
      )}
      {showFullMetrics && (
        <View>
          <Divider
            style={[
              globalStyles.mV12,
              {
                backgroundColor: colors['lightTheme'].cloudedPearl,
                height: 1.5,
              },
            ]}
          />
          <View style={{ gap: 12 }}>
            {metricsData?.map((metric, index) => (
              <View
                key={index}
                style={[globalStyles.flexRowAlCenterJcSpaceBetn]}
              >
                <View style={[globalStyles.flexRowAlCenter]}>
                  {metric?.icon}
                  <Text
                    style={[
                      globalStyles.ttHovesMedium14,
                      globalStyles.mL8,
                      { color: colors['lightTheme'].black },
                    ]}
                  >
                    {metric?.title}
                  </Text>
                </View>

                <Text
                  style={[
                    globalStyles.ttHovesRegular12,
                    { color: colors['lightTheme'].textSecondary },
                  ]}
                >
                  {metric?.value}
                </Text>
              </View>
            ))}
          </View>
        </View>
      )}
    </TouchableOpacity>
  );
};
