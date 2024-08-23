import React from 'react';
import { FlatList, View, Image, TouchableOpacity } from 'react-native';
import { CampaignItem } from '@zonofi/seller-rtk-store';
import {
  ACTUAL_WIDTH,
  colors,
  globalStyles,
  GradientButton,
  Strings,
  SVGS,
  Text,
} from '@zonofi/zono-app';
import Icon from 'react-native-easy-icon';
import { isEmpty } from 'lodash';
import moment from 'moment';

interface SendCampaignListProps {
  data: CampaignItem[];
}

const CampaignItemView = ({ item, index }) => {
  return (
    <TouchableOpacity
      activeOpacity={0.7}
      onPress={() => {}}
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

const CampaignListEmptyComponent = () => {
  return (
    <View style={[globalStyles.flex1, globalStyles.alCentJcCenter]}>
      <Text
        style={[
          globalStyles.ttHovesMedium16,
          globalStyles.mB12,
          { color: colors['lightTheme'].black },
        ]}
      >
        {Strings.NO_CAMPAIGN}
      </Text>
      <Text
        style={[
          globalStyles.ttHovesRegular12,
          globalStyles.mB24,
          {
            color: colors['lightTheme'].darkGrey,
            textAlign: 'center',
            maxWidth: ACTUAL_WIDTH * 0.75,
          },
        ]}
      >
        {Strings.NO_CAMPAIGN_SUB}
      </Text>

      <View>
        <GradientButton
          onPress={() => {}}
          text={Strings.CREATE_CAMPAIGN}
          gradientColor={Object.values(colors['lightTheme'].secondaryGradient)}
          disabled={false}
          isLoading={false}
          containerStyle={[
            globalStyles.pH28,
            globalStyles.alignItemsCenter,
            globalStyles.borderRd10,
            globalStyles.pV14,
          ]}
        />
      </View>
    </View>
  );
};

export const SendCampaignList: React.FC<SendCampaignListProps> = (props) => {
  const { data: CampaignData } = props;
  return (
    <FlatList
      data={CampaignData}
      renderItem={({ item, index }) => (
        <CampaignItemView item={item} index={index} />
      )}
      keyExtractor={(_, index) => `${index}`}
      contentContainerStyle={[
        globalStyles.pT16,
        globalStyles.pB80,
        CampaignData.length === 0 && { flexGrow: 1 },
      ]}
      showsVerticalScrollIndicator={false}
      ListEmptyComponent={() => {
        return <CampaignListEmptyComponent />;
      }}
    />
  );
};
