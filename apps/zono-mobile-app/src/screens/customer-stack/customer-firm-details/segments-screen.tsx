import React, { useEffect, useRef, useState } from 'react';
import {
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
  MobileSiftScreen,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import BottomSheet, { BottomSheetModal } from '@gorhom/bottom-sheet';
import { ActivityIndicator } from 'react-native-paper';
import { StyleSheet, View } from 'react-native';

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

  const tagGroupsRef = useRef<TagGroup[]>([]);

  const [getCustomerDetails] = useLazySearchCustomerQuery();

  const convertToTagGroups = (response: CustomerSearchResponse): TagGroup[] => {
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
    setLoading(true);
    const response = await getCustomerDetails({
      workspaceId: workspaceId,
      inviteId: customerId?.toString(),
      customerCode: customerCode,
      includeInactive: true,
      includeCFA: true,
    });
    tagGroupsRef.current = convertToTagGroups(
      response.data as CustomerSearchResponse
    );
    setLoading(false);
    forceUpdate();
  };

  const forceUpdate = React.useReducer(() => ({}), {})[1] as () => void;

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

  const hideBottomSheetModal = () => {
    setBackdrop(false);
    bottomSheetModalRef.current?.close();
    fetchData();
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
      <AssignSegmentsOrRoutesModal
        ref={bottomSheetModalRef}
        backdrop={backdrop}
        onBackDropClick={hideBottomSheetModal}
        customerId={customerId || ''}
        title={title}
        addedChannelData={tagGroupsRef.current}
      />
      {loading && (
        <View
          style={[
            {
              ...StyleSheet.absoluteFillObject,
              zIndex: 999, // ensure it sits on top
            },
            globalStyles.alCentJcCenter,
          ]}
          pointerEvents="auto" // ensures touches don’t pass through
        >
          <ActivityIndicator
            color={colors['lightTheme'].brandiesBlue}
            animating
            size={'large'}
            style={[globalStyles.flex1, globalStyles.alCentJcCenter]}
          />
        </View>
      )}
    </ScreenWrapper>
  );
};
