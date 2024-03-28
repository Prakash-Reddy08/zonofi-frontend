import { Skeleton } from '@rneui/themed';
import {
  CumulativeCampaignDetails,
  dispatch,
  getCampaigns,
  getLinkedWorkspaces,
  getWorkspaceId,
  updateSelectedPrincipal,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, ScrollView, Text, TouchableOpacity, View } from 'react-native';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { useNavigation } from '@react-navigation/native';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.9;

interface Props {}

export const PromotionsView: React.FC<Props> = () => {
  const campaigns = useAppSelector(getCampaigns);
  const navigation = useNavigation();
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
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.HOME_SCREEN,
    });
  };

  return (
    <>
      {campaigns?.length > 0 ? (
        <ScrollView
          style={[globalStyles.mT16]}
          contentContainerStyle={{ gap: 12, alignItems: 'center' }}
        >
          {campaigns?.map((campaign, index) => (
            <TouchableOpacity
              activeOpacity={1}
              onPress={() => {
                handleCampaign(campaign);
              }}
            >
              <Image
                key={index}
                source={{ uri: campaign.imgUrl }}
                style={[
                  {
                    borderRadius: 4,
                    width: IMAGE_DIMENTION,
                    aspectRatio: 17 / 14,
                  },
                ]}
                resizeMode="contain"
              />
            </TouchableOpacity>
          ))}
        </ScrollView>
      ) : (
        <View
          style={[globalStyles.flex1, globalStyles.flexColAlCenterJcCenter]}
        >
          <Text
            style={[
              globalStyles.ttHovesMedium16,
              { color: colors['lightTheme'].textPrimary },
            ]}
          >
            No Campaign Found
          </Text>
        </View>
      )}
    </>
  );
};
