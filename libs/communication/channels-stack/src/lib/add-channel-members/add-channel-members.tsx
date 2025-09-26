import {
  AddChannelMemberRequest,
  RemoveChannelMemberRequest,
  dispatch,
  getCurrentChannel,
  getSelectedPrincipalAccount,
  getUserData,
  getWorkspaceId,
  upsertChannel,
  useAddChannelMemberMutation,
  useAppSelector,
  useLazyGetFilterDivisionsQuery,
  useRemoveChannelMemberMutation,
} from '@zonofi/seller-rtk-store';
import {
  Button,
  CustomFooter,
  ThemeContext,
  globalStyles,
  WarningModal,
  colors,
} from '@zonofi/shared';
import React, { useContext } from 'react';
import { Modal } from 'react-bootstrap';
import { SkipModal } from '../skip-modal/skip-modal';
import { AddChannelMembersHeader } from '../add-channel-members-header/add-channel-members-header';
import { AddMembers } from '../add-members/add-members';
import Icon from 'react-native-easy-icon';

export interface AddChannelMembersProps {
  open: boolean;
  onClose: () => void;
  isNewChannel?: boolean;
  tabSelection?: string;
  variant: 'channel' | 'thread';
}

export const AddChannelMembers: React.FC<AddChannelMembersProps> = ({
  open,
  onClose,
  isNewChannel = false,
  tabSelection,
  variant,
}) => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [fetchDivisions] = useLazyGetFilterDivisionsQuery();
  const [addChannelMembers, addMembersResponse] = useAddChannelMemberMutation();
  const [addChannelMember, addResponse] = useAddChannelMemberMutation();
  const [removeChannelMember, removeResponse] =
    useRemoveChannelMemberMutation();

  const user = useAppSelector(getUserData);
  const channel = useAppSelector(getCurrentChannel);
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);

  const [skipModal, setSkipModal] = React.useState<boolean>(false);
  const [selectedIds, setSelectedIds] = React.useState<string[]>([]);
  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const [channelMemberList, setChannelMemberList] = React.useState<string[]>(
    []
  );
  const [removeMemberModal, setRemoveMemberModal] = React.useState<{
    open: boolean;
    id: string;
  }>({ open: false, id: '' });

  React.useEffect(() => {
    fetchDivisions({ workspaceId, dispatchFilter: true });
  }, [workspaceId]);

  const userId = user?.id;
  const inviteId = user?.inviteId;
  const sellerWorkspaceId = selectedPrincipal?.principalWorkspaceId;

  React.useEffect(() => {
    if (tabSelection) {
      setSelectedType(tabSelection);
    }
  }, [tabSelection]);

  const onAddMembers = () => {
    const payload: AddChannelMemberRequest = {
      channelId: channel.id,
      workspaceId: workspaceId,
      userId: userId,
      customerIds: [],
      showToast: true,
      members: [],
      inviteId,
      sellerWorkspaceId: '',
    };
    selectedType === 'customers'
      ? addChannelMembers({
          ...payload,
          customerIds: selectedIds,
          sellerWorkspaceId: sellerWorkspaceId || workspaceId,
        })
      : selectedType === 'teamMembers' &&
        addChannelMembers({
          ...payload,
          members: selectedIds.map((id) => ({
            id: id,
            role: 'member',
          })),
          sellerWorkspaceId: sellerWorkspaceId || workspaceId,
        });
  };

  React.useEffect(() => {
    if (addMembersResponse?.isSuccess) {
      const members = selectedIds?.map((id) => ({
        inviteId: id,
      }));
      const { customers, teamMembers } = channel;
      setChannelMemberList((prev) => [...prev, ...selectedIds]);
      dispatch(
        upsertChannel({
          [channel.id]: {
            customers: [
              ...(selectedType === 'customers' ? members : []),
              ...(customers || []),
            ],
            teamMembers: [
              ...(selectedType === 'teamMembers' ? members : []),
              ...(teamMembers || []),
            ],
          },
        })
      );
      setSelectedIds([]);
    }
  }, [addMembersResponse]);

  const addPayload: AddChannelMemberRequest = {
    channelId: channel?.id,
    workspaceId: workspaceId,
    userId: userId,
    customerIds: [],
    members: [],
    inviteId,
    showToast: true,
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
  };

  const removePayload: RemoveChannelMemberRequest = {
    channelId: channel?.id,
    workspaceId: workspaceId,
    userId: userId,
    customerIds: [],
    memberIds: [],
    showToast: true,
    inviteId,
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
  };

  const onAddMember = (memberId: string) => {
    // setChannelMemberList((prev) => [...prev, memberId]);
    if (selectedType === 'customers') {
      setSelectedIds([...selectedIds, memberId]);
      // addChannelMember({ ...addPayload, customerIds: [memberId] });
    } else if (selectedType === 'teamMembers') {
      setSelectedIds([...selectedIds, memberId]);

      // addChannelMember({
      //   ...addPayload,
      //   members: [{ id: memberId, role: 'member' }],
      // });
    }
  };

  React.useEffect(() => {
    if (addResponse?.isSuccess) {
      const memberId =
        addResponse.originalArgs?.customerIds?.[0] ||
        addResponse.originalArgs?.members?.[0]?.id ||
        '';
      const { customers, teamMembers } = channel;
      const member = { inviteId: memberId };
      dispatch(
        upsertChannel({
          [channel.id]: {
            customers: [
              ...(selectedType === 'customers' ? [member] : []),
              ...(customers || []),
            ],
            teamMembers: [
              ...(selectedType === 'teamMembers' ? [member] : []),
              ...(teamMembers || []),
            ],
          },
        })
      );
    } else {
      setRemoveMemberModal({ open: false, id: '' });
    }
    setSelectedIds([]);
  }, [addResponse]);

  const onRemoveMember = () => {
    const memberId = removeMemberModal?.id;
    setChannelMemberList((prev) => prev.filter((id) => id !== memberId));
    if (selectedType === 'customers') {
      removeChannelMember({ ...removePayload, customerIds: [memberId] });
    } else if (selectedType === 'teamMembers') {
      removeChannelMember({ ...removePayload, memberIds: [memberId] });
    }
  };

  React.useEffect(() => {
    const memberId =
      removeResponse.originalArgs?.customerIds?.[0] ||
      removeResponse.originalArgs?.memberIds?.[0] ||
      '';
    if (removeResponse?.isSuccess) {
      const { customers, teamMembers } = channel;
      dispatch(
        upsertChannel({
          [channel.id]: {
            customers: customers?.filter((x) => x.inviteId !== memberId),
            teamMembers: teamMembers?.filter((x) => x.inviteId !== memberId),
          },
        })
      );
    }
    setRemoveMemberModal({ open: false, id: '' });
  }, [removeResponse]);

  const onRemoveMemberModal = (memberId: string) => {
    setRemoveMemberModal({ open: true, id: memberId });
  };

  return (
    <Modal
      show={open}
      fullscreen
      centered
      className="modal-add-channel-members"
      style={{
        display: 'flex',
        position: 'absolute',
        top: 0,
        bottom: 0,
        left: 0,
        right: 0,
        zIndex: 99,
        backdropFilter: 'blur(10px)',
        backgroundColor: colors.eerieBlack.opacity40,
      }}
    >
      <div
        style={{
          ...globalStyles.displayFlex,
          ...globalStyles.flex1,
          ...globalStyles.flexColumn,
          ...globalStyles.posAbsolute,
          ...globalStyles.posBottom0,
          ...globalStyles.posTop0,
          ...globalStyles.posRight0,
          ...globalStyles.p32,
          left: window.innerWidth * 0.25,
          background: theme.primary,
          zIndex: -1,
        }}
      >
        <AddChannelMembersHeader
          onClose={onClose}
          isNewChannel={isNewChannel}
          openSkipModal={() => setSkipModal(true)}
        />
        <AddMembers
          variant={variant}
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          memberList={channelMemberList}
          setMemberList={setChannelMemberList}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMemberModal}
        />

        {selectedIds?.length > 0 && (
          <CustomFooter
            customStyles={{ position: 'initial' }}
            footerWidth={'100%'}
            marginRight={'0'}
            left={
              <div
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.bold.fontFamily,
                }}
              >
                {`${selectedIds.length} ${
                  selectedType === 'customers'
                    ? selectedIds?.length > 1
                      ? 'Customers'
                      : 'Customer'
                    : selectedIds?.length > 1
                      ? 'Team Members'
                      : 'Team Member'
                } Selected`}
              </div>
            }
            width={'100%'}
            right={
              <Button
                variant={'gradient'}
                text={'+ Add'}
                onPress={onAddMembers}
                gradientColors={Object.values(theme.gradientButton)}
                textStyle={[
                  {
                    fontFamily: theme.fontConfig.semiBold.fontFamily,
                    color: '#fff',
                    fontSize: 15,
                  },
                ]}
                style={{
                  paddingVertical: 10,
                  borderRadius: 10,
                  paddingHorizontal: 15,
                }}
                icon={
                  <Icon
                    type={'font-awesome'}
                    name={'arrow-circle-right'}
                    color={'white'}
                    size={16}
                    style={{ marginLeft: 8, marginTop: 3 }}
                  />
                }
                isLoading={addMembersResponse?.isLoading}
              />
            }
          />
        )}
      </div>
      <SkipModal
        open={skipModal}
        onClose={() => {
          setSkipModal(false);
          onClose();
        }}
        onCancel={() => {
          setSkipModal(false);
        }}
      />
      <WarningModal
        open={removeMemberModal.open}
        heading={'Warning'}
        content={'Do you want to remove this user?'}
        primaryButton={{
          text: 'Cancel',
          onPress: () => setRemoveMemberModal({ open: false, id: '' }),
        }}
        onClose={() => setRemoveMemberModal({ open: false, id: '' })}
        cancelButton={{
          text: 'Yes',
          onPress: onRemoveMember,
        }}
      />
    </Modal>
  );
};

export default AddChannelMembers;
