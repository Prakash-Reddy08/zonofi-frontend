import { BottomSheetModal } from '@gorhom/bottom-sheet';
import { useCreateIssueThread } from '@zonofi/chats-common';
import { MessageEnvelope } from '@zonofi/common';
import {
  dispatch,
  ErrorVariants,
  getWorkspaceId,
  showToast,
  updateSelectedMessage,
  useAppSelector,
  useLazyGetChannelMembersSentInviteQuery,
} from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { forwardRef, Ref, useEffect, useMemo, useState } from 'react';
import { ModalWrapper, ThreadMemberItem, ThreadMemberList } from '../../common';
import { Strings } from '../../constants';

interface CreateIssueModalProps {
  envelope: MessageEnvelope;
  closeModal: () => void;
  onSuccess: (id: string) => void;
}

export const CreateIssueModal = forwardRef(
  (props: CreateIssueModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal, onSuccess } = props;

    const [teamMembers, setTeamMembers] = useState([]);
    const [selectedIds, setSelectedIds] = useState([]);
    const [searchText, setSearchText] = useState('');
    const [loader, setLoader] = useState(false);

    const onCloseModal = () => {
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
      setSelectedIds([]);
      setLoader(false);
      //@ts-ignore
      ref.current.dismiss();
    };

    const { issueFromCustomerThread, isIssueError } = useCreateIssueThread(
      envelope,
      (id) => {
        id && onSuccess(id);
        onCloseModal();
      }
    );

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

    useEffect(() => {
      if (isIssueError) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.FAILED_TO_CREATE_ISSUE_THREAD,
            canDisplay: true,
            responseStatus: '',
          })
        );
        onCloseModal();
      }
    }, [isIssueError]);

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
        title={Strings.START_THREAD}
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
        rightText={!isEmpty(selectedIds) ? Strings.START : undefined}
        onRightPress={onStartPress}
        loading={loader}
      />
    );
  }
);
