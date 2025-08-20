import { forwardRef, Ref, useEffect, useMemo } from 'react';
import { TouchableOpacity, View } from 'react-native';
import { AnimatedSearchBar, BottomSheetModalWrapper, Text } from '../common';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { colors, globalStyles } from '../styles';
import { ACTUAL_WIDTH } from '../constants';
import {
  getSearchKey,
  getUserData,
  getWorkspaceId,
  useAppSelector,
  useLazyGetAllGroupsQuery,
} from '@zonofi/seller-rtk-store';
import { Strings } from '../locales';

interface AssignSegmentsOrRoutesModalProps {
  type: string;
  onClose: () => void;
}

export const AssignSegmentsOrRoutesModal = forwardRef(
  (props: AssignSegmentsOrRoutesModalProps, ref: Ref<BottomSheetModal>) => {
    const { type, onClose } = props;
    const { inviteId, id } = useAppSelector(getUserData);
    const workspaceId = useAppSelector(getWorkspaceId);
    const searchKey = useAppSelector(getSearchKey);

    const snapPoints = useMemo(() => ['90%'], []);

    const [getAllRouteSegments, allRoutesSegmentsResponse] =
      useLazyGetAllGroupsQuery();

    useEffect(() => {
      getAllRouteSegments({
        sellerWorkspaceId: workspaceId,
        customerGroupType: type === 'Route' ? 'ROUTE' : 'SEGMENT',
      });
    }, [type]);

    return (
      <BottomSheetModalWrapper
        ref={ref}
        index={0}
        snapPoints={snapPoints}
        enableOverDrag={false}
        onBackdropPress={onClose}
        enablePanDownToClose={false}
        handleIndicatorStyle={[
          globalStyles.mB12,
          {
            backgroundColor: colors['lightTheme'].cloudedPearl,
            width: ACTUAL_WIDTH * 0.28,
          },
        ]}
      >
        <BottomSheetView
          style={[
            globalStyles.flex1,
            { backgroundColor: colors['lightTheme'].cloudedPearl },
          ]}
        >
          <View
            style={[
              globalStyles.pH16,
              globalStyles.pB16,
              globalStyles.borderRdBottom24,
              { backgroundColor: colors['lightTheme'].white },
            ]}
          >
            <View style={[globalStyles.flexRowAlCenterJcSpaceBetn]}>
              <TouchableOpacity onPress={onClose}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.CLOSE}
                </Text>
              </TouchableOpacity>

              <View style={[globalStyles.alignItemsCenter]}>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold18,
                    { color: colors['lightTheme'].black },
                  ]}
                >
                  {type === 'Route'
                    ? Strings.ASSIGN_ROUTES
                    : Strings.ASSIGN_SEGMENTS}
                </Text>

                <Text
                  style={[
                    globalStyles.ttHovesRegular14,
                    { color: colors['lightTheme'].black },
                  ]}
                >{`0 ${Strings.SELECTED}`}</Text>
              </View>

              <TouchableOpacity>
                <Text
                  style={[
                    globalStyles.ttHovesDemiBold16,
                    { color: colors['lightTheme'].brandiesBlue },
                  ]}
                >
                  {Strings.ASSIGN}
                </Text>
              </TouchableOpacity>
            </View>

            <AnimatedSearchBar
              placeholder={
                type === 'Route'
                  ? Strings.SEARCH_ROUTES
                  : Strings.SEARCH_SEGMENTS
              }
              showSearchIcon
              iconColor={colors['lightTheme'].dimGray}
              placeholderTextColor={colors['lightTheme'].dimGray}
              placeHolderStyle={[
                globalStyles.ttHovesRegular16,
                globalStyles.height35,
              ]}
              ICON_SIZE={17}
              autoFocus={false}
              searchParentViewStyle={{
                ...globalStyles.pT16,
                ...globalStyles.pH0,
                backgroundColor: colors['lightTheme'].white,
              }}
              searchBarHeight={40}
              hideVerticalSpace
              hideCancel
              searchBarBackGroundColor={colors['lightTheme'].whiteSmoke}
            />
          </View>
        </BottomSheetView>
      </BottomSheetModalWrapper>
    );
  }
);
