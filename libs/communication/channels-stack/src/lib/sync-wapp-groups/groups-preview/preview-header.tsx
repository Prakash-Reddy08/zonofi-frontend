import React, { useContext } from 'react';
import { Skeleton } from '@mui/material';
import { Avatar } from '../../avatar/avatar';
import { ThemeContext } from '@zonofi/shared';
import { PreviewWhatsAppSyncGroup } from '@zonofi/seller-rtk-store';

export const PreviewHeader: React.FC<{
  isLoading: boolean;
  isMapping: boolean;
  groups: PreviewWhatsAppSyncGroup[];
  selectedGroupName: string;
  newCustomerCount: number;
  existingCustomerCount: number;
}> = ({
  isLoading,
  isMapping,
  groups,
  selectedGroupName,
  newCustomerCount,
  existingCustomerCount,
}) => {
  const { theme } = useContext(ThemeContext);

  return (
    <div className="sync-wapp-groups-main-header">
      <div className="sync-wapp-groups-list-header">
        <span
          className="sync-wapp-groups-list-header-text comms-font-size-medium"
          style={{ ...theme.fontConfig.semiBold }}
        >
          {isLoading ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={60}
            />
          ) : (
            `${groups?.length} Groups`
          )}
        </span>
        <span
          className="sync-wapp-groups-list-header-text comms-font-size-small"
          style={{
            ...theme.fontConfig.regular,
            color: '#6e6e6e',
            fontSize: 12,
          }}
        >
          {isLoading ? (
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={100}
            />
          ) : (
            `extracted from your WhatsApp`
          )}
        </span>
      </div>
      <div className="sync-wapp-groups-details-header">
        {isLoading ? (
          <div>
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={90}
            />
            <Skeleton
              animation="wave"
              variant="text"
              sx={{ fontSize: 14 }}
              width={60}
            />
          </div>
        ) : (
          <>
            <div className="sync-wapp-groups-details-title">
              <Avatar
                title={
                  groups?.find((group) => group?.name === selectedGroupName)
                    ?.name
                }
              />
              <div className="sync-wapp-groups-details-title-name">
                <span
                  className="comms-font-size-medium"
                  style={{
                    ...theme.fontConfig.regular,
                  }}
                >
                  {
                    groups?.find((group) => group?.name === selectedGroupName)
                      ?.name
                  }
                </span>
                <div
                  className="sync-wapp-groups-details-title-status comms-font-size-small"
                  style={{
                    ...theme.fontConfig.regular,
                  }}
                >
                  {isMapping ? (
                    'Mapping...'
                  ) : (
                    <>
                      {newCustomerCount ? (
                        <span
                          style={{
                            color: '#2ABB7F',
                          }}
                        >
                          {`${newCustomerCount} New Customers`}
                        </span>
                      ) : null}
                      {newCustomerCount && existingCustomerCount ? (
                        <div className="dot" />
                      ) : null}
                      {existingCustomerCount ? (
                        <span>{`${existingCustomerCount} Existing Customers`}</span>
                      ) : null}
                    </>
                  )}
                </div>
              </div>
            </div>
            <div></div>
          </>
        )}
      </div>
    </div>
  );
};
