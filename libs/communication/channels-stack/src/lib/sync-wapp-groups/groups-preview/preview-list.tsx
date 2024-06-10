import {
  PreviewWhatsAppSyncCustomer,
  PreviewWhatsAppSyncGroup,
} from '@zonofi/seller-rtk-store';
import React, { useContext } from 'react';
import { Avatar } from '../../avatar/avatar';
import { ListSkeleton, ThemeContext } from '@zonofi/shared';

export const PreviewList: React.FC<{
  isLoading: boolean;
  groups: PreviewWhatsAppSyncGroup[];
  selectedGroupName: string;
  onGroupSelected: (val: PreviewWhatsAppSyncGroup) => any;
}> = ({ isLoading, groups, selectedGroupName, onGroupSelected }) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="sync-wapp-groups-list">
      <div className="sync-wapp-groups-section">
        <span
          className="sync-wapp-groups-heading comms-font-size-small"
          style={{ ...theme.fontConfig.regular }}
        >
          New Groups
        </span>
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          groups?.map((group) => {
            if (group?.isNew) {
              return (
                <div
                  className={`sync-wapp-groups-list-item ${
                    group?.name === selectedGroupName ? 'selected-group' : ''
                  }`}
                  onClick={() => onGroupSelected(group)}
                >
                  <Avatar title={group?.name} />
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-medium"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    {group?.name}
                  </span>
                </div>
              );
            }
          })
        )}
      </div>
      <div className="sync-wapp-groups-section">
        <span
          className="sync-wapp-groups-heading"
          style={{ ...theme.fontConfig.regular }}
        >
          Existing Groups
        </span>
        {isLoading ? (
          <div
            style={{
              padding: 15,
            }}
          >
            <ListSkeleton rows={3} />
          </div>
        ) : (
          groups?.map((group) => {
            if (!group?.isNew) {
              return (
                <div
                  className={`sync-wapp-groups-list-item ${
                    group?.name === selectedGroupName ? 'selected-group' : ''
                  }`}
                  onClick={() => onGroupSelected(group)}
                >
                  <Avatar title={group?.name} />
                  <span
                    className="sync-wapp-groups-list-item-name comms-font-size-medium"
                    style={{ ...theme.fontConfig.regular }}
                  >
                    {group?.name}
                  </span>
                </div>
              );
            }
          })
        )}
      </div>
    </div>
  );
};
