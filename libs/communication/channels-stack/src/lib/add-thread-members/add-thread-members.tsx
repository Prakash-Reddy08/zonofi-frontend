import {
  useAppSelector,
  getCurrentChannel,
  ChannelTypeEnum,
} from '@zonofi/seller-rtk-store';
import {
  ALL_ROUTES,
  Button,
  CustomFooter,
  GradientButton,
  LoadingSpinner,
  PlainButton,
  ThemeContext,
  globalStyles,
  WarningModal,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { Modal } from 'react-bootstrap';
import { AddMembers } from '../add-members/add-members';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { AddThreadMembersHeader } from '../add-thread-members-header/add-thread-members-header';
import { MessageEnvelope } from '@zonofi/common';
import { MessageTemplate } from '@zonofi/chats-web';
import { useCreateIssueThread } from '@zonofi/chats-common';

export interface AddThreadMembersProps {
  open: boolean;
  onClose: () => void;
  envelope: MessageEnvelope;
}

export const AddThreadMembers: React.FC<AddThreadMembersProps> = ({
  open,
  onClose,
  envelope,
}) => {
  const { theme } = useContext(ThemeContext);
  const navigate = useNavigate();

  const { issueByTeam, issueFromCustomerThread, isIssueLoading } =
    useCreateIssueThread(envelope, () => {
      navigate(ALL_ROUTES.THREAD_BASE_ROUTE.path);
      onClose();
    });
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

  const onStartThread = () => {
    if ([...threadCustomerList, ...threadTeamMemberList].length !== 0) {
      if (currentChannel?.type === ChannelTypeEnum.CUSTOMERTHREAD)
        issueFromCustomerThread(threadTeamMemberList);
      else issueByTeam(threadCustomerList, threadTeamMemberList);
    }
  };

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
        <MessageTemplate envelope={envelope} />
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
                  isIssueLoading ? (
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
