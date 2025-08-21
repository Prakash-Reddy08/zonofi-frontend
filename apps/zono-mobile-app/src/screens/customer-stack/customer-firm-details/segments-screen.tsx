import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import {
  ACTUAL_HEIGHT,
  ACTUAL_WIDTH,
  AssignSegmentsOrRoutesModal,
  colors,
  CustomerStackNavProps,
  globalStyles,
  RouteSegmentTags,
  ScreenWrapper,
  Strings,
  TopHeader,
} from '@zonofi/zono-app';
import { FlashList } from '@shopify/flash-list/src';
import {
  CustomerSegment,
  getCurrentChannel,
  getWorkspaceId,
  Route,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import LinearGradient from 'react-native-linear-gradient';
import { createShimmerPlaceholder } from 'react-native-shimmer-placeholder';

const ShimmerView = createShimmerPlaceholder(LinearGradient);

export const SegmentsScreen: React.FC<
  CustomerStackNavProps<'SegmentsScreen'>
> = ({ navigation }) => {
  const [type, setType] = useState<string>('');
  const [loading, setLoading] = useState(false);

  const bottomSheetModalRef = React.useRef<BottomSheetModal>(null);
  const workspaceId = useAppSelector(getWorkspaceId);
  const channel = useAppSelector(getCurrentChannel);
  const { customerId, customerCode, channelName } = channel || {};
  const [customerRouteSegments, setCustomerRouteSegments] = useState<
    { routes: Route[]; segments: CustomerSegment[] }[]
  >([]);

  const [getCustomerDetails, getCustomerDetailsResponse] =
    useLazySearchCustomerQuery();

  const fetchData = async () => {
    setLoading(true);
    getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: customerId ?? '',
      customerCode: customerCode,
      includeInactive: true,
      includeCFA: true,
      includeAttributes: true,
      includeTeamMembers: true,
      isNoCache: true,
    });
  };

  useEffect(() => {
    fetchData();
  }, []);

  useEffect(() => {
    if (
      getCustomerDetailsResponse.isSuccess &&
      getCustomerDetailsResponse.data
    ) {
      const { segments, routes } = getCustomerDetailsResponse.data;
      setCustomerRouteSegments([{ routes, segments }]);
      setLoading(false);
    } else if (getCustomerDetailsResponse.isError) {
      setLoading(false);
    }
  }, [getCustomerDetailsResponse]);

  const onGoBack = () => {
    navigation.canGoBack() && navigation.goBack();
  };

  const onPlusIconPress = (type: string) => {
    setType(type);
    bottomSheetModalRef.current?.present();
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
                globalStyles.mT16,
                globalStyles.alignSelfCenter,
              ]}
            />
          ))
      ) : (
        <FlashList
          data={customerRouteSegments}
          keyExtractor={(item, index) => index.toString()}
          estimatedItemSize={20}
          renderItem={({ item }) => (
            <View style={[globalStyles.m16, globalStyles.gap16]}>
              <RouteSegmentTags
                title="Routes"
                data={item.routes}
                onPlusIconPress={() => onPlusIconPress('Route')}
              />
              <RouteSegmentTags
                title="Segments"
                data={item.segments}
                onPlusIconPress={() => onPlusIconPress('Segment')}
              />
            </View>
          )}
        />
      )}

      <AssignSegmentsOrRoutesModal
        ref={bottomSheetModalRef}
        type={type}
        onClose={() => bottomSheetModalRef.current?.close()}
        refetchData={fetchData}
      />
    </ScreenWrapper>
  );
};
