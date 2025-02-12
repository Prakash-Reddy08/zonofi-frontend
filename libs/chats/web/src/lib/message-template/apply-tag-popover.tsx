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
import { MessageTagKeyProps, useGetMessageData } from '@zonofi/chats-common';
import { useTagManagement } from '@zonofi/chats-common';
import { useOuterClick } from '../helpers';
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
  selectedTag: MessageTagKeyProps | null;
  setSelectedTag: React.Dispatch<
    React.SetStateAction<MessageTagKeyProps | null>
  >;
  envelope: MessageEnvelope;
}> = ({ selectedTag, setSelectedTag, envelope }) => {
  // const {
  //   getLastActionTimetokenForSubTag,
  //   updateLastActionTimetoken,
  //   getLatestActionTimetokenForTag,
  // } = useGetMessageData(envelope);
  const { getLastActionToken, updateActionToken } = useTagManagement(envelope);

  const { theme } = useContext(ThemeContext);

  const [anchorEl, setAnchorEl] = useState(null);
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
    { label: 'Financial', value: 'financial' },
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

  const [latestSelectedSubTag, setLatestSelectedSubTag] = useState<
    MessageTagKeyProps['sub_tag']
  >(selectedTag?.sub_tag);

  const getParentTab = (tag: MessageTagKeyProps['sub_tag']) => {
    for (const [category, tags] of Object.entries(TAG_MAP)) {
      if (tags.includes(tag)) {
        return category;
      } else {
        return 'order';
      }
    }
    return 'null';
  };

  React.useEffect(() => {
    console.log({ selectedTag });
    if (selectedTag?.sub_tag) {
      console.log('SelectedTag.sub_tag exists');
      // Find which category the subtag belongs to
      for (const [category, tags] of Object.entries(TAG_MAP)) {
        if (tags.includes(selectedTag?.sub_tag)) {
          setSelectedTab(category);
          break;
        }
      }
    }
  }, [selectedTag]);

  React.useEffect(() => {
    if (updateTagResponse?.isSuccess) {
      handleClose();
    }
  }, [updateTagResponse?.isSuccess]);

  React.useEffect(() => {
    if (selectedTag?.sub_tag === 'unknown') {
      setSelectedTag({
        tag: 'business', // Ensure `tag` is always defined
        sub_tag: '', // Update `sub_tag`
      });
    }
    setSelectedTab('order');
  }, []);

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

  // function getLatestActionTimetoken(envelope: MessageEnvelope): string {
  //   return Object.values(envelope?.actions?.tags)
  //     .flat() // Flatten all tag arrays into a single array
  //     .reduce(
  //       (latest, action) =>
  //         Number(action?.actionTimetoken) > Number(latest)
  //           ? action?.actionTimetoken.toString()
  //           : latest,
  //       '0'
  //     );
  // }

  // // Extract latest actionTimeToken
  // const latestActionToken = getLatestActionTimetoken(envelope);

  const handleTagUpdate = () => {
    console.log(envelope);
    if (!selectedTag?.tag || !selectedTag?.sub_tag) {
      console.warn('Skipping API call: tag or sub_tag is missing.');
      return;
    }

    // Get the last known token for this sub_tag
    const lastToken = getLastActionToken(selectedTag.sub_tag);

    updateTag({
      body: {
        channel: currentChannel?.id || '',
        messageTimetoken: envelope?.timetoken,
        type: 'tags',
        value: `{"tag":"business","sub_tag":"${selectedTag.sub_tag}"}`,
        messageId: envelope?.message?._id,
        waConfigId: envelope?.message?.waConfigId || '',
        actionTimeTokenForLastAction: lastToken,
      },
      params: {
        sellerWorkspaceId: workspaceId,
      },
    }).then(() => {
      // Only update our token history if the API call succeeds
      if (lastToken) {
        updateActionToken(selectedTag.sub_tag, lastToken);
      }
    });

    handleClose();
  };

  const handleSubTagChange = (tag: MessageTagKeyProps['sub_tag']) => {
    setLatestSelectedSubTag(tag); // Store only the latest sub_tag
  };

  const popoverRef = useOuterClick((event) => {
    if ((event.target as Element).closest('apply-tag')) return;
    setAnchorEl(null);
  });

  return (
    <div onClick={handleClick} className="apply-tag" ref={popoverRef}>
      <div
        style={{
          borderRadius: 4,
          ...(anchorEl ? { backgroundColor: '#2B8EC5' } : {}),
          padding: 4,
          display: 'flex',
          alignItems: 'center',
          marginLeft: 4,
          cursor: 'pointer',
        }}
        className="apply-tag-icon-btn"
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
        slotProps={{
          paper: {
            onClick: (e) => e.stopPropagation(), // Prevent clicks inside from closing
          },
        }}
      >
        <div className="apply-tag-popup">
          <div
            className="apply-tag-header comms-font-size-regular"
            style={{ ...theme.fontConfig.semiBold }}
          >
            <span className="apply-tag-header-name primary-font-semibold">
              Modify Tags
            </span>
            <span
              className="apply-tag-clear"
              onClick={(e) => {
                // setSelectedTag({ tag: null, sub_tag: 'null' });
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
            <div style={{ minWidth: 135, borderRight: '1px solid #D9D9D9' }}>
              <Tabs
                value={selectedTab.length > 0 ? selectedTab : 'order'}
                onChange={(_, newValue) => {
                  setSelectedTag((prev) => ({
                    ...prev,
                    tag: newValue,
                    sub_tag:
                      newValue === getParentTab(latestSelectedSubTag)
                        ? latestSelectedSubTag
                        : 'null',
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
              {TAG_MAP[selectedTab as keyof typeof TAG_MAP]?.map((tag: any) => (
                <div className="apply-tag-filter">
                  <Radio
                    size="small"
                    checked={latestSelectedSubTag === tag}
                    onChange={() => {
                      handleSubTagChange(tag);
                      setSelectedTag({
                        tag:
                          (getParentTab(tag) as MessageTagKeyProps['tag']) ||
                          'business', // Ensure `tag` is always defined
                        sub_tag: tag, // Update `sub_tag`
                      });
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
            {/* <span
              className="apply-tag-clear-filter-container-text"
              onClick={() => {
                setSelectedTag({ tag: '', sub_tag: '' });
              }}
            ></span> */}
            {tabs?.length !== 0 && (
              <div
                className={`apply-tag-apply-btn ${
                  updateTagResponse?.isLoading
                    ? 'apply-tag-apply-btn-loading'
                    : ''
                } `}
                onClick={handleTagUpdate}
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
