import { LoadingSpinner, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import './styles.css';
import RolesOptionMenu from './roles-option-menu';
import { Image, View } from 'react-native';
import { Role } from '@zonofi/seller-rtk-store';

type Props = {
  workspaceRolesData: Role[];
  setSelectedRoleData: (data: Role) => void;
  selectedRoleData: Role;
  isLoading: boolean;
};

const RolesListLeftBody = (props: Props) => {
  const {
    workspaceRolesData,
    setSelectedRoleData,
    selectedRoleData,
    isLoading,
  } = props;
  const { theme } = useContext(ThemeContext);
  const [showAddNewRoleInput, setShowAddNewRoleInput] = useState(false);
  const [selectedRoleItemIndex, setSelectedRoleItemIndex] = useState(-1);
  const [rolesOptionsMenuOpen, setRolesOptionMenuOpen] = useState(false);

  const itemRender = (item: Role, index) => {
    const isSelected = selectedRoleData.id === item.id;
    return (
      <div
        key={index}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          cursor: 'pointer',
        }}
        onClick={() => setSelectedRoleData(item)}
        className={isSelected ? 'roleListItemSelected' : 'roleListItem'}
      >
        <span
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 16,
            padding: '12px 0px 12px 20px',
          }}
        >
          {item.title}
        </span>{' '}
        {isSelected && (
          <span
            style={
              rolesOptionsMenuOpen
                ? { borderColor: 'rgba(68, 129, 180, 0.5)' }
                : {}
            }
            className="optionsIconHoverStyle"
          >
            <RolesOptionMenu
              rolesOptionMenuOpen={rolesOptionsMenuOpen}
              setRolesOptionMenuOpen={setRolesOptionMenuOpen}
            />
          </span>
        )}
      </div>
    );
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
        onClick={() => setShowAddNewRoleInput(true)}
      >
        + Add New Role
      </div>
    );
  };

  const renderAddInput = () => {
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
            className="addNewRoleInput"
            style={{
              borderStyle: 'none',
              backgroundColor: `${theme.communication.userChatBubbleBg}10`,
              color: '#1D1D22',
            }}
            placeholder="Enter Role Name"
          />
        </div>
        <div style={{ display: 'flex', flexDirection: 'row' }}>
          <div style={{ marginRight: 14 }} className="iconHoverStyle">
            <Image
              resizeMode="contain"
              source={{ uri: SHARED_SVGS.TickIcon }}
              style={{
                height: 24,
                width: 24,
              }}
            />
          </div>
          <div style={{ marginRight: 14 }} className="iconHoverStyle">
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
        {workspaceRolesData.map((item, index) => itemRender(item, index))}
      </span>
      {!showAddNewRoleInput && renderAddButton()}
      {showAddNewRoleInput && renderAddInput()}
    </div>
  );
};

export default RolesListLeftBody;
