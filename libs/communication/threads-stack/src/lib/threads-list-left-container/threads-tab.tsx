import React, { useMemo } from 'react';
import { Theme, ThemeContext, globalStyles } from '@zonofi/shared';
import {
  dispatch,
  getCurrentChannelId,
  useAppSelector,
  closeChatActionDrawer,
  OrderAction,
  Enquiry,
  useGetLoggedInUserType,
  updateSelectedMessage,
  ChannelDetails,
  getThreadTabNavigationValue,
  ChannelTypeEnum,
  IssueStatus,
  IssueTransactionType,
} from '@zonofi/seller-rtk-store';
import './styles.scss';
import { ListItem, ListItemButton } from '@mui/material';
import PulseDot from 'react-pulse-dot';
import 'react-pulse-dot/dist/index.css';
import { Hoverable } from 'react-native-web-hover';
import { displayDateTime, titleTruncate } from '@zonofi/common';
import { Avatar } from '@zonofi/chats-web';
import { useGetChannelDetails } from '@zonofi/chats-common';
import { camelCase, startCase } from 'lodash';
import { COMMS_SVGS } from '@zonofi/communication-chats-stack';

interface IThreadsTab {
  tab: ChannelDetails;
  orderTags?: OrderAction[];
  index?: number;
}

const getStyles = (theme: Theme): Record<string, React.CSSProperties> => ({
  text: {
    ...theme.fontConfig.regular,
    fontSize: 12,
    color: theme.text.tertiary,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
    lineHeight: '20px',
    letterSpacing: -0.12,
  },
  dateTimeText: {
    ...theme.fontConfig.regular,
    fontSize: 10,
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
    borderRadius: 2,
    padding: '0px 6px 0px 6px',
    color: theme.text.tertiary,
    // backgroundColor: '#DBE1EA',
  },
  textBlack: {
    color: 'black',
    textOverflow: 'ellipsis',
    overflow: 'hidden',
    minWidth: 0,
    whiteSpace: 'nowrap',
  },
  container: {
    display: 'flex',
    ...globalStyles.flexRow,
    // borderRadius: 4,
    cursor: 'pointer',
    paddingInline: 8,
    paddingLeft: 16,
    paddingBlock: 12,
    // borderBottom: '1px #DFE0E0 solid',
  },
  unreadCount: {
    ...theme.fontConfig.semiBold,
    color: '#FFFFFF',
    backgroundColor: theme.secondary,
    borderRadius: 6,
    paddingInline: 2,
    paddingBottom: 2,
    paddingBlock: 2,
    marginLeft: 4,
    marginRight: 4,
    width: 16,
    height: 14,
    textAlign: 'center',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  tag: {
    paddingInline: 4,
    paddingRight: 6,
    ...theme.fontConfig.semiBold,
    fontSize: 10,
    letterSpacing: -0.1,
    lineHeight: '12px',
    textTransform: 'uppercase',
    borderRadius: 3,
    background: '#E4D9FF',
    color: '#4600FF',
    display: 'flex',
    alignSelf: 'flex-start',
  },
});

export const ThreadsTab: React.FC<IThreadsTab> = ({
  tab,
  index,
  orderTags,
}) => {
  const { theme } = React.useContext(ThemeContext);
  const styles = getStyles(theme);
  const currentThread = useAppSelector(getCurrentChannelId);
  const activeTheadTab = useAppSelector(getThreadTabNavigationValue);
  const { getChannelDetails } = useGetChannelDetails({});
  const loggedInUserType = useGetLoggedInUserType();

  const [selectedRow, setSelectedRow] = React.useState(-1);

  const renderColor = (action: string) => {
    switch (action) {
      case OrderAction.orderToBeApproved:
        return '#fac4b7';
      case OrderAction.paymentReceived:
        return '#bcf0db';
      case OrderAction.sendPaymentRequest:
        return '#e8d8ff';
      case OrderAction.toBeInvoiced:
        return '#dbe9ff';
      case Enquiry.priceEnquiry:
        return '#ffe7b6';
      case IssueStatus.CLOSED:
        return '#64e6ba1a';
      case IssueStatus.OPEN:
        return '#dbe9ff';
      case IssueStatus.ASSIGNED:
        return '#e8d8ff';
      default:
        return '#5F81C4';
    }
  };

  const renderTextColor = (action: string) => {
    switch (action) {
      case OrderAction.orderToBeApproved:
        return '#7b3826';
      case OrderAction.paymentReceived:
        return '#377058';
      case OrderAction.sendPaymentRequest:
        return '#654594';
      case OrderAction.toBeInvoiced:
        return '#34568b';
      case Enquiry.priceEnquiry:
        return '#826222';
      case IssueStatus.CLOSED:
        return '#00c17f';
      case IssueStatus.OPEN:
        return '#34568b';
      case IssueStatus.ASSIGNED:
        return '#654594';
      default:
        return '#4500FF';
    }
  };

  const convertToCamelCase = (snakeCase: string) => {
    return snakeCase
      .toLowerCase()
      .replace(/-([a-z])/g, (_, group1) => group1.toUpperCase());
  };

  const convertCamelCaseToRegularCase = (name: string) => {
    let value;
    let name__ = name;

    if (name.includes('-')) {
      name__ = convertToCamelCase(name);
    }
    if (name__.includes('_')) {
      value = name__?.replace(/^_*(.)|_+(.)/g, (s, c, d) =>
        c ? c.toUpperCase() : ' ' + d.toUpperCase()
      );
    } else {
      const name_ = name__?.replace(/([A-Z])/g, ' $1');
      value = name_.charAt(0).toUpperCase() + name_.slice(1);
    }
    return value;
  };

  const getStatustext = (status: string) => {
    switch (status) {
      case IssueStatus.CLOSED:
        return 'Resolved';
      default:
        return '';
    }
  };

  const getIssueThreadAvatar = (type: IssueTransactionType | undefined) => {
    switch (type) {
      case IssueTransactionType.DISPATCH:
        return COMMS_SVGS.ChatAvatarDispatch;
      case IssueTransactionType.INVOICE:
        return COMMS_SVGS.ChatAvatarInvoice;
      case IssueTransactionType.ORDER:
        return COMMS_SVGS.ChatAvatarOrder;
      case IssueTransactionType.PAYMENT:
        return COMMS_SVGS.ChatAvatarPayment;
      default:
        return COMMS_SVGS.ChatAvatarGeneral;
    }
  };

  const onPress = () => {
    const threadId = tab.id;
    dispatch(closeChatActionDrawer());
    getChannelDetails(threadId);
    dispatch(updateSelectedMessage({ action: null, envelope: undefined }));
  };

  const unreadMessages = useMemo(() => {
    if (tab?.unreadCount) {
      return tab?.unreadCount > 0;
    }
    return false;
  }, [tab?.unreadCount]);

  const isThirdRowRendered =
    (loggedInUserType === 'principal' &&
      tab?.action &&
      orderTags?.includes(tab?.action as OrderAction)) ||
    tab?.hasPriceListEnquiry ||
    tab?.issueStatus;

  console.log('tab: ', tab);

  return (
    <Hoverable>
      {({ hovered }) => {
        return (
          <ListItem
            disablePadding
            onClick={() => {
              setSelectedRow(index);
              onPress();
            }}
            className={`${
              tab?.id === currentThread || hovered
                ? 'threads-tab-list-item-selected'
                : 'threads-tab-list-item'
            }`}
          >
            <ListItemButton disableGutters style={styles.container}>
              {activeTheadTab !== ChannelTypeEnum.ISSUETHREAD && (
                <Avatar
                  title={tab.channelName || tab.description || tab.id}
                  id={tab.id}
                  size={'small'}
                />
              )}
              {activeTheadTab === ChannelTypeEnum.ISSUETHREAD && (
                <img
                  src={getIssueThreadAvatar(tab?.transactionType)}
                  alt=""
                  className="threads-tab-issue-thread-avatar"
                />
              )}
              <div
                style={{
                  display: 'flex',
                  ...globalStyles.flexColumn,
                  ...globalStyles.flex1,
                  justifyContent: 'center',
                  // alignItems: 'flex-start',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    textTransform: 'capitalize',
                  }}
                >
                  <div
                    style={{
                      ...globalStyles.displayFlex,
                      ...globalStyles.flexColumn,
                    }}
                  >
                    <div
                      style={
                        unreadMessages
                          ? {
                              ...theme.fontConfig.semiBoldRegFW,
                              ...styles.textBlack,
                            }
                          : { ...theme.fontConfig.regular, ...styles.textBlack }
                      }
                      className="comms-font-size-regular"
                    >
                      {titleTruncate(
                        startCase(
                          camelCase(tab?.channelName || tab.description)
                        ),
                        50
                      )}
                    </div>
                    {activeTheadTab === ChannelTypeEnum.ISSUETHREAD && (
                      <div>
                        <span
                          style={{
                            ...theme.fontConfig.regular,
                            ...styles.text,
                          }}
                          className="comms-font-size-small "
                        >
                          {tab?.companyName ?? '-'}
                        </span>
                      </div>
                    )}
                  </div>

                  {unreadMessages && (
                    <div
                      style={{ ...styles.unreadCount, marginRight: 0 }}
                      className="comms-font-size-small"
                    >
                      {tab.unreadCount}
                    </div>
                  )}
                </div>
                <div
                  style={{
                    ...globalStyles.flexRowAlCenterJcSpaceBetn,
                    ...globalStyles.displayFlex,
                    marginBottom: 4,
                  }}
                >
                  <div
                    style={{ ...styles.text, maxWidth: 200 }}
                    className="comms-font-size-small"
                  >
                    {titleTruncate(
                      tab.latestMessage || 'No message avaiable',
                      40
                    )}
                  </div>
                  {!isThirdRowRendered && (
                    <div
                      style={{
                        ...styles.dateTimeText,
                        color: unreadMessages
                          ? theme.secondary
                          : theme.text.tertiary,
                      }}
                      className="comms-font-size-small"
                    >
                      {displayDateTime(
                        tab.latestMessageTimeToken || '0',
                        'short'
                      )}
                    </div>
                  )}
                </div>
                {isThirdRowRendered && (
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between' }}
                  >
                    <div style={{ display: 'flex', flexDirection: 'row' }}>
                      {/* {tab?.hasLatestOrder && (
                      <div style={{ ...styles.tag, marginRight: 4 }}>
                        <PulseDot
                          color="#4500FF"
                          style={{ fontSize: '0.5em' }}
                        />{' '}
                        {'Order'}
                      </div>
                    )}
                    {tab?.hasLatestPayment && (
                      <div style={{ ...styles.tag, marginRight: 4 }}>
                        <PulseDot
                          color="#4500FF"
                          style={{ fontSize: '0.5em' }}
                        />{' '}
                        {'Payment'}
                      </div>
                    )} */}

                      {loggedInUserType === 'principal' &&
                        tab?.action &&
                        orderTags?.includes(tab?.action as OrderAction) && (
                          <div
                            style={{
                              ...styles.tag,
                              marginRight: 4,
                              backgroundColor: renderColor(tab?.action),
                              color: renderTextColor(tab?.action),
                              padding: '2px 6px',
                              ...theme.fontConfig.semiBold,
                            }}
                            className="comms-font-size-mini"
                          >
                            {tab?.action === OrderAction.orderToBeApproved
                              ? 'Order To Be Accepted'
                              : convertCamelCaseToRegularCase(tab?.action)}
                          </div>
                        )}
                      {tab?.hasPriceListEnquiry && (
                        <div
                          style={{
                            ...styles.tag,
                            background: '#F1EFE6',
                            color: '#A38E4E',
                            padding: '2px 6px',
                            ...theme.fontConfig.semiBold,
                          }}
                          className="comms-font-size-mini"
                        >
                          <PulseDot
                            color="#A38E4E"
                            style={{ fontSize: '0.5em', color: '#A38E4E' }}
                          />{' '}
                          {'Price Enquiry'}
                        </div>
                      )}
                      {tab?.issueStatus && (
                        <div
                          style={{
                            ...styles.tag,
                            marginRight: 4,
                            backgroundColor: renderColor(tab?.issueStatus),
                            color: renderTextColor(tab?.issueStatus),
                            padding: '2px 6px',
                            ...theme.fontConfig.semiBold,
                          }}
                          className="comms-font-size-mini"
                        >
                          {getStatustext(tab?.issueStatus)}
                        </div>
                      )}
                    </div>
                    <div
                      style={{
                        ...styles.dateTimeText,
                        color: unreadMessages
                          ? theme.secondary
                          : theme.text.tertiary,
                      }}
                      className="comms-font-size-small"
                    >
                      {displayDateTime(
                        tab.latestMessageTimeToken || '0',
                        'short'
                      )}
                    </div>
                  </div>
                )}
              </div>
            </ListItemButton>
          </ListItem>
        );
      }}
    </Hoverable>
  );
};
