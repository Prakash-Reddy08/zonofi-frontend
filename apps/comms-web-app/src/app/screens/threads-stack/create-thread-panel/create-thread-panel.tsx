import React, { useContext } from 'react';
import { Avatar, useResizeObserver } from '@zonofi/communication-chats-stack';
import {
  ThreadMemberItem,
  getSelectedPrincipalAccount,
  getWorkspaceId,
  useAppSelector,
  useLazySearchThreadsQuery,
} from '@zonofi/seller-rtk-store';
import {
  CustomSvg,
  SHARED_SVGS,
  Theme,
  ThemeContext,
  colors,
} from '@zonofi/shared';
import Icon from 'react-native-easy-icon';
import './style.scss';
import { isEmpty } from 'lodash';

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  container: {
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
  },
  borderBottom: {
    borderBottom: `2px solid ${theme.secondary}`,
  },
  headerText: {
    ...theme.fontConfig.medium,
    fontSize: 14,
    color: theme.text.primary,
  },
  headerSection1: {
    display: 'flex',
    gap: 16,
    marginInline: 16,
    paddingBlock: 10,
    alignItems: 'center',
  },
  headerSection2: {
    display: 'flex',
    gap: 16,
    marginLeft: 40,
    paddingBlock: 10,
  },
  body: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    flex: 1,
  },
  borderLess: {
    border: 'none',
  },
  inputText: {
    ...theme.fontConfig.regular,
    color: theme.text.primary,
    fontSize: 14,
    border: 'none',
    flex: 1,
  },
  searchCard: {
    position: 'absolute',
    display: 'flex',
    flexDirection: 'column',
    top: '100px',
    left: '45px',
    width: '810px',
    minHeight: '200px',
    maxHeight: '405px',
    background: '#FFFFFF 0% 0% no-repeat padding-box',
    boxShadow: '0px 3px 12px #0000001F',
    borderRadius: '0px 0px 8px 8px',
    opacity: 1,
    overflowY: 'auto',
  },
  normalText: {
    ...theme.fontConfig.regular,
    color: theme.text.primary,
    fontSize: 14,
  },
  addActionText: {
    ...theme.fontConfig.medium,
    color: theme.secondary,
    fontSize: 14,
  },
  button: {
    paddingInline: 16,
    paddingBlock: 8,
    borderWidth: 0,
    borderRadius: 4,
    ...theme.fontConfig.medium,
    fontSize: 16,
  },
  disableButton: {
    backgroundColor: colors.gray.opacity20,
    color: theme.text.primary,
  },
  enableButton: {
    backgroundColor: theme.secondary,
    color: theme.primary,
    cursor: 'pointer',
  },
  searchText: {
    ...theme.fontConfig.medium,
    color: theme.text.primary,
    fontSize: 18,
  },
});

