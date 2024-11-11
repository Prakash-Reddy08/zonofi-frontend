import React, { useState } from 'react';
import { Carousal } from './carousel';
import {
  CumulativeCampaignDetails,
  dispatch,
  getCampaigns,
  updateSelectedPrincipal,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { View } from 'react-native';
import { CarouselItem } from './carousel-item';
import { ZONOAPPROUTES } from '../../constants';
import { globalStyles } from '../../styles';
import { useNavigation } from '@react-navigation/native';

interface CampaignCarouselWidgetProps {
  isLoading: boolean;
  isShowCampaign: boolean;
}

export const CampaignCarouselWidget: React.FC<CampaignCarouselWidgetProps> = ({
  isLoading,
  isShowCampaign,
}) => {
  const navigation = useNavigation();
  const campaigns = useAppSelector(getCampaigns);
  const [paginationIndex, setPaginationIndex] = useState(1);

  const handleCampaign = (campaign: CumulativeCampaignDetails) => {
    dispatch(
      updateSelectedPrincipal({
        customerName: campaign.spaceName,
        id: campaign?.id,
        inviteId: campaign?.inviteId,
        principalWorkspaceId: campaign?.principalWorkspaceId,
        spaceName: campaign?.spaceName,
        workspaceId: campaign?.clientWorkspaceId,
        profilePic: campaign?.profilePic,
        customerCode: campaign?.customerCode,
      })
    );
    //@ts-ignore
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  if (!isShowCampaign) return null;

  const RenderItem = ({
    campaign,
    index,
  }: {
    campaign: CumulativeCampaignDetails;
    index: number;
  }) => {
    return (
      <View style={[globalStyles.flex1, globalStyles.mL4per]}>
        <CarouselItem
          isLoading={isLoading}
          key={index}
          index={index}
          img={{ uri: campaign.imgUrl }}
          handlePress={() => handleCampaign(campaign)}
        />
      </View>
    );
  };

  return (
    <View style={[globalStyles.flex1, globalStyles.mT14]}>
      <Carousal
        dataItem={isLoading ? Array(2).fill(0) : campaigns}
        renderItem={({ item: campaign, index }) => (
          <RenderItem campaign={campaign} index={index} />
        )}
        onSnapToItem={(index) => setPaginationIndex(index)}
        currentIndex={paginationIndex}
        requirePagination={!isLoading}
        paginationStyle={[globalStyles.homePageStyle]}
      />
    </View>
  );
};
