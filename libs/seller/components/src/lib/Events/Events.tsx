import React, { useState, useEffect, useCallback } from 'react';
import { View, Text, PixelRatio, Pressable, Image } from 'react-native';
import { useTheme } from 'react-native-paper';
import moment from 'moment';
import _isEmpty from 'lodash/isEmpty';
import EStyleSheet from 'react-native-extended-stylesheet';
import Icon from 'react-native-easy-icon';
import { useLinkTo } from '@react-navigation/native';
import CustomAvatar from '../CustomAvatar';
import SingleDayEvent from './SingleDayEvent';
import MonthView from './MonthView';
import DayView from './DayView';
import Header from './Header';
import {
  CFA_COMMERCE_ROUTES_VARIABLES,
  imageTitle,
  isWeb,
  titleTruncate,
} from '@zonofi/shared';
import { AnalyticsService } from '@zonofi/seller-utilities';
import { useNavigate } from 'react-router-dom';

const isWebPlatform = isWeb();
const pixelRatio = PixelRatio.get();

const Events = (props) => {
  const [viewableItems, setViewableItems] = useState([]);
  const [noNotificationIndex, setNoNotificationIndex] = useState([]);
  const theme = useTheme() as any;
  const linkTo = useLinkTo();
  const {
    events,
    fetchNewData,
    selectedDate,
    setSelectedDate,
    isLoading,
    currentMonth,
    setCurrentMonth,
    monthCount,
    timelineView,
    setTimelineView,
    spaceName,
    onCloseEvent,
  } = props;
  const { fonts } = theme;

  const isDayView = timelineView === 'day';

  const getTime = (date) => moment(date).format('hh:mm a');
  const navigate = useNavigate();

  useEffect(() => {
    if (!(isDayView && !isWebPlatform)) {
      return;
    }
    // Logic to display No Notification Row
    const noNotificationIndex = [];
    let currentItemLength = 0;
    for (let i = 0; i < viewableItems.length; i++) {
      if (!events[viewableItems[i].key]) {
        currentItemLength++;
      } else {
        if (currentItemLength > 0) {
          const index = Math.round(i - (currentItemLength + 1) / 2);
          noNotificationIndex.push(viewableItems[index].key);
          currentItemLength = 0;
        }
      }
    }
    if (currentItemLength > 0) {
      const index = Math.round(
        viewableItems.length - (currentItemLength + 1) / 2
      );
      noNotificationIndex.push(viewableItems[index].key);
      currentItemLength = 0;
    }
    setNoNotificationIndex(noNotificationIndex);
  }, [viewableItems, events, isDayView]);

  // const buildLocalStorage = async () => {
  //   let type = await AsyncStorage.getItem('modeType');
  //   return type;
  // };

  // Todo: Add css solution to trim text
  const getTrimmedSubText = (text = '', preLength) => {
    const textLength = text.length;
    const totalLength = textLength + preLength;
    let limit = 25;

    if (isWebPlatform) {
      limit = pixelRatio > 1 ? 50 : 40;
    } else {
      limit = isDayView ? 25 : 30;
    }
    const displayLength = limit - preLength;

    if (totalLength <= limit) {
      return text;
    }
    return `${text.substr(0, displayLength)}...`;
  };

  const gotoChequeScreen = (id, partyType, date) => {
    if (!isWebPlatform) {
      linkTo(
        `/admin/chequebook/chequebookdetails?id=${id}&partyType=${partyType}&date=${date}`
      );
    } else {
      linkTo(
        `/admin/chequeBook/chequeBookDetails?id=${id}&partyType=${partyType}&date=${date}`
      );
    }
  };

  const gotoLedgerScreen = (id, partyType, date) => {
    if (!isWebPlatform) {
      linkTo(
        `/admin/ledger/ledgerDetails?id=${id}&partyType=${partyType}&date=${date}`
      );
    }
  };

  const gotoOrderScreen = async (channelId, orderId) => {
    navigate(CFA_COMMERCE_ROUTES_VARIABLES.ORDERS_VIEW_DETAILS(orderId));
    //@ts-ignore
    // let channelObj = channelsOperations.getChannelById(channelId);
    //   if (!_isEmpty(channelObj)) {
    //     if (isWebPlatform) {
    //       // if (type === 'old') {
    //       //   linkTo(
    //       //     `/admin/channels/chat/app?channelID=${channelId}&orderId=${orderId}&appId=ORDAPP01`,
    //       //   );
    //       // } else {
    //       linkTo(
    //         `/admin/principal/order?id=${channelId}&orderId=${orderId}&appId=ORDAPP01&mode=new`
    //       );
    //       // }
    //     } else {
    //       linkTo(
    //         `/admin/channels/ordersappmobileview?id=${channelId}&orderId=${orderId}`
    //       );
    //     }
    //   } else {
    //     AlertMessage('Error', 'You are not authorised to view the order');
    //   }
  };

  const gotoClaimScreen = async (claimId, workspaceId, inviteId) => {
    if (isWebPlatform) {
      linkTo(
        `/admin/principal/claims?claimId=${claimId}&inviteId=${inviteId}&workspaceId=${workspaceId}&appId=CLMAPP01&mode=new`
      );
    } else {
      linkTo(
        `/admin/channels/claimsappmobileview?claimId=${claimId}&inviteId=${inviteId}&workspaceId=${workspaceId}`
      );
    }
  };

  const onEventClick = (event) => {
    console.log('onEventClick', event);
    const { addInfo = {}, date } = event;
    if (!date || !addInfo) {
      return;
    }

    const {
      partyType,
      partyWorkspaceId,
      orderId,
      channelId,
      claimId,
      principalWorkspaceId,
      inviteId,
    } = addInfo;

    switch (event.entity) {
      case 'cheque':
        return gotoChequeScreen(partyWorkspaceId, partyType, date);
      case 'ledger':
        return gotoLedgerScreen(partyWorkspaceId, partyType, date);
      case 'order':
        return gotoOrderScreen(channelId, orderId);
      case 'claim':
        return gotoClaimScreen(claimId, principalWorkspaceId, inviteId);
      default:
        console.log('event click default case');
    }
  };

  const getBorderColor = (entity) => {
    switch (entity) {
      case 'cheque':
        return '#eb7554';
      case 'ledger':
        return '#6ed2ff';
      default:
        return '#64e6ba';
    }
  };

  const renderSingleEvent = (event) => {
    const headerSubText = getTrimmedSubText(
      event.headerSubText,
      event?.userName?.length
    );

    const borderColor = getBorderColor(event.entity);
    return (
      <Pressable
        onPress={() => {
          onEventClick(event);
          AnalyticsService.logEvent({
            category: 'Timeline events',
            action: 'timeline_event_clicked',
          });
        }}
      >
        <View style={styles.eventView} key={event.id}>
          <View style={[styles.eventViewBorder, { borderColor }]} />
          {event?.profilePic ? (
            <Image
              source={{ uri: event?.profilePic }}
              style={[styles.imageStyle]}
            />
          ) : (
            <CustomAvatar
              style={styles.avtarStyle}
              userName={event.userName}
              titleStyle={styles.titleStyle}
              source={''}
              title={imageTitle(event.userName, 1)} // Todo: Update with workspace name when available.
            />
          )}
          <View>
            <View style={styles.eventFirstLineView}>
              {/* <Text style={[styles.eventFirstLine, fonts.semiBold]}>
                {event.userName} •{' '}
              </Text> */}
              <Text style={[styles.eventFirstLine, fonts.regular]}>
                {isWebPlatform
                  ? titleTruncate(event.headerSubText, 50)
                  : titleTruncate(event.headerSubText, 25)}
              </Text>
            </View>
            <Text style={[styles.eventSecondLine, fonts.regular]}>
              {titleTruncate(event.message, 57)}
            </Text>
          </View>
        </View>
        <View style={{ position: 'absolute', right: 10, top: -6 }}>
          <Text style={[styles.eventTime, fonts.regular]}>
            {getTime(event.date)}
          </Text>
        </View>
      </Pressable>
    );
  };

  const renderFloatingNoNotification = (id, noNotificationIndex) => {
    return (
      <View style={[styles.noNotificationFloatingView]}>
        <Text style={[styles.noNotification, fonts.regular]}>
          You have no notifications on this date
        </Text>
      </View>
    );
  };

  const renderNoNotifications = (id, noNotificationIndex) => {
    if (isDayView && !isWebPlatform) {
      return renderFloatingNoNotification(id, noNotificationIndex);
    }
    return (
      <View style={[styles.noNotificationView]}>
        <Text style={[styles.noNotification, fonts.regular]}>
          You have no notifications on this date
        </Text>
      </View>
    );
  };

  const renderEvents = (id, noNotificationIndex = []) => {
    const isDayViewOnMobile = isDayView && !isWebPlatform;
    const wrapperStyle = {
      marginTop: isDayViewOnMobile ? 10 : undefined,
    };
    return (
      <>
        {events?.[id] && (
          <View style={wrapperStyle}>{events[id].map(renderSingleEvent)}</View>
        )}
        {!events?.[id] && renderNoNotifications(id, noNotificationIndex)}
      </>
    );
  };

  const renderHeader = () => (
    <Header
      user={spaceName}
      setTimelineView={setTimelineView}
      timelineView={timelineView}
      onCloseEvent={onCloseEvent}
    />
  );

  const onViewableItemsChanged = useCallback(({ viewableItems, changed }) => {
    setViewableItems(viewableItems);
  }, []);

  const renderDayView = () => (
    <DayView
      events={events}
      fetchNewData={fetchNewData}
      renderEvents={renderEvents}
      onViewableItemsChanged={onViewableItemsChanged}
      noNotificationIndex={noNotificationIndex}
    />
  );

  const renderFooter = () => (
    <View style={styles.footerView}>
      <Text style={[styles.footerText, fonts.regular]}>
        Swipe right for home
      </Text>
      <Icon
        type="feather"
        style={styles.footerIcon}
        name="arrow-right-circle"
        size={18}
      />
    </View>
  );

  const renderMonthView = () => {
    const key = moment(selectedDate).format('MM-DD-YYYY');
    return (
      <>
        <MonthView
          selectedDate={selectedDate}
          setSelectedDate={setSelectedDate}
          currentMonth={currentMonth}
          setCurrentMonth={setCurrentMonth}
          monthCount={monthCount}
        />
        <SingleDayEvent
          selectedDate={selectedDate}
          isLoading={isLoading}
          eventCount={events?.[key] ? events[key].length : 0}
        >
          {renderEvents(key)}
        </SingleDayEvent>
        {!isWebPlatform && renderFooter()}
      </>
    );
  };

  return (
    <>
      {renderHeader()}
      {isDayView && renderDayView()}
      {!isDayView && renderMonthView()}
    </>
  );
};

