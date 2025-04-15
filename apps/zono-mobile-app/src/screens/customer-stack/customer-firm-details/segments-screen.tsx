import React, { useEffect, useRef } from 'react';
import {
  colors,
  CustomerStackNavProps,
  ScreenWrapper,
  Strings,
  TopHeader,
  useGetHeaderText,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import { SegmentsTagGroup } from './segments-tag-group';
import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';

export type ChannelItem = {
  id: string;
  channelName: string;
  type: string;
  folderId: string;
};

export type TagGroup = {
  title: string;
  data: ChannelItem[];
};

export const SegmentsScreen: React.FC<
  CustomerStackNavProps<'SegmentsScreen'>
> = ({ navigation, route }) => {
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { customerId, customerCode, channelName } = channel || {};

  const tagGroupsRef = useRef<TagGroup[]>([]);

  const [getCustomerDetails] =
    useLazySearchCustomerQuery();

  const convertToTagGroups = (response: any): TagGroup[] => {
    const result: TagGroup[] = [];

    for (const key in response) {
      const value = response[key];
      if (key == 'routes' || key == 'segments') {
        result.push({
          title: key.charAt(0).toUpperCase() + key.slice(1),
          data: value,
        });
      }
    }
    return result.reverse();
  };

  const fetchData = async () => {
    const response = await getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: customerId?.toString(),
      customerCode: customerCode,
      includeInactive: true,
      includeCFA: true,
    });
    tagGroupsRef.current = convertToTagGroups(response.data);

    forceUpdate();
  };

  const forceUpdate = React.useReducer(() => ({}), {})[1] as () => void;

  useEffect(() => {
    fetchData();
  }, []);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.SEGMENTS_HEADERTEXT}
        onGoBack={onGoBack}
        subHeaderText={channelName || ""}
      />
      <FlashList
        data={tagGroupsRef.current}
        keyExtractor={(item) => item.title}
        estimatedItemSize={20}
        renderItem={({ item }) => (
          <SegmentsTagGroup title={item.title} data={item.data} />
        )}
      />
    </ScreenWrapper>
  );
};
