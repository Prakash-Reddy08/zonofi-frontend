import React, { useEffect, useState } from 'react';
import './connected-accounts-display.scss';
import { theme } from '@zonofi/common';
import { ChevronDown, ChevronUp } from 'lucide-react';
import PhoneList from './phone-list';
import RadiatingDot from './radiating-dot';
import {
  dispatch,
  getAllConnectedWabaAccounts,
  getCurrentChannel,
  getWaConfigId,
  getWorkspaceId,
  updateWaConfigId,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { Popover } from '@mui/material';

interface ConnectedAccountsDisplayProps {
  variant?: 'input';
  onBack: () => void;
}

export const ConnectedAccountsDisplay: React.FC<
  ConnectedAccountsDisplayProps
> = ({ variant }) => {
  const channel = useAppSelector(getCurrentChannel);
  const [isExpanded, setIsExpanded] = useState(false);
  const [anchorEl, setAnchorEl] = useState<HTMLDivElement | null>(null);
  const [phones, setPhones] = useState<any>([]);
  const [isWaha, setIsWaha] = useState<boolean>(false);
  const handleClick = (event: React.MouseEvent<HTMLDivElement>) => {
    setAnchorEl(event.currentTarget);
    setIsExpanded(true);
  };

  const handleClose = () => {
    setAnchorEl(null);
    setIsExpanded(false);
  };

  const sellerWorkspaceId = useAppSelector(getWorkspaceId);
  const getConnectedWabaWahaAccountsResponse = useAppSelector(
    getAllConnectedWabaAccounts
  );
  // const [getConnectedWabaWahaAccounts, getConnectedWabaWahaAccountsResponse] =
  //   useLazyGetConnectedUsersDataApiQuery();

  React.useEffect(() => {
    if (getConnectedWabaWahaAccountsResponse) {
      setPhones(
        getConnectedWabaWahaAccountsResponse?.map((account) => ({
          id: account?.id,
          name: account?.displayName,
          phoneNumber: account?.whatsappPhoneNo,
          isDefault: account?.isDefault,
          provider: account?.provider,
          isActive:
            account?.status === 'active' || account?.status === 'WORKING',
        }))
      );
    }
  }, [getConnectedWabaWahaAccountsResponse]);

  React.useEffect(() => {
    if (phones?.length > 0) {
      if (isWaha) {
        dispatch(
          updateWaConfigId(
            phones.find((phone) => phone?.provider === 'WAHA')?.id
          )
        );
      } else if (phones.find((phone) => phone?.isDefault && phone?.provider)) {
        dispatch(
          updateWaConfigId(phones.find((phone) => phone?.isDefault)?.id)
        );
      } else {
        // dispatch(updateWaConfigId(phones[0]?.id));
      }
    }
  }, [phones]);

  const onManagePhones = () => {
    console.log('Managing phones...');
  };

  const connectedCount = phones?.length || 0;
  const selectedWaConfigId = useAppSelector(getWaConfigId);
  let defaultPhone = null;
  if (selectedWaConfigId) {
    defaultPhone = getConnectedWabaWahaAccountsResponse?.find(
      (item) => item?.id === selectedWaConfigId
    );
  } else {
    defaultPhone = getConnectedWabaWahaAccountsResponse?.find(
      (item, i) => item?.isDefault
    );
  }

  useEffect(() => {
    if (channel?.channelType === 'WAHA') {
      setIsWaha(true);
      const id = getConnectedWabaWahaAccountsResponse?.find(
        (item, i) => item?.provider === 'WAHA'
      )?.id;
      if (id) {
        dispatch(updateWaConfigId(id));
      }
    } else {
      setIsWaha(false);
      const id = getConnectedWabaWahaAccountsResponse?.find(
        (item, i) => item?.isDefault
      )?.id;
      if (id) {
        dispatch(updateWaConfigId(id));
      }
    }
  }, [channel, getConnectedWabaWahaAccountsResponse]);

  console.log(defaultPhone, 'this is the default phone');

  return (
    <div
      className={`msg-input-root-connections`}
      style={{
        background:
          variant === 'input' ? 'transparent' : theme.chat.input.container,
      }}
    >
      {variant === 'input' ? (
        <div className="phone-connection">
          {isWaha ? (
            <div className="connection-summary">
              <div className="connection-info">
                {defaultPhone?.displayName?.length &&
                defaultPhone?.displayName?.length > 12
                  ? `${defaultPhone.displayName.slice(0, 12)}...`
                  : defaultPhone?.displayName}
              </div>
            </div>
          ) : (
            <div className="connection-summary" onClick={handleClick}>
              <div className="connection-info">
                {defaultPhone?.displayName?.length &&
                defaultPhone?.displayName?.length > 12
                  ? `${defaultPhone.displayName.slice(0, 12)}...`
                  : defaultPhone?.displayName}
              </div>
              {isExpanded ? (
                <div
                  style={{
                    display: 'flex',
                    position: 'relative',
                    bottom: '1px',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronUp className="chevron-icon" />
                </div>
              ) : (
                <div
                  style={{
                    display: 'flex',
                    position: 'relative',
                    bottom: '1px',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <ChevronDown className="chevron-icon" />
                </div>
              )}
            </div>
          )}
        </div>
      ) : (
        <div className="phone-connection-opened">
          <div className="connection-summary" onClick={handleClick}>
            <div className="connection-info">
              <RadiatingDot isActive={true} size="small" />
              <span>{connectedCount}/10 Phone Connected</span>
            </div>
            {isExpanded ? (
              <ChevronUp className="chevron-icon" />
            ) : (
              <ChevronDown className="chevron-icon" />
            )}
          </div>
        </div>
      )}

      <Popover
        open={isExpanded}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        sx={{
          '& .MuiPaper-root': {
            borderRadius: '10px',
          },
        }}
      >
        <div className="connection-details">
          <span className="section-title">Status of Connected Phones</span>
          <PhoneList
            phones={phones || []}
            onSelect={(id) => {
              phones?.find((phone) => phone?.id === id)?.isActive &&
                dispatch(updateWaConfigId(id));
              handleClose();
            }}
            waConfigId={selectedWaConfigId}
          />
        </div>
      </Popover>
    </div>
  );
};
