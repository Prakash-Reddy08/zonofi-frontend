import { ThemeContext } from '@zonofi/shared';
import React, { useContext, useState } from 'react';
import './styles.css';
import RolesOptionMenu from './roles-option-menu';

type Props = {};

const dummyData = ['Admin', 'Manager', 'Operator', 'User'];

const RolesListLeftBody = (props: Props) => {
  const { theme } = useContext(ThemeContext);
  const [showAddNewRoleInput, setShowAddNewRoleInput] = useState(false);

  const itemRender = (item, index) => {
    return (
      <div
        key={index}
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
        }}
        className="roleListItem"
      >
        <span
          style={{
            fontFamily: theme.fontConfig.regular.fontFamily,
            fontSize: 16,
            padding: '12px 0px 12px 20px',
          }}
        >
          {item}
        </span>{' '}
        <span
          style={{
            marginRight: '12px',
            alignItems: 'center',
            width: 32,
            height: 32,
            border: `1px solid #4481B480`,
            borderRadius: 4,
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <RolesOptionMenu />
        </span>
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
        <div>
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
        <div>
          <span style={{ marginRight: 14 }}>1</span>
          <span style={{ marginRight: 14 }}>2</span>
        </div>
      </div>
    );
  };

  return (
    <div
      style={{
        paddingTop: '8px',
      }}
    >
      <span style={{ marginBottom: '12px' }}>
        {dummyData.map((item, index) => itemRender(item, index))}
      </span>
      {!showAddNewRoleInput && renderAddButton()}
      {showAddNewRoleInput && renderAddInput()}
    </div>
  );
};

export default RolesListLeftBody;
