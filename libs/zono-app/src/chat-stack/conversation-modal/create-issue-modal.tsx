import { Ref, forwardRef, useEffect, useMemo, useState } from 'react';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import { MessageEnvelope } from '@zonofi/common';
import {
  dispatch,
  getWorkspaceId,
  updateSelectedMessage,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import {
  ModalWrapper,
  Strings,
  ThreadMemberItem,
  ThreadMemberList,
  ZONOAPPROUTES,
} from '@zonofi/zono-app';
import { isEmpty } from 'lodash';
import {
  useCreateIssueThread,
  useGetChannelDetails,
} from '@zonofi/chats-common';

interface CreateIssueModalProps {
  ref: React.ForwardedRef<BottomSheetModalMethods>;
  envelope: MessageEnvelope;
  closeModal: () => void;
  navigation: any;
}

export const CreateIssueModal = forwardRef(
  (props: CreateIssueModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal, navigation } = props;
    const { getChannelDetails } = useGetChannelDetails({
      onSuccess: () => onCloseModal(),
      onError: () => onCloseModal(),
    });

    const [teamMembers, setTeamMembers] = useState([]);
    const [selectedIds, setSelectedIds] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [loader, setLoader] = useState(false);

    const onCloseModal = () => {
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
      setLoader(false);
    };

    const { issueFromCustomerThread } = useCreateIssueThread(envelope, (id) => {
      onCloseModal();
      navigation.navigate(ZONOAPPROUTES.THREADS_STACK, {
        screen: ZONOAPPROUTES.ISSUE_THREAD_SCREEN,
        params: {
          id,
        },
      });
      //@ts-ignore
      ref.current.close();
    });

    const [fetchTeamMembers, fetchTeamMembersResponse] =
      useLazyGetChannelMembersSentInviteQuery();
    const workspaceId = useAppSelector(getWorkspaceId);

    useEffect(() => {
      fetchTeamMembersApi();
    }, [ref]);

    const fetchTeamMembersApi = () => {
      fetchTeamMembers({
        workspaceId: workspaceId,
      });
    };

    useEffect(() => {
      if (fetchTeamMembersResponse.isSuccess) {
        setTeamMembers(fetchTeamMembersResponse?.data ?? []);
      }
    }, [fetchTeamMembersResponse]);

    const filteredList: { title: string; data: ThreadMemberItem[] }[] =
      useMemo(() => {
        const filteredMembers = !!searchText
          ? teamMembers.filter((member) =>
              member?.name?.toLowerCase()?.includes(searchText?.toLowerCase())
            )
          : teamMembers;

        return [
          {
            title: Strings.TEAM_MEMBERS,
            data: filteredMembers?.map(
              ({ id, name, teamMemberRole }, index) => ({
                id: id,
                name: name || '-',
                isFirst: index === 0,
                isLast: index === filteredMembers?.length - 1,
                role: teamMemberRole.map((role: any) => role.title).join(', '),
              })
            ),
          },
        ];
      }, [teamMembers, searchText]);

    const onItemPress = (id: string) => {
      const isSelected = selectedIds.includes(id);

      if (isSelected) {
        setSelectedIds(selectedIds.filter((x) => x !== id));
      } else {
        setSelectedIds([...selectedIds, id]);
      }
    };

    const onStartPress = () => {
      setLoader(true);
      issueFromCustomerThread(selectedIds);
    };

    const renderContent = () => {
      return (
        <ThreadMemberList
          selectedIds={[...selectedIds]}
          onItemPress={onItemPress}
          list={filteredList}
        />
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={'Start thread'}
        leftText={Strings.CLOSE}
        onLeftPress={() => {
          closeModal();
        }}
        onBackdropPress={closeModal}
        content={renderContent()}
        onActionPress={() => {
          closeModal();
        }}
        requireSearchBar
        onSearchChangeText={(text: string) => setSearchText(text)}
        onCrossIconPress={() => setSearchText('')}
        rightText={!isEmpty(selectedIds) && 'Start'}
        onRightPress={onStartPress}
        loading={loader}
      />
    );
  }
);
