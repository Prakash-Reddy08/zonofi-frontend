import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../assets';
import { Divider, Text } from '../../common';
import Icon from 'react-native-easy-icon';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';

interface CampaignItemProps {
  item: CampaignItem;
  index: number;
  onCampaignItemPress: (item: CampaignItem) => void;
  showMetrics?: boolean;
}

export const CampaignItemView: React.FC<CampaignItemProps> = ({
  item,
  onCampaignItemPress = () => {},
  showMetrics = false,
}) => {
  const metricsData = showMetrics && [
    {
      title: Strings.SENT,
      value:
        item?.metric?.sent > 9
          ? item?.metric?.sent
          : `0${item?.metric?.sent ?? 0}`,
    },
    {
      title: Strings.IMPRESSION,
      value:
        item?.metric?.impressions > 9
          ? item?.metric?.impressions
          : `0${item?.metric?.impressions ?? 0}`,
    },
    {
      title: Strings.ENGAGED,
      value:
        item?.metric?.engaged > 9
          ? item?.metric?.engaged
          : `0${item?.metric?.engaged ?? 0}`,
    },
    {
      title: 'Ordered',
      value:
        item?.metric?.ordered > 9
          ? item?.metric?.ordered
          : `0${item?.metric?.ordered ?? 0}`,
    },
  ];

  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => onCampaignItemPress(item)}
      style={[
        globalStyles.mH16,
        globalStyles.mB8,
        globalStyles.pH12,
        globalStyles.pV16,
        globalStyles.borderRd12,
        { backgroundColor: colors['lightTheme'].white, flex: 1 },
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
            <View style={[{ maxWidth: ACTUAL_WIDTH * 0.625 }]}>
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

              <Text
                style={[
                  globalStyles.ttHovesMedium12,
                  { color: colors['lightTheme'].textSecondary },
                ]}
                numberOfLines={2}
              >
                {`${moment(item?.createdDate).format('MMMM DD, YYYY')} ${
                  Strings.DOT_SEPERATOR_M
                } ${Strings.CUSTOMERS}: ${
                  item?.customersCount < 9
                    ? `0${item?.customersCount}`
                    : item?.customersCount
                }`}
              </Text>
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
      {showMetrics && (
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
            {metricsData &&
              metricsData?.map((metric, index) => {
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
    </TouchableOpacity>
  );
};
