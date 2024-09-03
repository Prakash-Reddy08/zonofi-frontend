import { Skeleton } from '@mui/material';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';
import {
  getCurrentChannel,
  getWorkspaceId,
  useAppSelector,
  useLazySearchCustomerQuery,
} from '@zonofi/seller-rtk-store';
import { Avatar, Theme, ThemeContext } from '@zonofi/shared';
import React, { useEffect } from 'react';

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  avatarTitle: {
    display: 'flex',
    marginBottom: 12,
  },
  channelDetailsContainer: {
    padding: '12px 14px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'stretch',
    borderBottom: '1px solid #DFE0E0',
  },
  channelDetailsValue: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    marginBottom: 6,
    display: 'flex',
    alignItems: 'center',
    color: '#676769',
  },
  channelDetailsHeader: {
    ...theme.fontConfig.semiBold,
    fontSize: 14,
    marginBottom: 5,
  },
});

export const ThreadListCustomerDetails: React.FC<any> = () => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const currentChannel = useAppSelector(getCurrentChannel);

  const [fetchSelectedCustomerDetails, fetchSelectedCustomerDetailsResponse] =
    useLazySearchCustomerQuery();

  const workspaceId = useAppSelector(getWorkspaceId);

  const renderWithSkeleton = (value) => {
    return fetchSelectedCustomerDetailsResponse?.isFetching ? (
      <Skeleton
        animation="wave"
        variant="text"
        sx={{ fontSize: '12px' }}
        width={100}
      />
    ) : (
      value
    );
  };

  useEffect(() => {
    if (currentChannel?.customerId) {
      fetchSelectedCustomerDetails({
        workspaceId: workspaceId,
        inviteId: currentChannel?.customerId,
        includeInactive: true,
        includeCFA: true,
      });
    }
  }, [currentChannel]);

  return (
    <div style={{ width: 360, borderLeft: '1px solid #DFE0E0' }}>
      <div style={styles.channelDetailsContainer}>
        <div style={styles.avatarTitle}>
          <Avatar title={currentChannel?.channelName} size={25} />
          <div style={{ marginLeft: 8 }}>
            <span style={styles.channelDetailsHeader}>
              {currentChannel?.channelName}
            </span>
            <span style={styles.channelDetailsValue}>
              {renderWithSkeleton(
                fetchSelectedCustomerDetailsResponse?.data?.cityName
              )}
            </span>
          </div>
        </div>
        <span style={styles.channelDetailsValue}>
          <COMMS_SVGS.MemberIcon
            width={18}
            height={18}
            style={{ marginRight: 5 }}
          />
          {renderWithSkeleton(fetchSelectedCustomerDetailsResponse?.data?.name)}
        </span>
        <span style={styles.channelDetailsValue}>
          <COMMS_SVGS.Email width={16} height={16} style={{ marginRight: 6 }} />
          {renderWithSkeleton(
            fetchSelectedCustomerDetailsResponse?.data?.email
          )}
        </span>
        <span style={styles.channelDetailsValue}>
          {renderWithSkeleton(
            fetchSelectedCustomerDetailsResponse?.data?.telephone
              ? `+91 ${fetchSelectedCustomerDetailsResponse?.data?.telephone?.substring(
                  3
                )}`
              : ''
          )}
        </span>
      </div>
      <div style={{ backgroundColor: '#ECF0F4' }}></div>
    </div>
  );
};
