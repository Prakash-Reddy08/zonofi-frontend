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
import { AddMembers } from '../add-members/add-members';
import Icon from 'react-native-easy-icon';
import { useNavigate } from 'react-router-dom';
import { AddThreadMembersHeader } from '../add-thread-members-header/add-thread-members-header';
import { MessageEnvelope } from '@zonofi/common';
import { MessageTemplate } from '@zonofi/chats-web';
import { useCreateIssueThread } from '@zonofi/chats-common';
import { Drawer, Modal } from '@mui/material';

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
    <Drawer
      open={open}
      onClose={onClose}
      anchor="right"
      PaperProps={{
        sx: { width: '75%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          padding: 30,
          paddingBottom: 80,
          flex: 1,
        }}
      >
        <AddThreadMembersHeader onClose={onClose} />
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 15,
            overflow: 'hidden',
            flex: 1,
          }}
        >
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
        </div>
      </div>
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
        />
      )}
      {selectedIds?.length === 0 && (
        <CustomFooter
          left={
            <>
              <div />
            </>
          }
          right={
            <>
              <div
                style={{
                  cursor:
                    [...threadCustomerList, ...threadTeamMemberList].length ===
                    0
                      ? 'not-allowed'
                      : 'pointer',
                }}
                onClick={onStartThread}
              >
                {[...threadCustomerList, ...threadTeamMemberList].length ===
                0 ? (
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
            </>
          }
        />
      )}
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
    </Drawer>
  );
};

export default AddThreadMembers;
