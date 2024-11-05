import React from 'react';
import { View, Image, TouchableOpacity } from 'react-native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import { colors, globalStyles } from '../../styles';
import { ACTUAL_WIDTH, Strings } from '../../constants';
import { Text } from '../../common';
import { SVGS } from '../../assets';
import Icon from 'react-native-easy-icon';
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
        globalStyles.p16,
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

        <View style={[globalStyles.pH12, { maxWidth: ACTUAL_WIDTH * 0.625 }]}>
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              globalStyles.mB4,
              { color: colors['lightTheme'].secondaryBlack },
            ]}
            numberOfLines={2}
          >
            {item?.name}
          </Text>

          <Text
            style={[
              globalStyles.ttHovesRegular12,
              globalStyles.mB4,
              { color: colors['lightTheme'].textSecondary },
            ]}
            numberOfLines={2}
          >
            {item?.description}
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
            } ${Strings.PRODUCTS}: ${
              item?.productVariants?.length < 10
                ? `0${item?.productVariants?.length}`
                : item?.productVariants?.length
            }`}
          </Text>
        </View>
      </View>

      <Icon
        type="entypo"
        name="chevron-thin-right"
        size={20}
        color={colors['lightTheme'].textSecondaryGRey}
      />
    </TouchableOpacity>
  );
};
