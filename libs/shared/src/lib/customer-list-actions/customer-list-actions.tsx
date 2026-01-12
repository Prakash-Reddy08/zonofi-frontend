//@ts-nocheck
import React, { useContext, useState } from 'react';
import Popup from 'reactjs-popup';
import { ThemeContext } from '../contexts/ThemeContext';
import { SHARED_SVGS } from '../assets';
import './customer-list-action.scss';

/* eslint-disable-next-line */
export interface CustomerListActionsProps {
  rowData: any;
  inviteViaEmail: any;
  fetchCustomerStatus: any;
  setEditGroupModal: any;
  setData: any;
  alignment: string;
  shareLinkHandler: () => void;
  onClickEdit: (id: number) => any;
  updateCustomer: any;
}

export const CustomerListActions: React.FC<CustomerListActionsProps> = ({
  rowData,
  inviteViaEmail,
  fetchCustomerStatus,
  setEditGroupModal,
  setData,
  alignment,
  shareLinkHandler,
  onClickEdit,
  updateCustomer,
}) => {
  const currentTheme = useContext(ThemeContext);
  const { theme } = currentTheme;

  // State to track hover status and popup visibility
  const [isHovered, setIsHovered] = useState(false);
  const [isPopupOpen, setIsPopupOpen] = useState(false);

  const inviteOptions = (inviteId: any, senderWorkspaceId: any) => {
    return (
      <div className="popup-container">
        <div
          className="popup-row"
          onClick={() =>
            inviteViaEmail &&
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'EMAIL',
            })
          }
        >
          <img src={SHARED_SVGS.Email} alt="Email" className="popup-icon" />
          <span
            className="popup-text"
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Invite with email
          </span>
        </div>
        <div
          className="popup-row"
          onClick={() =>
            inviteViaEmail &&
            inviteViaEmail({
              inviteId,
              senderWorkspaceId,
              reInviteType: 'SMS',
            })
          }
        >
          <img src={SHARED_SVGS.Sms} alt="SMS" className="popup-icon" />
          <span
            className="popup-text"
            style={{
              color: theme.text.primary,
              fontFamily: theme.fontConfig.regular.fontFamily,
            }}
          >
            Invite with SMS
          </span>
        </div>
      </div>
    );
  };

  const renderReInviteOptions = (
    inviteId: string,
    senderWorkspaceId: string
  ) => {
    return (
      <Popup
        trigger={
          <div className="popup-row">
            <img
              src={SHARED_SVGS.ReInviteIcon}
              alt="Re-Invite"
              className="popup-icon"
            />
            <span
              className="popup-text"
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
            >
              Re-Invite
            </span>
          </div>
        }
        position={['bottom right']}
        on={['click']}
        arrow={false}
        closeOnDocumentClick
      >
        {inviteOptions(inviteId, senderWorkspaceId)}
      </Popup>
    );
  };

  const renderPopOver = (item: any) => {
    const { senderWorkspaceId } = item;
    const inviteId = item?.id;
    const isActive = item?.isActive === 1 ? true : false;

    return (
      <Popup
        trigger={
          <span
            className={`dots-icon ${isHovered || isPopupOpen ? 'active' : ''}`}
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            <img
              src={
                isHovered || isPopupOpen
                  ? SHARED_SVGS.DotmenuActiveIcon
                  : SHARED_SVGS.DotmenuIcon
              }
              alt="Dot menu icon"
            />
          </span>
        }
        position={['bottom right']}
        on={['click']}
        closeOnDocumentClick
        nested
        onOpen={() => setIsPopupOpen(true)}
        onClose={() => setIsPopupOpen(false)}
      >
        <div className="popup-container">
          {onClickEdit && (
            <div
              className="popup-row"
              onClick={() => onClickEdit && onClickEdit(inviteId)}
            >
              <SHARED_SVGS.EditIconNew
                color="black"
                style={{
                  height: 20,
                  width: 20,
                }}
              />
              <span
                className="popup-text"
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                id="generic-table-cell-text"
              >
                Edit
              </span>
            </div>
          )}

          {item.status === 'P' &&
            renderReInviteOptions(inviteId, senderWorkspaceId)}

          <div
            className="popup-row"
            onClick={() =>
              fetchCustomerStatus &&
              fetchCustomerStatus({
                workspaceId: item?.id,
                isActive: !isActive,
              })
            }
          >
            <img
              src={
                item?.isActive === 1
                  ? SHARED_SVGS.LockNewIcon
                  : SHARED_SVGS.UnLockNewIcon
              }
              alt={item?.isActive === 1 ? 'Lock' : 'Unlock'}
              className="popup-icon"
            />
            <span
              className="popup-text"
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              id="generic-table-cell-text"
            >
              {item?.isActive === 1 ? 'Lock' : 'Unlock'}
            </span>
          </div>

          <div
            className="popup-row"
            onClick={() => {
              console.log('Enter Keeeee');
              updateCustomer();
            }}
          >
            <img
              src={SHARED_SVGS.PlusIcon}
              alt={'make as contact'}
              className="popup-icon"
            />
            <span
              className="popup-text"
              style={{
                color: theme.text.primary,
                fontFamily: theme.fontConfig.regular.fontFamily,
              }}
              id="generic-table-cell-text"
            >
              Make as Contact
            </span>
          </div>

          {item?.customerGroups && item?.customerGroups?.length > 0 && (
            <div
              className="popup-row"
              onClick={() => {
                setEditGroupModal(true);
                setData(item);
              }}
            >
              <span
                className="popup-text"
                style={{
                  color: theme.text.primary,
                  fontFamily: theme.fontConfig.regular.fontFamily,
                }}
                id="generic-table-cell-text"
              >
                Edit Assigned Groups
              </span>
            </div>
          )}
        </div>
      </Popup>
    );
  };

  return (
    <div
      className="customer-list-actions"
      style={{
        justifyContent: alignment,
      }}
    >
      {renderPopOver(rowData)}
    </div>
  );
};

export default CustomerListActions;
