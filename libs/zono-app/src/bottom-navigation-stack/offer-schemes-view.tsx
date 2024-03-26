import { Skeleton } from '@rneui/themed';
import {
  getWorkspaceId,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, ScrollView, TouchableOpacity } from 'react-native';
import { ACTUAL_WIDTH } from '../constants';
import { colors, globalStyles } from '../styles';
import { PNGS } from '../assets';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.9;

interface Props {
  imgUrl: any;
  onPressScheme: () => void;
}

export const OfferSchemesView: React.FC<Props> = ({
  imgUrl,
  onPressScheme,
}) => {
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
      {false
        ? Array(2)
            .fill(0)
            .map((_, index) => (
              <Skeleton
                key={index}
                width={IMAGE_DIMENTION}
                height={IMAGE_DIMENTION * 0.6}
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
        : Array(3)
            .fill(0)
            .map((_, index) => (
              <TouchableOpacity onPress={onPressScheme}>
                <Image
                  key={index}
                  source={imgUrl}
                  style={[
                    {
                      borderRadius: 4,
                      width: IMAGE_DIMENTION,
                      aspectRatio: 9 / 4,
                      height: IMAGE_DIMENTION * 0.46,
                    },
                  ]}
                  resizeMode="contain"
                />
              </TouchableOpacity>
            ))}
    </ScrollView>
  );
};