const styles = EStyleSheet.create({
  title: {
    color: '#fff',
    fontSize: 20,
    marginRight: 5,
  },
  noNotificationView: {
    marginTop: isWebPlatform ? undefined : 10,
    marginLeft: 20,
    justifyContent: 'center',
  },
  noNotificationFloatingView: {
    marginTop: isWebPlatform ? undefined : 5,
    justifyContent: 'center',
    marginLeft: 'auto',
    marginRight: 'auto',
    backgroundColor: '#202129',
    paddingHorizontal: 11,
    paddingVertical: 7,
    borderRadius: 25,
  },
  noNotification: {
    color: '#9295a5',
    fontSize: isWebPlatform ? 14 : 12,
    lineHeight: 19,
    justifyContent: 'center',
  },
  eventView: {
    marginLeft: '20rem',
    marginBottom: 15,
    flexDirection: 'row',
  },
  eventViewBorder: {
    borderWidth: 2,
    borderRadius: 2,
  },
  eventFirstLineView: {
    flexDirection: 'row',
    marginLeft: '8rem',
  },
  titleStyle: {
    fontSize: '15rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    marginTop: '1rem',
    marginLeft: '1rem',
  },
  eventFirstLine: {
    alignSelf: 'baseline',
    fontSize: '14rem',
    color: '#fff',
    // textAlignVertical: 'bottom',
  },
  eventSecondLine: {
    fontSize: isWebPlatform ? '11rem' : '9rem',
    color: '#fff',
    lineHeight: 19,
    marginLeft: '8rem',
    marginTop: isWebPlatform ? 0 : -5,
  },
  eventTime: {
    fontSize: '10rem',
    color: '#9295a5',
    marginLeft: '15rem',
    marginTop: 5,
  },
  imageStyle: {
    marginLeft: '10rem',
    marginTop: isWebPlatform ? undefined : 5,
    width: '28rem',
    height: '28rem',
    borderRadius: '14rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
  },
  avtarStyle: {
    marginLeft: '10rem',
    marginTop: isWebPlatform ? undefined : 5,
    width: '28rem',
    height: '28rem',
    borderRadius: '14rem',
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
    borderColor: '#21222b',
  },
  singleDot: {
    lineHeight: isWebPlatform ? 15 : undefined,
    top: isWebPlatform ? undefined : 2,
  },
  footerView: {
    marginTop: 10,
    marginBottom: 33,
    marginLeft: 'auto',
    marginRight: 'auto',
    flexDirection: 'row',
  },
  footerText: {
    color: '#9295a5',
    fontSize: 12,
    marginRight: 7,
  },
  footerIcon: {
    color: '#9295a5',
  },
});

export default Events;
