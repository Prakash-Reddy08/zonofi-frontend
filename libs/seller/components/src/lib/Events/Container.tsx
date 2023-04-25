import React, { useEffect, useState } from 'react';
import { connect } from 'react-redux';
import moment from 'moment';
import { isWeb, AnalyticsService } from '@zonofi/seller-helpers';
import { getToday } from './util';
import Events from './Events';
import { View } from 'react-native';

// removed seller store

// import {
//   sessionOperations,
//   eventsOperations,
//   userOperations,
//   workspacesOperations,
//   dispatch,
// } from '@zonofi/seller-store';

const isWebPlatform = isWeb();

const Container = (props) => {
  // const [timelineView, setTimelineView] = useState(props.timelineView || 'day');
  // const [pageNo, setPageNo] = useState(1);
  // const [stopFetching, setStopFetching] = useState(false);
  // const [selectedDate, setSelectedDate] = useState(
  //   moment().format('YYYY-MM-DD')
  // );
  // const [currentMonth, setCurrentMonth] = useState(moment().format('YYYY-MM'));

  // const today = getToday().id;

  // useEffect(() => {
  //   console.log('mounted events');
  //   AnalyticsService.logEvent({
  //     category: 'Timeline events',
  //     action: 'timeline_opened',
  //   });
  //   // returned function will be called on component unmount
  //   // dispatch(
  //   //   sessionOperations.writeSessionData({
  //   //     param: 'eventsMounted',
  //   //     value: props.eventsMounted + 1,
  //   //   })
  //   // );
  //   return () => {
  //     console.log('unmounted events');
  //   };
  // }, []);

  // useEffect(() => {
  //   if (timelineView === 'day') {
  //     setCurrentMonth(moment(selectedDate).format('YYYY-MM'));
  //     return;
  //   }
  //   if (!props?.workspaceId) return;

  //   const endDate = moment(currentMonth, 'YYYY-MM')
  //     .startOf('month')
  //     .format('MM-DD-YYYY');
  //   const startDate = moment(currentMonth, 'YYYY-MM')
  //     .endOf('month')
  //     .format('MM-DD-YYYY');

  //   const getEventsSummaryFromServer = async () => {
  //     await props.getEventsSummaryFromServer({
  //       workspaceId: props.workspaceId,
  //       startDate,
  //       endDate,
  //     });
  //   };
  //   getEventsSummaryFromServer();
  // }, [currentMonth, timelineView, props?.workspaceId]);

  // useEffect(() => {
  //   if (!props?.workspaceId) return;

  //   const getEventsFromServer = async () => {
  //     const response = await props.getEventsFromServer({
  //       workspaceId: props.workspaceId,
  //       pageNo,
  //       startDate: today,
  //     });
  //     if (!response?.payload?.length) {
  //       setStopFetching(true);
  //     }
  //   };
  //   console.log('in check1');
  //   getEventsFromServer();
  // }, [pageNo, props?.workspaceId]);

  // useEffect(() => {
  //   if (!props?.workspaceId) return;

  //   // Do not fetch if selectedDate is today, as it will be fetched already!
  //   if (isWebPlatform && selectedDate === moment().format('YYYY-MM-DD')) return;
  //   const eventDate = moment(selectedDate).format('MM-DD-YYYY');

  //   const getEventsFromServer = async () => {
  //     await props.getEventsFromServer({
  //       workspaceId: props.workspaceId,
  //       startDate: eventDate,
  //       endDate: eventDate,
  //     });
  //   };
  //   console.log('in check2');
  //   getEventsFromServer();
  // }, [selectedDate]);

  // const onFetchNewData = () => {
  //   if (!stopFetching) {
  //     setPageNo(pageNo + 1);
  //   }
  // };

  return (
    // <Events
    //   events={props.events}
    //   isLoading={props.isLoading}
    //   monthCount={props.monthCount}
    //   fetchNewData={onFetchNewData}
    //   selectedDate={selectedDate}
    //   setSelectedDate={setSelectedDate}
    //   currentMonth={currentMonth}
    //   setCurrentMonth={setCurrentMonth}
    //   timelineView={timelineView}
    //   setTimelineView={setTimelineView}
    //   spaceName={props.spaceName}
    //   onCloseEvent={props?.onCloseEvent}
    // />
    <View></View>
  );
};

const mapStateToProps = (props) => {
  // const { sessionData } = props;
  // const user = userOperations.getUser();
  // const workspaceId = user?.workspaceId ?? '';
  // const events = eventsOperations.getAllEventsInWorkspace({ workspaceId });
  // //@ts-ignore
  // const workspaceData = workspacesOperations.getWorkspaceById(user.workspaceId);
  // return {
  //   spaceName: workspaceData?.spaceName ?? '',
  //   workspaceId,
  //   events,
  //   isLoading: eventsOperations.isLoading(),
  //   monthCount: eventsOperations.getMonthCount(),
  //   eventsMounted: sessionData?.session?.eventsMounted ?? 0,
  // };
};

const mapDispatchToProps = {
  // getEventsFromServer: eventsOperations.getEventsFromServer,
  // getEventsSummaryFromServer: eventsOperations.getEventsSummaryFromServer,
};

export default connect(mapStateToProps, mapDispatchToProps)(Container);
