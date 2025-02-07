import React, { useContext, useState } from 'react';
import Popover from '@mui/material/Popover';
import IconButton from '@mui/material/IconButton';
import Tabs from '@mui/material/Tabs';
import './apply-tag-popover.scss';
import { CustomSvg, SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Box, Divider, Skeleton, Tab, Radio } from '@mui/material';
import { isNull } from 'lodash';
import { truncate } from 'fs';
import {
  getCurrentChannel,
  getWorkspaceId,
  useAddMessageReactionMutation,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { MessageEnvelope } from '@zonofi/common';

const TAG_MAP = {
  order: [
    'create_order',
    'modify_order',
    'cancel_order',
    'order_enquiry',
    'product_enquiry',
    'delivery_enquiry',
    'return',
    'stock_update',
    'negotiation',
    'discount',
  ],
  financial: ['payment', 'invoice', 'ledger', 'credit_note', 'refund'],
  support: ['issue', 'support_request', 'query'],
};

interface Action {
  uuid: string;
  actionTimetoken: string;
}

// type Tags = Record<string, Action[]>;

export const ApplyTagPopover: React.FC<{
  initialTag: { tag: string; subTag: string };
  envelope: MessageEnvelope;
}> = ({ initialTag, envelope }) => {
  const { theme } = useContext(ThemeContext);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const [selectedTag, setSelectedTag] = useState<{
    tag: string;
    subTag: string;
  }>(initialTag);
  const [updateTag, updateTagResponse] = useAddMessageReactionMutation();
  const handleClick = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const handleClose = () => {
    setAnchorEl(null);
  };
  const open = Boolean(anchorEl);
  const tabsData = [
    { label: 'Order', value: 'order' },
    { label: 'Finacial', value: 'financial' },
    { label: 'Support', value: 'support' },
  ];

  const commonStyles = {
    className: 'apply-tag-tab comms-font-size-regular',
    style: { ...theme.fontConfig.semiBold, alignItems: 'start' },
    sx: {
      '&.Mui-selected': {
        color: '#32A7E8',
        alignItems: 'start',
        backgroundColor: '#EBF6FD',
      },
      '&:hover': {},
    },
  };
  const [selectedTab, setSelectedTab] = useState<string>('');

  React.useEffect(() => {
    if (initialTag.tag) {
      // Find which category the subtag belongs to
      for (const [category, tags] of Object.entries(TAG_MAP)) {
        if (tags.includes(initialTag.subTag)) {
          setSelectedTab(category);
          break;
        }
      }
    }
  }, [initialTag]);

  React.useEffect(() => {
    if (updateTagResponse?.isSuccess) {
      handleClose();
    }
  }, [updateTagResponse?.isSuccess]);

  const tabs = React.useMemo(() => {
    return tabsData.map((tab) => (
      <Tab
        key={tab.value}
        label={<span className="tab-label">{tab.label}</span>}
        onClick={() => {
          setSelectedTab(tab.value);
        }}
        value={tab.value}
        {...commonStyles}
      />
    ));
  }, [commonStyles]);
  const currentChannel = useAppSelector(getCurrentChannel);

  const workspaceId = useAppSelector(getWorkspaceId);

  function getLatestActionTimetoken(envelope: MessageEnvelope): string {
    return Object.values(envelope?.actions?.tags)
      .flat() // Flatten all tag arrays into a single array
      .reduce(
        (latest, action) =>
          Number(action?.actionTimetoken) > Number(latest)
            ? action?.actionTimetoken.toString()
            : latest,
        '0'
      );
  }

  // Extract latest actionTimeToken
  const latestActionToken = getLatestActionTimetoken(envelope);

  return (
    <div onClick={handleClick} className="apply-tag">
      <div
        style={{
          borderRadius: 4,
          backgroundColor: anchorEl ? '#2B8EC5' : 'transparent',
          padding: 4,
          display: 'flex',
          alignItems: 'center',
          marginLeft: 4,
          cursor: 'pointer',
        }}
      >
        <img
          src={
            anchorEl
              ? SHARED_SVGS.EditPencilIconWhite
              : SHARED_SVGS.EditPencilIcon
          }
          style={{ width: 10, height: 10 }}
        />
      </div>
      <Popover
        id={''}
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'center',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'left',
        }}
      >
        <div className="apply-tag-popup">
          <div
            className="apply-tag-header comms-font-size-regular"
            style={{ ...theme.fontConfig.semiBold }}
          >
            <span className="apply-tag-header-name">Tags</span>
            <span
              className="apply-tag-clear"
              onClick={() => {
                setSelectedTag({ tag: '', subTag: '' });
                handleClose();
              }}
            >
              <img
                src={SHARED_SVGS?.CrossIcon}
                alt="close Icon"
                width={16}
                height={16}
              />
            </span>
          </div>
          <div className="apply-tag-tabs-and-filters">
            <div style={{ minWidth: 172, borderRight: '1px solid #D9D9D9' }}>
              <Tabs
                value={selectedTag.tag}
                onChange={(_, newValue) => {
                  setSelectedTag((prev) => ({
                    ...prev,
                    tag: newValue,
                    subTag: '',
                  }));
                }}
                orientation="vertical"
                sx={{
                  '& .MuiTabs-indicator': {
                    display: 'none',
                  },
                }}
              >
                {tabs}
              </Tabs>
            </div>
            <div className="apply-tag-filters">
              {TAG_MAP[selectedTab as keyof typeof TAG_MAP]?.map((tag) => (
                <div className="apply-tag-filter">
                  <Radio
                    size="small"
                    checked={selectedTag.subTag === tag}
                    onChange={() => {
                      setSelectedTag((prev) => ({ ...prev, subTag: tag }));
                    }}
                    sx={{
                      '&.Mui-checked': {
                        color: '#32A7E8',
                      },
                    }}
                  />
                  <span className="apply-tag-filter-tag">
                    {' '}
                    <img
                      src={SHARED_SVGS.TagBlackIcon}
                      width={16}
                      height={16}
                    />{' '}
                  </span>
                  <span className="apply-tag-filter-text comms-font-size-regular">
                    {tag
                      .split('_')
                      .map(
                        (word) => word.charAt(0).toUpperCase() + word.slice(1)
                      )
                      .join(' ')}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="apply-tag-footer">
            <span
              className="apply-tag-clear-filter-container-text"
              onClick={() => {
                setSelectedTag({ tag: '', subTag: '' });
              }}
            ></span>
            {tabs?.length !== 0 && (
              <div
                className={`apply-tag-apply-btn ${
                  updateTagResponse?.isLoading
                    ? 'apply-tag-apply-btn-loading'
                    : ''
                } `}
                onClick={() => {
                  handleClose();
                  updateTag({
                    body: {
                      channel: currentChannel?.id || '',
                      messageTimetoken: envelope?.timetoken,
                      type: 'tags',
                      value: `{"tag":"business","sub_tag":"${selectedTag.subTag}"}`,
                      messageId: envelope?.message?._id,
                      waConfigId: envelope?.message?.waConfigId || '',
                      actionTimeTokenForLastAction: latestActionToken,
                    },
                    params: {
                      sellerWorkspaceId: workspaceId,
                    },
                  });
                }}
              >
                <span
                  className="comms-font-size-regular"
                  style={theme.fontConfig.semiBold}
                >
                  {updateTagResponse?.isLoading ? 'Applying...' : 'Save'}
                </span>
              </div>
            )}
          </div>
        </div>
      </Popover>
    </div>
  );
};
