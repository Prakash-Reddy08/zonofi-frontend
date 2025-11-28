import React, { useContext, useState } from 'react';
import Tabs from '@mui/material/Tabs';
import './apply-tag-popover.scss';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import { Tab, Radio, Popover } from '@mui/material';
import {
  dispatch,
  getChatActionDrawer,
  updateChatActionDrawer,
  useAppSelector,
} from '@zonofi/seller-rtk-store';
import { ChatActionType, MessageEnvelope } from '@zonofi/common';
import {
  MessageSubTagType,
  MessageTagData,
  MessageTagType,
  useManageTags,
} from '@zonofi/chats-common';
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

export const ApplyTagPopover: React.FC<{
  selectedTag: MessageTagData | null;
  setSelectedTag: React.Dispatch<React.SetStateAction<MessageTagData | null>>;
  envelope: MessageEnvelope;
  trigger: React.ReactElement;
}> = ({ selectedTag, setSelectedTag, envelope, trigger }) => {
  const { theme } = useContext(ThemeContext);

  const [anchorEl, setAnchorEl] = useState<HTMLElement | null>(null);
  const handleClose = () => {
    setAnchorEl(null);
  };

  const handleOpen = (event: React.MouseEvent<HTMLElement>) => {
    setAnchorEl(event.currentTarget);
  };

  const { handleTagUpdate, isTagLoading } = useManageTags({
    envelope,
    onSuccess: handleClose,
  });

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

  const [latestSelectedSubTag, setLatestSelectedSubTag] =
    useState<MessageSubTagType>(selectedTag?.sub_tag || '');

  const getParentTab = (tag: MessageSubTagType) => {
    for (const [category, tags] of Object.entries(TAG_MAP)) {
      if (tags.includes(tag)) {
        return category;
      }
    }
    return 'order'; // Default to 'order' if tag not found in any category
  };

  const chatActionDrawer = useAppSelector(getChatActionDrawer);

  const triggerRef = React.useRef<HTMLElement | null>(null);

  React.useEffect(() => {
    // console.log('i am noticing a change', chatActionDrawer);

    if (
      chatActionDrawer?.open &&
      (chatActionDrawer?.type === ChatActionType?.TAG_MANAGEMENT ||
        chatActionDrawer?.type === ChatActionType?.ADD_TAGS) &&
      chatActionDrawer?.msgEnvolope?.message?._id === envelope?.message?._id
    ) {
      console.log('popup should be open');
      // Scroll to element smoothly before opening popover
      if (triggerRef.current) {
        triggerRef.current.scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'nearest',
        });

        // Small delay to ensure scroll completes before opening
        setTimeout(() => {
          setAnchorEl(triggerRef.current);
        }, 100);
      }
    }
  }, [
    chatActionDrawer?.open,
    chatActionDrawer?.type,
    chatActionDrawer?.msgEnvolope?.message?._id,
    envelope?.message?._id,
  ]);

  React.useEffect(() => {
    if (!open) {
      if (chatActionDrawer?.type === ChatActionType?.TAG_MANAGEMENT) {
        dispatch(
          updateChatActionDrawer({
            open: false,
            type: ChatActionType.TAG_MANAGEMENT,
          })
        );
      }
      if (chatActionDrawer?.type === ChatActionType?.ADD_TAGS) {
        dispatch(
          updateChatActionDrawer({
            open: false,
            type: ChatActionType.ADD_TAGS,
          })
        );
      }
    }
  }, [open]);

  React.useEffect(() => {
    if (selectedTag) {
      const parentTab = getParentTab(selectedTag.sub_tag);
      setSelectedTab(parentTab);
    }
  }, [selectedTag]);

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

  const handleSubTagChange = (tag: MessageTagData['sub_tag']) => {
    setLatestSelectedSubTag(tag); // Store only the latest sub_tag
  };

  // Clone trigger element to attach click handler and ref
  const triggerWithHandler = React.cloneElement(trigger, {
    onClick: handleOpen,
    ref: (el: HTMLElement) => {
      triggerRef.current = el;
    },
  });

  return (
    <>
      {triggerWithHandler}
      <Popover
        open={open}
        anchorEl={anchorEl}
        onClose={handleClose}
        anchorOrigin={{
          vertical: 'bottom',
          horizontal: 'right',
        }}
        transformOrigin={{
          vertical: 'top',
          horizontal: 'right',
        }}
        disableScrollLock
        disableEnforceFocus
        disableAutoFocus
        disableRestoreFocus
        slotProps={{
          paper: {
            style: {
              maxHeight: '500px',
              overflow: 'visible',
            },
          },
        }}
      >
        <div style={{ background: 'white' }}>
          <div
            className="apply-tag-header comms-font-size-regular"
            style={{ ...theme.fontConfig.semiBold }}
          >
            <span className="apply-tag-header-name primary-font-semibold">
              {chatActionDrawer?.type === ChatActionType?.TAG_MANAGEMENT
                ? 'Modify Tags'
                : 'Add Tags'}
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
            <div
              style={{
                minWidth: 172,
                borderRight: '1px solid #D9D9D9',
                background: 'white',
              }}
            >
              <Tabs
                value={selectedTab.length > 0 ? selectedTab : 'order'}
                onChange={(_, newValue) => {
                  setSelectedTab(newValue);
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
            <div
              className="apply-tag-filters"
              style={{
                background: 'white',
                height: '300px',
                overflowY: 'auto',
              }}
            >
              {TAG_MAP[selectedTab as keyof typeof TAG_MAP]?.map((tag: any) => (
                <div className="apply-tag-filter">
                  <Radio
                    size="small"
                    checked={latestSelectedSubTag === tag}
                    onChange={() => {
                      handleSubTagChange(tag);
                      setSelectedTag({
                        tag:
                          (getParentTab(tag) as MessageTagType) || 'business', // Ensure `tag` is always defined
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
            {tabs?.length !== 0 && (
              <div
                className={`apply-tag-apply-btn ${
                  isTagLoading ? 'apply-tag-apply-btn-loading' : ''
                } `}
                onClick={() => handleTagUpdate(selectedTag)}
              >
                <span
                  className="comms-font-size-regular"
                  style={theme.fontConfig.semiBold}
                >
                  {isTagLoading ? 'Applying...' : 'Save'}
                </span>
              </div>
            )}
          </div>
        </div>
      </Popover>
    </>
  );
};
