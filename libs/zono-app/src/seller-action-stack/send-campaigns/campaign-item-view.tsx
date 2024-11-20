import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { colors, globalStyles } from '../../styles';
import Icon from 'react-native-easy-icon';
import { SVGS } from '../../assets';
import { Text } from '../../common';
import { isEmpty } from 'lodash';
import moment from 'moment';

interface CampaignItemProps {
  item: CampaignItem;
  index: number;
  onCampaignItemPress: (item: CampaignItem) => void;
}

export const CampaignItemView: React.FC<CampaignItemProps> = ({
  item,
  onCampaignItemPress = () => {},
}) => {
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
        globalStyles.flexRowAlCenterJcSpaceBetn,
        { backgroundColor: colors['lightTheme'].white, flex: 1 },
      ]}
    >
      <View style={[globalStyles.flexRow]}>
        {!isEmpty(item?.assets) && item?.assets?.[0]?.preview ? (
          <Image
            source={{ uri: item?.assets?.[0].preview }}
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
                item?.customers?.length < 10
                  ? `0${item?.customers?.length}`
                  : item?.customers?.length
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
                backgroundColor: item?.isPublish
                  ? colors['lightTheme'].honeyDew
                  : colors['lightTheme'].lightCream,
              },
            ]}
          >
            <Text
              style={[
                globalStyles.ttHovesMedium12,
                {
                  color: item?.isPublish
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
        color={colors['lightTheme'].textSecondaryGRey}
      />
    </TouchableOpacity>
  );
};