export const CreateThreadPanel: React.FC = () => {
  /* theme & styles */
  const { theme } = useContext(ThemeContext);
  const styles = getStyles(theme);

  /* redux state */
  const workpsaceId = useAppSelector(getWorkspaceId);
  const sellerWorkspaceId = useAppSelector(
    getSelectedPrincipalAccount
  ).principalWorkspaceId;

  /* api */
  const [searchThreadsMember, resSearchThreads] = useLazySearchThreadsQuery();

  /* local state */
  const [toTextInputValue, setToTextInputValue] = React.useState('');
  const [topicTextInputValue, setTopicTextInputValue] = React.useState('');
  const [toInputContainerflexBasis, setToContainerInputFlexBasis] =
    React.useState(50);
  const [threadMembers, setThreadMembers] = React.useState<ThreadMemberItem[]>(
    []
  );
  const [toInputIsFocused, setToInputIsFocused] = React.useState(false);
  const [searchCardHoveredOrFocused, setSearchCardHoveredOrFocused] =
    React.useState(false);

  /* ref */
  const toTextInputRef = React.useRef<any>();
  const topicTextInputRef = React.useRef<any>();
  const headerRef = React.useRef<any>();

  /* data */
  const filteredData = resSearchThreads?.data?.members ?? [];
  const isDisableCreateButton =
    threadMembers.length === 0 || topicTextInputValue.length === 0;
  const showSearchCard = toInputIsFocused || searchCardHoveredOrFocused;
  const searchCardTopPosition =
    useResizeObserver(headerRef)?.contentRect?.height + 10;
  const inValideSearchText = resSearchThreads.isError
    ? 'Error!'
    : resSearchThreads.isFetching || resSearchThreads.isLoading
    ? 'Loading...'
    : isEmpty(resSearchThreads.data?.members)
    ? 'No Search Match'
    : '';
  /*action handler */
  const onClearToTextInput = (isFocus = true) => {
    if (toTextInputRef.current) {
      setToTextInputValue('');
      toTextInputRef.current.value = '';
      isFocus && toTextInputRef.current?.focus();
    }
  };

  const addThreadMember = (member: ThreadMemberItem) => {
    if (!threadMembers.find((threadMember) => threadMember.id === member.id)) {
      setThreadMembers([...threadMembers, member]);
      onClearToTextInput();
    }
  };

  const removeThreadMember = (memberToRemove: ThreadMemberItem) => {
    if (
      threadMembers.find(
        (threadMember) => threadMember.id === memberToRemove.id
      )
    ) {
      setThreadMembers(
        threadMembers.filter((member) => member.id !== memberToRemove.id)
      );
      onClearToTextInput();
    }
  };

  const handleTopicInputChange = (event) => {
    setTopicTextInputValue(event.target.value);
  };

  const handleTopicInputFocus = () => {
    onClearToTextInput(false);
  };

  const handleToInputChange = (event) => {
    setToTextInputValue(event.target.value);

    /* updating flex-basis of input container so that input field's
      width changes based on size of input text */
    const inputWidth = event.target.value.length * 8;
    const newFlexBasis = Math.max(50, inputWidth);
    setToContainerInputFlexBasis(newFlexBasis);
  };

  const handleCreateThread = (event) => {
    if (isDisableCreateButton) {
      return;
    }
    // need to be added
  };

  const getSearchCardLineItemAction = (
    member: ThreadMemberItem,
    isMemberAdded: boolean
  ) => {
    switch (isMemberAdded) {
      case false: {
        return (
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: theme.secondary,
              cursor: 'pointer',
            }}
            onClick={() => addThreadMember(member)}
          >
            <Icon
              type="entypo"
              name="plus"
              size={16}
              color={theme.secondary}
              style={{ marginRight: 4 }}
            />
            Add
          </span>
        );
      }
      case true: {
        return (
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: 16,
              color: '#6BBE4D',
              alignItems: 'center',
              justifyContent: 'center',
              display: 'flex',
              gap: '4px',
            }}
          >
            <img
              alt=""
              src={SHARED_SVGS.Verified}
              style={{ marginRight: 4, height: 16 }}
            />
            Delete
            <img
              src={SHARED_SVGS.DeleteIcon}
              alt=""
              style={{ marginLeft: 12, height: 20, cursor: 'pointer' }}
              onClick={() => {
                removeThreadMember(member);
              }}
            />
          </span>
        );
      }
    }
  };

  /*side-effects */

  React.useEffect(() => {
    if (toTextInputValue.length > 1) {
      searchThreadsMember({
        searchKey: toTextInputValue,
        sellerWorkspaceId: sellerWorkspaceId ? sellerWorkspaceId : workpsaceId,
      });
    }
  }, [toTextInputValue]);

  React.useEffect(() => {
    if (topicTextInputRef.current) {
      topicTextInputRef.current?.focus();
    }
  }, []);

  return (
    <main style={{ ...styles.container, flex: 1 }}>
      <header
        style={{ ...styles.container, ...styles.borderBottom }}
        ref={headerRef}
      >
        <div style={styles.headerSection1}>
          <div style={styles.headerText}>Topic:</div>
          <input
            type="text"
            ref={topicTextInputRef}
            style={styles.inputText}
            onChange={handleTopicInputChange}
            onFocus={handleTopicInputFocus}
          />
          <button
            style={{
              ...styles.button,
              ...(isDisableCreateButton
                ? styles.disableButton
                : styles.enableButton),
            }}
            onClick={handleCreateThread}
          >
            Create
          </button>
        </div>
        <div
          style={{
            marginInline: 56,
            height: 1,
            backgroundColor: colors.gray.opacity20,
          }}
        />
        <div style={styles.headerSection2}>
          <div style={styles.headerText}>To:</div>
          <div className="member-chips-container">
            {threadMembers.map((member, index) => (
              <div key={index} className="member-chip">
                <Avatar
                  title={member.firstName || ''}
                  id={member.id}
                  size={'x_mini'}
                />
                <span style={styles.normalText}>{member.firstName}</span>
                <span
                  className="close-icon"
                  onClick={() => removeThreadMember(member)}
                >
                  &times;
                </span>
              </div>
            ))}
            <div
              style={{
                display: 'flex',
                flexBasis: toInputContainerflexBasis,
              }}
            >
              <input
                type="text"
                ref={toTextInputRef}
                style={{
                  ...styles.inputText,
                  ...(threadMembers.length === 0 ? { width: '400px' } : {}),
                }}
                className="search-thread-members"
                placeholder={
                  threadMembers.length > 0
                    ? ''
                    : 'Enter CFA team member name, Id, mobile number or email'
                }
                onChange={handleToInputChange}
                onFocus={() => setToInputIsFocused(true)}
                onBlur={() => setToInputIsFocused(false)}
              />
            </div>
          </div>
        </div>
        {toTextInputValue.length > 0 && (
          <div
            style={{ ...styles.searchCard, top: searchCardTopPosition }}
            onMouseEnter={() => setSearchCardHoveredOrFocused(true)}
            onMouseLeave={() => setSearchCardHoveredOrFocused(false)}
            tabIndex={0} // Make it focusable
            onFocus={() => setSearchCardHoveredOrFocused(true)}
            onBlur={() => setSearchCardHoveredOrFocused(false)}
          >
            {resSearchThreads.isError ||
              resSearchThreads.isFetching ||
              resSearchThreads.isLoading ||
              (isEmpty(filteredData) && (
                <div
                  className={`flex1-all-center ${
                    resSearchThreads.isError ? 'error' : ''
                  }`}
                  style={styles.searchText}
                >
                  {inValideSearchText}
                </div>
              ))}
            {resSearchThreads.isSuccess &&
              !isEmpty(filteredData) &&
              filteredData?.map((member, index) => {
                const isMemberAdded = threadMembers.find(
                  (currentMember) => currentMember.id === member.id
                );
                return (
                  <div className="search-line">
                    <div className="search-left-section">
                      <Avatar
                        title={member.firstName || ''}
                        id={member.id}
                        size={'mini'}
                      />
                      <div key={index} style={styles.normalText}>
                        {member.firstName ?? ''}
                      </div>
                    </div>
                    {/* search-right-section */}
                    {getSearchCardLineItemAction(
                      member,
                      Boolean(isMemberAdded)
                    )}
                  </div>
                );
              })}
          </div>
        )}
      </header>
      <section style={styles.body}>
        <div>
          <CustomSvg
            colors={{ fill: theme.text.tertiary }}
            width={55}
            height={55}
            svg={SHARED_SVGS.threadsSideBarIcon}
          />
        </div>
      </section>
    </main>
  );
};
