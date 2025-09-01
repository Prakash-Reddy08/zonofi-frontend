import React, { useCallback, useEffect, useState } from 'react';
import { View } from 'react-native';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalWrapper } from '../../common';
import { colors, globalStyles } from '../../styles';
import {
  getSearchKey,
  getWorkspaceId,
  TeamMember,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { usePagination } from '../../helpers';
import { isEmpty, uniqBy } from 'lodash';

interface CampaignAssignMemberModalProps {}

export const CampaignAssignMemberModal = React.forwardRef<
  BottomSheetModal,
  CampaignAssignMemberModalProps
>((props, ref) => {
  const { config, nextPage, pageNo, paginate, resetPageNo } = usePagination();
  const workspaceId = useAppSelector(getWorkspaceId);
  const searchText = useAppSelector(getSearchKey);

  const [fetchTeamMembers, fetchTeamMembersResponse] =
    useLazyGetChannelMembersSentInviteQuery();

  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  useEffect(() => {
    fetchTeamMembers({
      sellerWorkspaceId: workspaceId,
      includeInactive: true,
      includePendingInvites: true,
      includeTeamCustomersMapping: true,
      includeBeatPlanCount: true,
      page: pageNo,
      pageSize: 20,
      ...(searchText ? { searchKey: searchText } : {}),
    });
  }, [searchText, pageNo]);

  useEffect(() => {
    if (
      fetchTeamMembersResponse.isSuccess &&
      fetchTeamMembersResponse.data?.data
    ) {
      const teamMemberData = fetchTeamMembersResponse?.data?.data || [];

      setTeamMembers((prev) => {
        const mergedData =
          pageNo === 1 ? teamMemberData : [...prev, ...teamMemberData];

        return uniqBy(mergedData, 'id');
      });
    }
  }, [fetchTeamMembersResponse, pageNo]);

  useEffect(() => {
    paginate(
      fetchTeamMembersResponse,
      fetchTeamMembersResponse?.data?.data ?? [],
      () => {},
    );
  }, [fetchTeamMembersResponse]);

  useEffect(() => {
    resetPageNo();
  }, [searchText]);

  const handleEndReached = () => {
    if (!isEmpty(fetchTeamMembersResponse?.data?.data)) {
      nextPage();
    }
  };

  return (
    <BottomSheetModalWrapper
      ref={ref}
      index={0}
      enableOverDrag={false}
      enableContentPanningGesture={false}
      enablePanDownToClose={false}
      snapPoints={['80%']}
      handleComponent={null}
    >
      <View
        style={[
          globalStyles.flex1,
          globalStyles.topBorderR16,
          { backgroundColor: colors['lightTheme'].cloudedPearl },
        ]}
      ></View>
    </BottomSheetModalWrapper>
  );
});
