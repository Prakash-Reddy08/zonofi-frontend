import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import React, { useContext, useEffect, useRef, useState } from 'react';
import { SalesTeamDatePicker } from '../components/sales-team-date-picker';
import moment from 'moment';
import TimeLine from './timeline';
import { isEmpty } from 'lodash';
import { GetString } from '@zonofi/ui-components';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
import { SVGS } from '../../Assets';

interface ActivityViewProps {
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
}
export const ActivityView = (props: ActivityViewProps) => {
  const { theme } = useContext(ThemeContext);
  const { activityData, mapData } = props;
  const {
    startDate,
    endDate,
    userClockInData,
    incrementDate,
    getVisitData,
    decrementDate,
  } = activityData;
  const scrollRef = useRef<HTMLImageElement | null>(null);
  const dateRefs = useRef<Array<HTMLDivElement | null>>([]);
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    const options = {
      root: scrollRef.current,
      threshold: 0.9,
      rootMargin: '0px',
    };

    let datesInView: string[] = [];

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const currentDate = entry.target.getAttribute('data-date');

        if (entry.isIntersecting) {
          if (!datesInView.includes(currentDate)) {
            datesInView.push(currentDate);
            if (!isEmpty(datesInView)) {
              const sortedDate = datesInView.sort(
                (a, b) => new Date(a).getTime() - new Date(b).getTime()
              );
              setCurrentDate(sortedDate[0]);
            }
          }
        } else {
          datesInView = datesInView.filter((date) => date !== currentDate);
          if (!isEmpty(datesInView)) {
            const sortedDate = datesInView.sort(
              (a, b) => new Date(a).getTime() - new Date(b).getTime()
            );
            setCurrentDate(sortedDate[0]);
          }
        }
      });
    }, options);

    dateRefs.current.forEach((ref) => {
      if (ref) {
        observer.observe(ref);
      }
    });

    return () => {
      dateRefs.current.forEach((ref) => {
        if (ref) {
          observer.unobserve(ref);
        }
      });
    };
  }, [userClockInData]);

  return (
    <div className="sales-detail-screen-activity-view">
      <div className="sales-detail-screen-activity-header">
        <div className="sales-detail-screen-date-activity">
          <SalesTeamDatePicker />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#414854',
            }}
          >
            {`${moment(startDate).format('DD MMM YYYY')} - ${moment(
              endDate
            ).format('DD MMM YYYY')}`}
          </span>
          {
            <>
              <img
                alt="left"
                src={SVGS.BackArrowLT}
                style={{ cursor: 'pointer' }}
                width={'14px'}
                height={'14px'}
                onClick={() => decrementDate()}
              />
              <img
                alt="right"
                src={SVGS.BackArrowLT}
                style={{
                  cursor: 'pointer',
                  transform: 'rotate(180deg)',
                  color: 'red',
                }}
                width={'14px'}
                height={'14px'}
                onClick={() =>
                  !moment(startDate).isSame(moment(), 'day') && incrementDate()
                }
              />
            </>
          }
        </div>
        <span
          style={{
            ...theme.fontConfig.semiBold,
            fontSize: '14px',
            color: '#414854',
          }}
        >
          {isEmpty(userClockInData) ? '' : `Current Date: ${currentDate}`}
        </span>

        {/* <div className="sales-detail-screen-download-activity">
          <img alt="download" src={SHARED_SVGS.DownloadBlue} />
          <span
            style={{
              ...theme.fontConfig.semiBold,
              fontSize: '14px',
              color: '#32A7E8',
            }}
          >
            Download
          </span>
        </div> */}
      </div>
      <div className="sales-detail-screen-timeline-wrapper" ref={scrollRef}>
        {!isEmpty(userClockInData) ? (
          userClockInData.map((data, index) => (
            <>
              <div className="visited-card-date">
                <div
                  style={{ width: '100%', border: '1px solid #DFE0E0' }}
                  data-date={moment(data.date).format('DD MMM YYYY')}
                  ref={(el) => (dateRefs.current[index] = el)}
                />
                <span
                  style={{
                    ...theme.fontConfig.semiBold,
                    fontSize: '12px',
                    color: '#808285',
                    whiteSpace: 'nowrap',
                    padding: '4px 12px',
                    backgroundColor: '#FFFFFF',
                    borderRadius: '24px',
                  }}
                >
                  {moment(data.date).format('DD MMM YYYY')}
                </span>
                <div style={{ width: '100%', border: '1px solid #DFE0E0' }} />
              </div>
              <div className="sales-detail-screen-timeline">
                <TimeLine
                  mapData={mapData}
                  activityData={activityData}
                  clockinTime={
                    isEmpty(data.dayActivity[0]?.clockIn)
                      ? '-'
                      : moment(data.dayActivity[0].clockIn, 'HH:mm:ss').format(
                          'hh:mm A'
                        )
                  }
                  clockOutTime={
                    isEmpty(data.dayActivity.at(-1).clockOut)
                      ? '-'
                      : moment(
                          data.dayActivity.at(-1).clockOut,
                          'HH:mm:ss'
                        ).format('hh:mm A')
                  }
                  visits={getVisitData(data.date)}
                />
              </div>
            </>
          ))
        ) : (
          <div className="visited-card-empty-view">
            <img alt="" src={SHARED_SVGS.LocationNotAvilable} />
            <GetString
              text="No clock in or checking to show"
              fontColor="#414854"
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default React.memo(ActivityView);
