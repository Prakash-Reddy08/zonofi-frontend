import React, { useState } from 'react';
import { Drawer } from '@mui/material';
import {
  ChatActionNoteOption,
  SHARED_SVGS,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import { Avatar } from '../../avatar';
import { getCurrentChannel, useAppSelector } from '@zonofi/seller-rtk-store';
import './chat-drawer.scss';
import { COMMS_SVGS } from '@zonofi/communication-components';
import { TextInput } from '../../text-input';
import { ChatActionCardSkeleton } from '../cards/chat-action-card-skeleton';

export type ViewVariant = 'search' | 'review' | 'ledger';

interface ChatDrawerProps<T> {
  isOpen: boolean;
  onCloseDrawer: () => void;
  search: {
    searchKey: string;
    onSearch: (val: string) => void;
    placeholder: string;
    suggestions: string[];
  };
  isLoading: boolean;
  emptyStateMessage: string;
  list: T[];
  selectedOptions: T[];
  renderItem: (item: T, isSelected: boolean, isReview: boolean) => JSX.Element;
  headingText: string;
  noteOptions?: ChatActionNoteOption[];
  actionNote?: string;
  setActionNote?: (val: string) => void;
  publishMessage: () => void;
  customBtnText?: {
    customSearchViewBtnText: string;
    customReviewViewBtnText: string;
  };
  onClickPublish?: () => any;
  isLedgerDrawer?: boolean;
}

export const ChatDrawer = <T,>({
  isOpen,
  onCloseDrawer,
  search,
  headingText,
  isLoading,
  emptyStateMessage,
  list,
  selectedOptions,
  renderItem,
  noteOptions,
  actionNote,
  setActionNote,
  publishMessage,
  customBtnText,
  onClickPublish,
  isLedgerDrawer,
}: ChatDrawerProps<T>) => {
  const { theme } = React.useContext(ThemeContext);
  const currentChannel = useAppSelector(getCurrentChannel);
  const { id, channelName, emojiId } = currentChannel || {};
  const [addNoteToggle, setAddNoteToggle] = useState(false);
  const [selectedNote, setSelectedNote] = useState('');
  const [view, updateView] = useState<ViewVariant>('search');

  const { searchKey, onSearch, placeholder, suggestions } = search;

  React.useEffect(() => {
    if (isLedgerDrawer) {
      updateView('ledger');
    }
  }, [isLedgerDrawer]);

  const onClickNoteOption = (item: ChatActionNoteOption) => {
    const { id, label } = item;
    if (selectedNote === id) {
      setSelectedNote('');
      setActionNote('');
    } else {
      setSelectedNote(id);
      setActionNote(id === 'custom' ? '' : label);
    }
  };

  const renderTopSection = () => {
    switch (view) {
      case 'search':
        return (
          <div className="search">
            <div className="search-bar">
              <COMMS_SVGS.Search className="icon" />
              <input
                value={searchKey}
                onChange={(e) => onSearch(e?.target?.value)}
                placeholder={placeholder}
                style={theme.fontConfig.regular}
              />
            </div>
            {suggestions.length > 0 && (
              <div className="suggestions">
                <span className="title" style={theme.fontConfig.regular}>
                  Suggestions:
                </span>
                {suggestions.map((val) => (
                  <span
                    className="chip"
                    style={theme.fontConfig.semiBold}
                    onClick={() => onSearch(val)}
                  >
                    {val}
                  </span>
                ))}
              </div>
            )}
          </div>
        );
      case 'review':
        return (
          <div>
            <div
              className="review"
              style={theme.fontConfig.semiBold}
              onClick={() => updateView('search')}
            >
              <COMMS_SVGS.RightArrow className="arrow" />
              Review and send
            </div>
            <div className="divider" />
          </div>
        );
      default:
        return null;
    }
  };

  const renderList = () => {
    switch (view) {
      case 'search' || 'ledger': {
        return isLoading ? (
          <ChatActionCardSkeleton />
        ) : // <LoadingSpinner customStyle={{ flex: 1 }} size="large" />
        list.length > 0 ? (
          list.map((item, index) => {
            const isSelected = selectedOptions?.some(
              (i) => i?.['id'] === item?.['id']
            );
            return <div key={index}>{renderItem(item, isSelected, false)}</div>;
          })
        ) : (
          <span
            style={{
              flex: 1,
              ...theme.fontConfig.regular,
            }}
          >
            {emptyStateMessage}
          </span>
        );
      }
      case 'review': {
        return selectedOptions.map((item, index) => {
          return <div key={index}>{renderItem(item, true, true)}</div>;
        });
      }
      default:
        return null;
    }
  };

  const renderFooter = () => {
    switch (view) {
      case 'search':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={() => updateView('review')}
              >
                {customBtnText && customBtnText?.customSearchViewBtnText
                  ? customBtnText?.customSearchViewBtnText
                  : 'Review and Send'}
                <COMMS_SVGS.RightArrow />
              </button>
            </div>
          </div>
        );
      case 'review':
        return (
          <div className="action-footer">
            {noteOptions && noteOptions?.length > 0 && (
              <div className="add-note">
                <span
                  className="text"
                  style={theme.fontConfig.regular}
                  onClick={() => setAddNoteToggle(!addNoteToggle)}
                >
                  Add Note{' '}
                  <COMMS_SVGS.RightArrow
                    style={{ rotate: addNoteToggle ? '90deg' : '270deg' }}
                    width={18}
                  />
                </span>
                {addNoteToggle && (
                  <div className="note-options">
                    {noteOptions.map((item) => (
                      <span
                        key={item.id}
                        onClick={() => onClickNoteOption(item)}
                        className="option"
                        style={theme.fontConfig.regular}
                      >
                        {selectedNote === item.id ? (
                          <COMMS_SVGS.CheckboxChecked
                            style={{ color: theme.secondary }}
                          />
                        ) : (
                          <COMMS_SVGS.CheckboxUnchecked />
                        )}
                        {item.label}
                      </span>
                    ))}
                    {selectedNote === 'custom' && (
                      <TextInput
                        className={'custom-note'}
                        rows={3}
                        initialText={actionNote}
                        onInputChange={setActionNote}
                        placeholder="Add Note..."
                      />
                    )}
                  </div>
                )}
              </div>
            )}
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                {`${selectedOptions.length} Selected`}
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={
                  onClickPublish
                    ? () => onClickPublish()
                    : () => {
                        publishMessage();
                        onCloseActionDrawer();
                      }
                }
              >
                {customBtnText && customBtnText?.customReviewViewBtnText
                  ? customBtnText?.customReviewViewBtnText
                  : headingText}
              </button>
            </div>
          </div>
        );
      case 'ledger':
        return (
          <div className="action-footer">
            <div className="action-bar">
              <span className="selected-text" style={theme.fontConfig.semiBold}>
                Jan 18th - 19th Feb 2024
              </span>
              <button
                style={theme.fontConfig.semiBold}
                onClick={
                  onClickPublish
                    ? () => onClickPublish()
                    : () => {
                        publishMessage();
                        onCloseActionDrawer();
                      }
                }
              >
                Send Ledger
              </button>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  const onCloseActionDrawer = () => {
    onCloseDrawer();
    updateView('search');
    setSelectedNote('');
    setAddNoteToggle(false);
  };

  return (
    <Drawer
      open={isOpen}
      onClose={onCloseActionDrawer}
      anchor="right"
      PaperProps={{
        sx: { width: '30%', overflowX: 'hidden', zIndex: 999999 },
      }}
      id="chat-drawer-root"
    >
      <div className="header">
        <div className="title">
          <span className="heading" style={theme.fontConfig.regular}>
            {headingText + ` to`}
          </span>
          <div className="sub-heading" style={theme.fontConfig.semiBold}>
            <Avatar size="x_mini" title={channelName} id={id} emoji={emojiId} />
            <span className="comms-font-size-sub-heading">{` ${channelName}`}</span>
          </div>
        </div>
        <COMMS_SVGS.CloseCross
          color={colors.gray.primary}
          onClick={onCloseActionDrawer}
          style={{ cursor: 'pointer' }}
        />
      </div>
      <div className="divider" />
      <div className="contents">
        {renderTopSection()}
        <div className="list-container">{renderList()}</div>
        {(selectedOptions.length > 0 || isLedgerDrawer) && renderFooter()}
      </div>
    </Drawer>
  );
};
