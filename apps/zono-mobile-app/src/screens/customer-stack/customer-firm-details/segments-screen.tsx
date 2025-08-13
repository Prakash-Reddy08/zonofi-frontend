import React, { useEffect, useRef, useState } from 'react';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AssignSegmentsOrRoutesModal,
  colors,
  CustomerStackNavProps,
  globalStyles,
  ScreenWrapper,
  SegmentsTagGroup,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import {
  CustomerSearchResponse,
  CustomerSegment,
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

export type TagGroup = {
  title: string;
  data: CustomerSegment[];
};

export const SegmentsScreen: React.FC<
  CustomerStackNavProps<'SegmentsScreen'>
> = ({ navigation, route }) => {
  const [backdrop, setBackdrop] = useState(false);
  const [title, setTitle] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { customerId, customerCode, channelName } = channel || {};

  const ShimmerView = createShimmerPlaceholder(LinearGradient);
  const tagGroupsRef = useRef<TagGroup[]>([]);

  const [getCustomerDetails] = useLazySearchCustomerQuery();

  const convertToTagGroups = (response: CustomerSearchResponse): TagGroup[] => {
    const result: TagGroup[] = [];
    for (const key in response) {
      const value = response[key];
      if (key === 'routes' || key === 'segments') {
        result.push({
          title: key.charAt(0).toUpperCase() + key.slice(1),
          data: value,
        });
      }
    }

    return result.reverse();
  };

  const fetchData = async () => {
    try {
      setLoading(true);
      const response = await getCustomerDetails({
        workspaceId: workspaceId,
        inviteId: customerId ?? '',
        includeInactive: true,
        includeCFA: true,
      });

      tagGroupsRef.current = convertToTagGroups(
        response.data as CustomerSearchResponse,
      );
    } catch (error) {
      console.error('Failed to fetch customer details:', error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  useEffect(() => {
    if (title && backdrop) {
      bottomSheetModalRef.current?.present();
    }
  }, [title, backdrop]);

  const showBottomSheetModal = (clickedTitle: string) => {
    setTitle(clickedTitle); // will trigger the useEffect
    setBackdrop(true);
  };

  const hideBottomSheetModal = (isReFetch = false) => {
    setBackdrop(false);
    bottomSheetModalRef.current?.close();
    if (isReFetch) {
      fetchData();
    }
  };

  return (
    <ScreenWrapper
      containerStyle={[{ backgroundColor: colors['lightTheme'].cloudedPearl }]}
    >
      <TopHeader
        headerText={Strings.SEGMENTS_HEADERTEXT}
        onGoBack={onGoBack}
        subHeaderText={channelName || ''}
      />
      {loading ? (
        Array(2)
          .fill(0)
          .map((_, index) => (
            <ShimmerView
              key={index}
              height={ACTUAL_HEIGHT * 0.13}
              width={ACTUAL_WIDTH * 0.92}
              visible={false}
              shimmerStyle={[
                globalStyles.borderRd8,
                globalStyles.mT10,
                globalStyles.alignSelfCenter,
              ]}
            />
          ))
      ) : (
        <FlashList
          data={tagGroupsRef.current}
          keyExtractor={(item) => item.title}
          estimatedItemSize={20}
          renderItem={({ item }) => (
            <SegmentsTagGroup
              title={item.title}
              data={item.data}
              showBottomSheetModal={showBottomSheetModal}
            />
          )}
        />
      )}

      <AssignSegmentsOrRoutesModal
        ref={bottomSheetModalRef}
        backdrop={backdrop}
        onBackDropClick={hideBottomSheetModal}
        customerId={customerId || ''}
        title={title}
        addedChannelData={tagGroupsRef.current}
      />
    </ScreenWrapper>
  );
};
