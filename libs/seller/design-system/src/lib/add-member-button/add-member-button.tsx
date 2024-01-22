import {
  getWorkspaceId,
  useAppSelector,
  useAssignTeamMemberOrCustomerMutation,
  useDeleteTeamMemberOrCustomerMutation,
} from '@zonofi/seller-rtk-store';
import {
  AssignAction,
  Modal,
  SHARED_SVGS,
  ThemeContext,
  WarningModal,
} from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import { ActivityIndicator } from 'react-native';
import Icon from 'react-native-easy-icon';

interface AddMemberButtonProps {
  type?: AssignAction;
  actionType?: 'Add' | 'Delete' | 'Remove';
  customerId: string;
  teamMemberId: string;
  fetchAllList: () => void;
  handlePostAction: () => void;
}

export const AddMemberButton: React.FC<AddMemberButtonProps> = ({
  type = AssignAction.TO_CUSTOMER,
  actionType = 'Add',
  customerId,
  teamMemberId,
  fetchAllList,
  handlePostAction,
}) => {
  const { theme } = useContext(ThemeContext);

  const workspaceId = useAppSelector(getWorkspaceId);
  const [openWarningModal, setOpenWarningModal] = useState(false);
  const [assignTeamMemberOrCustomer, assignTeamMemberOrCustomerRes] =
    useAssignTeamMemberOrCustomerMutation();
  const [deleteTeamMemberOrCustomer, deleteTeamMemberOrCustomerRes] =
    useDeleteTeamMemberOrCustomerMutation();
  const isLoading =
    assignTeamMemberOrCustomerRes.isLoading ||
    deleteTeamMemberOrCustomerRes.isLoading;
  const onAddMember = () => {
    assignTeamMemberOrCustomer({
      workspaceId,
      customerId,
      teamMemberId,
    });
  };

  const onRemoveMember = () => {
    deleteTeamMemberOrCustomer({ teamMemberId, customerId });
  };

  const getAction = () => {
    switch (actionType) {
      case 'Add': {
        return (
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: theme.secondary,
              cursor: 'pointer',
            }}
            onClick={onAddMember}
          >
            <Icon
              type="entypo"
              name="plus"
              size={16}
              color={theme.secondary}
              style={{ marginRight: 4 }}
            />
            Assign
          </span>
        );
      }
      case 'Delete': {
        return (
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: '#6BBE4D',
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              gap: '4px',
            }}
          >
            <img
              alt=""
              src={SHARED_SVGS.Verified}
              style={{ marginRight: 4, height: 16 }}
            />
            Assigned
            <img
              src={SHARED_SVGS.DeleteIcon}
              alt=""
              style={{ marginLeft: 12, height: 20, cursor: 'pointer' }}
              onClick={() => {
                onRemoveMember();
              }}
            />
          </span>
        );
      }
      case 'Remove': {
        return (
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: '#C93631',
              cursor: 'pointer',
            }}
            onClick={onRemoveMember}
          >
            Remove
          </span>
        );
      }
    }
  };

  React.useEffect(() => {
    if (
      assignTeamMemberOrCustomerRes.isSuccess ||
      (deleteTeamMemberOrCustomerRes.isSuccess &&
        deleteTeamMemberOrCustomerRes.data.deleted)
    ) {
      fetchAllList();
      handlePostAction();
    }
  }, [assignTeamMemberOrCustomerRes, deleteTeamMemberOrCustomerRes]);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {isLoading ? <ActivityIndicator color={theme.secondary} /> : getAction()}
      <Modal
        open={openWarningModal}
        onClickClose={() => setOpenWarningModal(false)}
        modalContent={
          <WarningModal
            title={'Warning!'}
            description={`are you sure you want to ${actionType.toLocaleLowerCase()} this ${
              type === AssignAction.TO_CUSTOMER ? 'customer' : 'team member'
            } from the list`}
            btnLeftText={'Discard'}
            btnLeftOnClick={() => setOpenWarningModal(false)}
            btnRightText={actionType}
            btnRightOnClick={() => {
              onRemoveMember();
              setOpenWarningModal(false);
            }}
          />
        }
        customModalStyle={{
          width: '30%',
          padding: '2%',
        }}
        customModalCloseButtonStyle={{
          color: '#9295A5',
        }}
      />
    </div>
  );
};
