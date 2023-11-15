import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import './styles.css';
import RolesOptionMenu from './roles-option-menu';
import { Image, View } from 'react-native';
import {
  dispatch,
  EntityViewType,
  getRolesList,
  RenameRoleRequest,
  Role,
  updateWorkspaceRoles,
  useAppSelector,
  useRenameRoleMutation,
} from '@zonofi/seller-rtk-store';

type Props = {
  workspaceRolesData: Role[];
  setSelectedRoleData: (data: Role) => void;
  selectedRoleData: Role;
  isLoading: boolean;
  postRenameRole: (payload: RenameRoleRequest) => void;
  setViewType: (viewType: EntityViewType) => void;
};

const RolesListLeftBody = (props: Props) => {
  const {
    workspaceRolesData,
    setSelectedRoleData,
    selectedRoleData,
    isLoading,
    postRenameRole,
    setViewType,
  } = props;
  const { theme } = useContext(ThemeContext);

  const [showAddNewRoleInput, setShowAddNewRoleInput] = useState(false);
  const [selectedRoleItemIndex, setSelectedRoleItemIndex] = useState(-1);
  const [rolesOptionsMenuOpen, setRolesOptionMenuOpen] = useState(false);
  const [isRenameRoleAcitve, setIsRenameRoleActive] = useState(false);
  const [roleNameInputValue, setRoleNameInputValue] = useState('');
  const roleNameInputRef = useRef(null);
  const isCreateRoleState = selectedRoleData?.id === '';

  useEffect(() => {
    roleNameInputRef?.current?.focus();
  }, [isRenameRoleAcitve]);

  useEffect(() => {
    roleNameInputRef?.current?.focus();
  }, [showAddNewRoleInput]);

  const itemRender = (item: Role, index) => {
    console.log(selectedRoleData, item, 'test test test');
    const isSelected = selectedRoleData?.id === item.id;

    if (isRenameRoleAcitve && isSelected) {
      return renderAddInput('rename');
    } else {
      return (
        <div
          key={index}
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
          }}
          onClick={() => {
            if (!isCreateRoleState) {
              setIsRenameRoleActive(false);
              setSelectedRoleData({ ...item });
            }
          }}
          className={
            isSelected
              ? 'roleListItemSelected'
              : isCreateRoleState
              ? 'roleListItemDisabled'
              : 'roleListItem'
          }
        >
          {/* {selectedRoleData?.id}
          {item?.id} {'test test test'} */}
          <span
            style={{
              fontFamily: theme.fontConfig.regular.fontFamily,
              fontSize: 16,
              padding: '12px 0px 12px 20px',
            }}
          >
            {item.title}
          </span>{' '}
          {isSelected && !isCreateRoleState && (
            <span
              style={
                rolesOptionsMenuOpen
                  ? { borderColor: 'rgba(68, 129, 180, 0.5)' }
                  : {}
              }
              className="optionsIconHoverStyle"
            >
              {/* <RolesOptionMenu
                rolesOptionMenuOpen={rolesOptionsMenuOpen}
                setRolesOptionMenuOpen={setRolesOptionMenuOpen}
                setIsRenameRoleActive={(val) => {
                  setRoleNameInputValue(item.title);
                  setIsRenameRoleActive(val);
                }}
              /> */}
            </span>
          )}
        </div>
      );
    }
  };

  const renderAddButton = () => {
    return (
      <div
        style={{
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 16,
          padding: '12px 0px 12px 20px',
          color: theme.communication.accordionIcon,
          cursor: 'pointer',
        }}
        onClick={() => {
          setRoleNameInputValue('');
          setShowAddNewRoleInput(true);
        }}
      >
        + Add New Role
      </div>
    );
  };

  const handleRenameRole = () => {
    const payload = {
      title: roleNameInputValue,
      slug: selectedRoleData.slug,
    };

    postRenameRole(payload);
  };
  const workspaceRoles = useAppSelector(getRolesList).roles;
  const handleCreateRoleInputAccept = () => {
    const newRole: Role = {
      id: '',
      title: roleNameInputValue,
      slug: '',
      description: '',
      permissions: [],
    };
    const newWorkspaceRoles = [...workspaceRoles, newRole];
    dispatch(updateWorkspaceRoles({ roles: newWorkspaceRoles }));
    setShowAddNewRoleInput(false);
    setSelectedRoleData({ ...newRole });
    setIsRenameRoleActive(false);
    setViewType('dataCreate');
  };

  const renderAddInput = (type: 'rename' | 'create') => {
    return (
      <div
        style={{
          fontFamily: theme.fontConfig.semiBold.fontFamily,
          fontSize: 16,
          padding: '12px 0px 12px 20px',
          // color: theme.communication.accordionIcon,
          backgroundColor: `${theme.communication.userChatBubbleBg}50`,
          justifyContent: 'space-between',
          display: 'flex',
          flexDirection: 'row',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center' }}>
          <input
            ref={roleNameInputRef}
            className="addNewRoleInput"
            style={{
              borderStyle: 'none',
              backgroundColor: `${theme.communication.userChatBubbleBg}10`,
              color: '#1D1D22',
            }}
            placeholder="Enter Role Name"
            value={roleNameInputValue}
            onChange={(e) => setRoleNameInputValue(e.target.value)}
            onKeyUp={(e) => {
              if (e.code === 'Enter') {
                if (type === 'rename') {
                  handleRenameRole();
                } else {
                  handleCreateRoleInputAccept();
                }
              }
            }}
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <div
            style={{ marginRight: 14 }}
            onClick={() =>
              type === 'rename'
                ? handleRenameRole()
                : handleCreateRoleInputAccept()
            }
            className="iconHoverStyle"
          >
            <Image
              resizeMode="contain"
              source={{ uri: SHARED_SVGS.TickIcon }}
              style={{
                height: 24,
                width: 24,
              }}
            />
          </div>
          <div
            style={{ marginRight: 14 }}
            onClick={() =>
              type === 'rename'
                ? setIsRenameRoleActive(false)
                : setShowAddNewRoleInput(false)
            }
            className="iconHoverStyle"
          >
            <Image
              resizeMode="contain"
              source={{ uri: SHARED_SVGS.CrossIcon }}
              style={{
                height: 24,
                width: 24,
              }}
            />
          </div>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        paddingTop: '8px',
        flex: 1,
      }}
    >
      <span style={{ marginBottom: '12px' }}>
        {console.log(workspaceRolesData, selectedRoleData, 'this is a test')}
        {workspaceRolesData.map((item, index) => itemRender(item, index))}
      </span>
      {/* {!showAddNewRoleInput && !isCreateRoleState && renderAddButton()} */}
      {showAddNewRoleInput && renderAddInput('create')}
    </div>
  );
};

export default RolesListLeftBody;
