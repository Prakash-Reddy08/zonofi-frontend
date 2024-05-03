import {
  getWorkspaceId,
  useAppSelector,
  useCreateIssueThreadMutation,
  MessageEnvelope,
  getSelectedPrincipalAccount,
  getCurrentChannel,
  CreateIssueThread,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  Button,
  ChannelTypeEnum,
  CustomFooter,
  GradientButton,
  LoadingSpinner,
  PlainButton,
  ThemeContext,
  globalStyles,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { AddMembers } from '../add-members/add-members';
import WarningModal from '../warning-modal/warning-modal';
import Icon from 'react-native-easy-icon';
import { updateMessageForThread } from '@zonofi/communication-components';
import _ from 'lodash';
import { usePubNub } from 'pubnub-react';
import { usePublishMessage } from '@zonofi/comms-helpers';
import { useNavigate } from 'react-router-dom';
import { AddThreadMembersHeader } from '../add-thread-members-header/add-thread-members-header';

export interface AddThreadMembersProps {
  open: boolean;
  onClose: () => void;
  displayMessage: JSX.Element;
  messageEnvelope: MessageEnvelope;
}

export const AddThreadMembers: React.FC<AddThreadMembersProps> = ({
  open,
  onClose,
  displayMessage,
  messageEnvelope,
}) => {
  const { theme } = useContext(ThemeContext);
  const pubnub = usePubNub();
  const navigate = useNavigate();

  const { publishMessage } = usePublishMessage(pubnub);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [createIssue, response] = useCreateIssueThreadMutation();
  const selectedPrincipal = useAppSelector(getSelectedPrincipalAccount);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [selectedType, setSelectedType] = React.useState<string>('customers');
  const [threadCustomerList, setThreadCustomerList] = useState<string[]>([]);
  const [threadTeamMemberList, setThreadTeamMemberList] = useState<string[]>(
    []
  );
  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const [removeMemberModal, setRemoveMemberModal] = React.useState<{
    open: boolean;
    id: string;
  }>({ open: false, id: '' });

  React.useEffect(() => {
    setSelectedIds([]);
  }, [selectedType]);

  const onAddMembers = () => {
    if (selectedType === 'customers')
      setThreadCustomerList((prev) => [...prev, ...selectedIds]);
    else setThreadTeamMemberList((prev) => [...prev, ...selectedIds]);
    setSelectedIds([]);
  };

  const onAddMember = (memberId: string) => {
    if (selectedType === 'customers')
      setThreadCustomerList((prev) => [...prev, memberId]);
    else setThreadTeamMemberList((prev) => [...prev, memberId]);
  };

  const onRemoveMember = () => {
    const memberId = removeMemberModal?.id;
    if (selectedType === 'customers')
      setThreadCustomerList((prev) => prev.filter((id) => id !== memberId));
    else
      setThreadTeamMemberList((prev) => prev.filter((id) => id !== memberId));
    setRemoveMemberModal({ open: false, id: '' });
  };

  const onRemoveMemberModal = (memberId: string) => {
    setRemoveMemberModal({ open: true, id: memberId });
  };

  const payload: CreateIssueThread = {
    message: messageEnvelope.message.text || messageEnvelope.message.type,
    messageId: messageEnvelope.message._id,
    channelId: messageEnvelope.channel || '',
    sellerWorkspaceId: selectedPrincipal?.principalWorkspaceId || workspaceId,
  };

  const onStartThread = () => {
    if ([...threadCustomerList, ...threadTeamMemberList].length !== 0) {
      if (currentChannel?.type === ChannelTypeEnum.CUSTOMERTHREAD)
        createIssue({
          ...payload,
          customerInviteIds: [currentChannel?.customerId || ''],
          teamMemberIds: threadTeamMemberList,
        });
      else
        createIssue({
          ...payload,
          customerInviteIds: threadCustomerList,
          teamMemberIds: threadTeamMemberList,
        });
    }
  };

  React.useEffect(() => {
    if (response.isSuccess && response.data) {
      try {
        if (!_.isArray(response.data)) {
          const { uuid, channel, timetoken } = messageEnvelope || {};
          const threadId = response.data.id;
          const updatedMessage = updateMessageForThread(messageEnvelope);
          publishMessage(threadId, updatedMessage, uuid || '');
          pubnub.addMessageAction({
            channel: channel || '',
            messageTimetoken: timetoken as string,
            action: { type: 'thread', value: threadId },
          });
        }
        navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
      } catch (e) {
        console.error(e);
      }
    }
  }, [response]);

  return (
    <Modal
      show={open}
      fullscreen
      centered
      style={{
        ...globalStyles.modalBackdrop,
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
          overflow: 'scroll',
        }}
      >
        <AddThreadMembersHeader onClose={onClose} />
        {displayMessage}
        <AddMembers
          variant="thread"
          selectedType={selectedType}
          setSelectedType={setSelectedType}
          selectedIds={selectedIds}
          setSelectedIds={setSelectedIds}
          memberList={[...threadCustomerList, ...threadTeamMemberList]}
          setMemberList={(id: string[]) => {
            if (selectedType === 'customers') setThreadCustomerList(id);
            else setThreadTeamMemberList(id);
          }}
          onAddMember={onAddMember}
          onRemoveMember={onRemoveMemberModal}
        />
        <div
          style={{
            display: 'flex',
            flexDirection: 'row',
            justifyContent: 'flex-end',
            width: '100%',
            marginTop: '16px',
            marginBottom: 40,
          }}
        >
          <div
            style={{
              cursor:
                [...threadCustomerList, ...threadTeamMemberList].length === 0
                  ? 'not-allowed'
                  : 'pointer',
              marginRight: 24,
            }}
            onClick={onStartThread}
          >
            {[...threadCustomerList, ...threadTeamMemberList].length === 0 ? (
              <PlainButton
                textColor={theme.disabledButton.text}
                color={theme.disabledButton.background}
                text={'Start Thread'}
              />
            ) : (
              <GradientButton
                text={
                  response.isLoading ? (
                    <>
                      <LoadingSpinner color="white" size={6} /> Starting{' '}
                    </>
                  ) : (
                    'Start Thread'
                  )
                }
              />
            )}
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', flex: 1 }}>
        {selectedIds?.length > 0 && (
          <CustomFooter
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
              />
            }
            width="75%"
          />
        )}
      </div>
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

export default AddThreadMembers;
