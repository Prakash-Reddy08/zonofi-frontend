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
  TeamMember,
} from '@zonofi/seller-rtk-store';
import { isEmpty, uniqBy } from 'lodash';
import {
  forwardRef,
  Ref,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';
import { ModalWrapper, ThreadMemberItem, ThreadMemberList } from '../../common';
import { Strings } from '../../locales';
import { usePagination } from '../../helpers';

interface CreateIssueModalProps {
  envelope: MessageEnvelope;
  closeModal: () => void;
  onSuccess: (id: string) => void;
}

export const CreateIssueModal = forwardRef(
  (props: CreateIssueModalProps, ref: Ref<BottomSheetModal>) => {
    const { envelope, closeModal, onSuccess } = props;

    const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);
    const [selectedIds, setSelectedIds] = useState<string[]>([]);
    const [searchText, setSearchText] = useState('');
    const [loader, setLoader] = useState(false);
    const { config, nextPage, pageNo, paginate, stopPagination, resetPageNo } =
      usePagination();

    const onCloseModal = () => {
      dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
      setSelectedIds([]);
      setLoader(false);
      setSearchText('');
      resetPageNo();
      closeModal();
      //@ts-ignore
      ref.current.dismiss();
    };

    const { issueFromCustomerThread, isIssueError } = useCreateIssueThread(
      envelope,
      (id) => {
        id && onSuccess(id);
        onCloseModal();
      },
    );

    const [fetchTeamMembers, fetchTeamMembersResponse] =
      useLazyGetChannelMembersSentInviteQuery();
    const workspaceId = useAppSelector(getWorkspaceId);

    useEffect(() => {
      if (ref?.current) fetchTeamMembersApi();
    }, [searchText, pageNo]);

    const fetchTeamMembersApi = () => {
      fetchTeamMembers({
        sellerWorkspaceId: workspaceId,
        searchKey: searchText,
        page: pageNo,
        pageSize: 20,
      });
    };

    const parseData = useCallback(() => {
      const teamMemberData = fetchTeamMembersResponse?.data?.data || [];
      setTeamMembers((prevData) => {
        const mergedData =
          pageNo === 1 ? teamMemberData : [...prevData, ...teamMemberData];
        if (fetchTeamMembersResponse?.data?.totalPages === pageNo)
          stopPagination();
        return uniqBy(mergedData, 'id');
      });
    }, [fetchTeamMembersResponse.data]);

    useEffect(() => {
      paginate(
        fetchTeamMembersResponse,
        fetchTeamMembersResponse?.data?.data ?? [],
        parseData,
      );
    }, [fetchTeamMembersResponse]);

    useEffect(() => {
      resetPageNo();
    }, [searchText]);

    useEffect(() => {
      if (isIssueError) {
        dispatch(
          showToast({
            type: ErrorVariants.DANGER,
            message: Strings.FAILED_TO_CREATE_ISSUE_THREAD,
            canDisplay: true,
            responseStatus: '',
          }),
        );
        onCloseModal();
      }
    }, [isIssueError]);

    const filteredList: { title: string; data: ThreadMemberItem[] }[] = useMemo(
      () => [
        {
          title: Strings.TEAM_MEMBERS,
          data: teamMembers?.map(({ id, name, teamMemberRole }, index) => ({
            id: id,
            name: name || '-',
            isFirst: index === 0,
            isLast: index === teamMembers?.length - 1,
            role: teamMemberRole.map((role: any) => role.title).join(', '),
          })),
        },
      ],
      [teamMembers],
    );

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
          onListEnd={() => {
            if (pageNo === fetchTeamMembersResponse.data?.totalPages) {
              stopPagination();
            } else {
              nextPage();
            }
          }}
        />
      );
    };

    return (
      <ModalWrapper
        ref={ref}
        title={Strings.START_THREAD}
        leftText={Strings.CLOSE}
        onLeftPress={onCloseModal}
        onBackdropPress={onCloseModal}
        content={renderContent()}
        onActionPress={onCloseModal}
        requireSearchBar
        onSearchChangeText={(text: string) => setSearchText(text)}
        onCrossIconPress={() => setSearchText('')}
        rightText={!isEmpty(selectedIds) ? Strings.START : undefined}
        onRightPress={onStartPress}
        loading={loader}
      />
    );
  },
);
