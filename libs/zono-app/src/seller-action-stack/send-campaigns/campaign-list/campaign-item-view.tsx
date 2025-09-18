import React, { useCallback, useMemo } from 'react';
import { View, Image } from 'react-native';
import moment from 'moment';
import { isEmpty } from 'lodash';
import { SVGS } from '../../../assets';
import { Text, TouchableEvent } from '../../../common';
import Icon from 'react-native-easy-icon';
import { getMetricValue } from '../../../helpers';
import { colors, globalStyles } from '../../../styles';
import { CampaignItem, TrackEventType } from '@zonofi/seller-rtk-store';
import { Strings } from '../../../locales';

interface CampaignItemProps {
  item: CampaignItem;
  index: number;
  onCampaignItemPress: (item: CampaignItem) => void;
  showTargetCount?: boolean;
  needHorizontalSpace?: boolean;
}

const statusStyles: Record<
  string,
  { backgroundColor: string; textColor: string }
> = {
  Published: {
    backgroundColor: colors['lightTheme'].honeyDew,
    textColor: colors['lightTheme'].checkGreen,
  },
  Ended: {
    backgroundColor: colors['lightTheme'].lightIceBlue,
    textColor: colors['lightTheme'].brandiesBlue,
  },
  'Not Published': {
    backgroundColor: colors['lightTheme'].lightCream,
    textColor: colors['lightTheme'].goldenYellow,
  },
};

const audienceTypeStyle: Record<
  string,
  { backgroundColor: string; textColor: string; title: string }
> = {
  static: {
    backgroundColor: colors['lightTheme'].magnoliaWhite,
    textColor: colors['lightTheme'].royalViolet,
    title: 'Standard Campaign',
  },
  dynamic: {
    backgroundColor: colors['lightTheme'].lightCream,
    textColor: colors['lightTheme'].darkMustard,
    title: 'Segment Campaign',
  },
  ctwa: {
    backgroundColor: colors['lightTheme'].lightIceBlue,
    textColor: colors['lightTheme'].brandiesBlue,
    title: 'CTWA Campaign',
  },
};

export const CampaignItemView: React.FC<CampaignItemProps> = ({
  item,
  onCampaignItemPress = () => {},
  showTargetCount = true,
  needHorizontalSpace = true,
}) => {
  const returnTargetCount = useCallback((dotString?: string) => {
    return (
      <Text
        style={[
          globalStyles.ttHovesMedium12,
          { color: colors['lightTheme'].textSecondary },
        ]}
        numberOfLines={2}
      >
        {`${dotString ? `${dotString} ` : ''}${Strings.TARGETS}: ${getMetricValue(
          item?.customersCount
        )}`}
      </Text>
    );
  }, []);

  const currentStatus = useMemo(() => {
    return statusStyles[item?.status] ?? statusStyles['Not Published'];
  }, [item?.status]);

  const audienceType = useMemo(() => {
    if (item?.isCTWAEnabled) {
      return audienceTypeStyle['ctwa'];
    }
    return item?.audienceType && audienceTypeStyle[item.audienceType]
      ? audienceTypeStyle[item.audienceType]
      : audienceTypeStyle['static'];
  }, [item?.audienceType, item?.isCTWAEnabled]);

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
        eventType={TrackEventType.SELECTS_CAMPAIGN}
        onPress={() => onCampaignItemPress(item)}
        style={[{ backgroundColor: colors['lightTheme'].white }]}
      >
        <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
          {/* Left image */}
          <View style={[globalStyles.flexRow]}>
            {!isEmpty(item?.assets) ? (
              <Image
                source={{
                  uri: `${item?.assets?.[0]?.source}?timestamp=${new Date().getTime()}`,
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

            {/* Right content */}
            <View
              style={[
                globalStyles.flexColumn,
                globalStyles.pH12,
                globalStyles.justifyContentSpcbtwn,
                globalStyles.alignItemsFlexStart,
              ]}
            >
              {/* Title + dates */}
              <View>
                <View style={[globalStyles.flexRow, globalStyles.gap2]}>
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
                  {item?.isCTWAEnabled && <SVGS.FacebookIcon />}
                </View>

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
                        ).format('MMM DD, hh A')} - ${moment(
                          item?.endDate,
                          'DD-MM-YYYY HH:mm:ss'
                        ).format('MMM DD, YYYY hh:mm A')}`}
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
                          .format('MMM DD, YYYY')
                          ?.trim()}
                      </Text>
                      {showTargetCount &&
                        returnTargetCount(` ${Strings.DOT_SEPERATOR_M} `)}
                    </View>
                  )}
                </View>
              </View>

              {/* Tags */}
              <View style={[globalStyles.flexRowAlCenter, globalStyles.gap4]}>
                <View
                  style={[
                    globalStyles.alignSelfFlexStart,
                    globalStyles.pH4,
                    globalStyles.pV2,
                    globalStyles.borderRd4,
                    { backgroundColor: audienceType.backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: audienceType.textColor },
                    ]}
                  >
                    {audienceType.title}
                  </Text>
                </View>
                <View
                  style={[
                    globalStyles.alignSelfFlexStart,
                    globalStyles.pH4,
                    globalStyles.pV2,
                    globalStyles.borderRd4,
                    { backgroundColor: currentStatus.backgroundColor },
                  ]}
                >
                  <Text
                    style={[
                      globalStyles.ttHovesMedium12,
                      { color: currentStatus.textColor },
                    ]}
                  >
                    {item?.status}
                  </Text>
                </View>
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
    </View>
  );
};
