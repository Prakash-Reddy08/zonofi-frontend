import { Skeleton } from '@rneui/themed';
import {
  getLinkedWorkspaces,
  getWorkspaceId,
  useAppSelector,
  useLazyGetCumulativeCampaignsQuery,
  store,
  dispatch,
  updateSelectedPrincipal,
} from '@zonofi/seller-rtk-store';
import React from 'react';
import { Image, ScrollView, TouchableOpacity } from 'react-native';
import { ACTUAL_WIDTH, ZONOAPPROUTES } from '../constants';
import { colors, globalStyles } from '../styles';
import { PNGS } from '../assets';
import { useNavigation } from '@react-navigation/native';

const IMAGE_DIMENTION = ACTUAL_WIDTH * 0.9;

interface Props {
  imgUrl: any;
}

export const OfferSchemesView: React.FC<Props> = ({ imgUrl }) => {
  const [fetchCampaigns, campaignsRes] = useLazyGetCumulativeCampaignsQuery();
  const workspaceId = useAppSelector(getWorkspaceId);
  const linkedWorkSpaces = getLinkedWorkspaces(store.getState());
  const navigation = useNavigation();
  const onPressScheme = () => {
    dispatch(
      updateSelectedPrincipal({
        customerName: linkedWorkSpaces?.[0].spaceName,
        id: linkedWorkSpaces?.[0]?.id,
        inviteId: linkedWorkSpaces?.[0]?.inviteId,
        principalWorkspaceId: linkedWorkSpaces?.[0]?.principalWorkspaceId,
        spaceName: linkedWorkSpaces?.[0]?.spaceName,
        workspaceId: linkedWorkSpaces?.[0]?.clientWorkspaceId,
        profilePic: linkedWorkSpaces?.[0]?.profilePic,
        customerCode: linkedWorkSpaces?.[0]?.customerCode,
      })
    );
    navigation.navigate(ZONOAPPROUTES.QUICK_LINKS_STACK, {
      screen: ZONOAPPROUTES.PRODUCTS_SCREEN,
      params: {
        id: 1,
      },
    });
  };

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
