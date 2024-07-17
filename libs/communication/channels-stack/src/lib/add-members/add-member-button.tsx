import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { useContext } from 'react';
import Icon from 'react-native-easy-icon';
import React from 'react';
import { ActivityIndicator } from 'react-native';

interface AddMemberButtonProps {
  memberId: string;
  memberList: string[];
  onAddMember: (val: string) => void;
  onRemoveMember: (val: string) => void;
  isDisabled: boolean;
  isLoading?: boolean;
}

export const AddMemberButton: React.FC<AddMemberButtonProps> = ({
  memberId,
  memberList,
  onAddMember,
  onRemoveMember,
  isDisabled,
  isLoading = false,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div style={{ display: 'flex', flexDirection: 'row' }}>
      {isLoading ? (
        <ActivityIndicator color={'#4481B4'} />
      ) : memberList?.includes(memberId) ? (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: '#6BBE4D',
            alignItems: 'center',
            justifyContent: 'center',
            display: 'flex',
          }}
        >
          <img
            alt=""
            src={SHARED_SVGS.Verified}
            style={{ marginRight: 4, height: 16 }}
          />
          Added
          <img
            src={SHARED_SVGS.DeleteIcon}
            alt=""
            style={{
              marginLeft: 12,
              height: 16,
              cursor: 'pointer',
            }}
            onClick={() => onRemoveMember(memberId)}
          />
        </span>
      ) : isDisabled ? (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: 'orange',
            alignItems: 'center',
            justifyContent: 'center',
            display: 'flex',
          }}
        >
          {/* <img
            alt=""
            src={SHARED_SVGS.Verified}
            style={{ marginRight: 4, height: 16 }}
          /> */}
          Adding
        </span>
      ) : (
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: 14,
            color: isDisabled ? '#808285' : theme.secondary,
            cursor: !isDisabled ? 'pointer' : undefined,
          }}
          onClick={() => {
            !isDisabled && onAddMember(memberId);
          }}
        >
          <Icon
            type="antdesign"
            name="plus"
            size={14}
            color={isDisabled ? '#808285' : theme.secondary}
            style={{ marginRight: 4 }}
          />
          Add
        </span>
      )}
    </div>
  );
};
