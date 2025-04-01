import * as React from 'react';
import Timeline from '@mui/lab/Timeline';
import TimelineItem, { timelineItemClasses } from '@mui/lab/TimelineItem';
import TimelineSeparator from '@mui/lab/TimelineSeparator';
import TimelineConnector from '@mui/lab/TimelineConnector';
import TimelineContent from '@mui/lab/TimelineContent';
import { SHARED_SVGS, ThemeContext } from '@zonofi/shared';
import VisitedCard from '../components/visitedCard';
import { VisitResponse } from '@zonofi/seller-rtk-store';
import { isEmpty } from 'lodash';
import { UseActivityTabState, UseGoogleMapState } from '../hooks/modal';
import { styled } from '@mui/material/styles';

interface TimeLineProps {
  clockinTime: string;
  clockOutTime: string;
  visits: VisitResponse[];
  activityData: UseActivityTabState;
  mapData: UseGoogleMapState;
  visitId?: string;
}
const TimeLine = (props: TimeLineProps) => {
  const { clockinTime, clockOutTime, visits, activityData, mapData, visitId } =
    props;
  const { theme } = React.useContext(ThemeContext);

  const Content = styled(TimelineContent)(
    () => `
    padding: 0px 10px 10px
  `
  );

  const Item = styled(TimelineItem)(() => `min-height: fit-content`);

  const SeperatorWithIcon: React.FC<{ isLast?: boolean; icon?: string }> = ({
    isLast,
    icon,
  }) => {
    return (
      <TimelineSeparator>
        <img alt="img" src={icon || SHARED_SVGS.Assets} />
        {!isLast && (
          <TimelineConnector
            style={{ backgroundColor: '#DCDFE4', width: '4px' }}
          />
        )}
      </TimelineSeparator>
    );
  };

  React.useEffect(() => {
    if (visitId) {
      const element = document.querySelector(`.visit-item-${visitId}`);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth', block: 'center' });
        element.classList.remove('flash-effect');
        element.classList.add('flash-effect');
        setTimeout(() => {
          element.classList.remove('flash-effect');
        }, 1000);
      }
    }
  }, [visitId]);

  return (
    <Timeline
      style={{ margin: '0px', padding: '0px 0px 0px 16px' }}
      sx={{
        [`& .${timelineItemClasses.root}:before`]: {
          flex: 0,
          padding: 0,
        },
      }}
    >
      <Item>
        <SeperatorWithIcon icon={SHARED_SVGS.TimelineClockInOut} />
        <Content>
          <div className="clockin-clockout">
            <img alt="clock-out" src={SHARED_SVGS.ClockIn} />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: '#151515',
              }}
            >
              {clockinTime} • Clock In
            </span>
          </div>
        </Content>
      </Item>
      {!isEmpty(visits) &&
        visits.map((visit) => (
          <Item>
            <SeperatorWithIcon icon={SHARED_SVGS.TimelineLocation} />
            <div className={`visit-item-${visit?.id}`}>
              <Content>
                <VisitedCard
                  activityData={activityData}
                  visits={visit}
                  mapData={mapData}
                />
              </Content>
            </div>
          </Item>
        ))}
      <Item>
        <SeperatorWithIcon
          isLast={true}
          icon={SHARED_SVGS.TimelineClockInOut}
        />
        <Content>
          <div className="clockin-clockout">
            <img alt="clock-out" src={SHARED_SVGS.ClockOut} />
            <span
              style={{
                ...theme.fontConfig.semiBold,
                fontSize: '14px',
                color: '#151515',
              }}
            >
              {clockOutTime} • Clock Out
            </span>
          </div>
        </Content>
      </Item>
    </Timeline>
  );
};

export default React.memo(TimeLine);
