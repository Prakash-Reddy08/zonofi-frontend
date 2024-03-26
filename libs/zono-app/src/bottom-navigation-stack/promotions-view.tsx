import { Skeleton } from '@rneui/themed';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, ScrollView, TouchableOpacity } from 'react-native';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.9;

interface Props {
  onPressPromotion: () => void;
}

export const PromotionsView: React.FC<Props> = ({ onPressPromotion }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  React.useEffect(() => {
    fetchCampaigns({
      workspaceId,
    });
  }, []);

  return (
    <ScrollView
      style={[globalStyles.mT16]}
      contentContainerStyle={{ gap: 12, alignItems: 'center' }}
    >
      {campaignsRes.isError || campaignsRes.isFetching
        ? Array(2)
            .fill(0)
            .map((_, index) => (
              <Skeleton
                key={index}
                width={IMAGE_DIMENTION}
                height={IMAGE_DIMENTION}
                style={[
                  globalStyles.borderRd16,
                  {
                    backgroundColor: colors['lightTheme'].grey25Opacity,
                  },
                ]}
                skeletonStyle={{
                  backgroundColor: colors['lightTheme'].grey50Opacity,
                }}
              />
            ))
        : campaignsRes.data?.map((campaignUrl, index) => (
            <TouchableOpacity onPress={onPressPromotion}>
              <Image
                key={index}
                source={{ uri: campaignUrl }}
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
  );
};
